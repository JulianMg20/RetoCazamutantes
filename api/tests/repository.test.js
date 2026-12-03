import { afterAll, beforeAll, expect, it } from 'vitest';
import { createDb, createKnexRepository, ensureSchema } from '../src/repository.js';

// Integración: el repositorio REAL contra la PostgreSQL de compose.yaml (puerto 5560).
// La tabla la comparten los E2E y otros tests: cada test crea sus propios datos con un
// nombre único y solo mira los suyos.
const db = createDb();
const repository = createKnexRepository(db);
const ID_INEXISTENTE = 2_000_000_000;

function nuevoPaciente(edad = 40) {
  return { nombre: `Int ${Date.now()}-${Math.random()}`, tratamiento: 'Hemodiálisis', edad };
}

beforeAll(() => ensureSchema(db));
afterAll(() => db.destroy());

it('create guarda el paciente y lo devuelve con su id', async () => {
  const datos = nuevoPaciente(65);

  const creado = await repository.create(datos);

  expect(creado).toEqual({ id: expect.any(Number), ...datos });
});

it('findById devuelve el paciente guardado', async () => {
  const creado = await repository.create(nuevoPaciente());

  const encontrado = await repository.findById(creado.id);

  expect(encontrado).toEqual(creado);
});

it('findById devuelve null para un id que no existe', async () => {
  await repository.create(nuevoPaciente());

  expect(await repository.findById(ID_INEXISTENTE)).toBeNull();
});

it('findAll incluye los pacientes creados, ordenados por id', async () => {
  const primero = await repository.create(nuevoPaciente(10));
  const segundo = await repository.create(nuevoPaciente(20));

  const lista = await repository.findAll();
  const ids = lista.map((p) => p.id);

  // Se comparan las posiciones de MIS ids, no el largo de la lista
  expect(ids.indexOf(primero.id)).toBeGreaterThanOrEqual(0);
  expect(ids.indexOf(primero.id)).toBeLessThan(ids.indexOf(segundo.id));
  expect(lista.find((p) => p.id === segundo.id)).toEqual(segundo);
  expect(ids).toEqual([...ids].sort((a, b) => a - b));
});

it('delete borra el paciente y devuelve true', async () => {
  const creado = await repository.create(nuevoPaciente());

  const borrado = await repository.delete(creado.id);

  expect(borrado).toBe(true);
  expect(await repository.findById(creado.id)).toBeNull();
});

it('delete devuelve false para un id que no existe', async () => {
  expect(await repository.delete(ID_INEXISTENTE)).toBe(false);
});

it('delete solo borra el paciente indicado', async () => {
  const queda = await repository.create(nuevoPaciente());
  const seBorra = await repository.create(nuevoPaciente());

  await repository.delete(seBorra.id);

  expect(await repository.findById(queda.id)).toEqual(queda);
});
