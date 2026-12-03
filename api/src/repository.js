// Repositorio real sobre PostgreSQL con Knex.
import knex from 'knex';
import pg from 'pg';

// pg entrega los BIGINT como texto; los ids de la app caben de sobra en un Number
pg.types.setTypeParser(pg.types.builtins.INT8, Number);

export function createDb(connection = process.env.DATABASE_URL) {
  return knex({ client: 'pg', connection });
}

export async function ensureSchema(db) {
  if (await db.schema.hasTable('pacientes')) return;
  await db.schema.createTable('pacientes', (table) => {
    table.increments('id');
    table.string('nombre').notNullable();
    table.string('tratamiento').notNullable();
    table.integer('edad').notNullable();
  });
}

export function createKnexRepository(db) {
  return {
    findAll: () => db('pacientes').select().orderBy('id'),
    findById: async (id) => (await db('pacientes').where({ id }).first()) ?? null,
    async create(data) {
      const [{ id }] = await db('pacientes').insert(data, ['id']);
      return db('pacientes').where({ id }).first();
    },
    delete: async (id) => (await db('pacientes').where({ id }).del()) > 0,
  };
}
