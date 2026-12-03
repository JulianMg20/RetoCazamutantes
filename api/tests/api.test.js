import request from 'supertest';
import { expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { createMemoryRepository } from './memory-repository.js';

it('POST crea el paciente y responde 201 con el registro', async () => {
  // Arrange: la app con un repositorio en memoria, sin BD
  const app = createApp(createMemoryRepository());

  // Act: se hace la petición HTTP como lo haría el front
  const res = await request(app)
    .post('/api/pacientes')
    .send({ nombre: 'Ana', tratamiento: 'Hemodiálisis', edad: 40 });

  // Assert: código, tipo de contenido y cuerpo
  expect(res.status).toBe(201);
  expect(res.headers['content-type']).toMatch(/application\/json/);
  expect(res.body).toEqual({ id: 1, nombre: 'Ana', tratamiento: 'Hemodiálisis', edad: 40 });
});

// Pacientes ya guardados para los tests de GET y DELETE
const ana = { id: 1, nombre: 'Ana', tratamiento: 'Hemodiálisis', edad: 40 };
const luis = { id: 2, nombre: 'Luis', tratamiento: 'Diálisis peritoneal', edad: 65 };

it('POST con una edad fuera de rango responde 422 con detail', async () => {
  const app = createApp(createMemoryRepository());

  const res = await request(app)
    .post('/api/pacientes')
    .send({ nombre: 'Ana', tratamiento: 'Hemodiálisis', edad: 121 });

  expect(res.status).toBe(422);
  expect(res.headers['content-type']).toMatch(/application\/json/);
  expect(res.body).toEqual({ detail: expect.any(String) });
});

it('POST sin nombre responde 422 y no guarda nada', async () => {
  const app = createApp(createMemoryRepository());

  const res = await request(app)
    .post('/api/pacientes')
    .send({ nombre: '   ', tratamiento: 'Hemodiálisis', edad: 40 });
  const lista = await request(app).get('/api/pacientes');

  expect(res.status).toBe(422);
  expect(res.body).toEqual({ detail: 'nombre is required' });
  expect(lista.body).toEqual([]);
});

it('GET de la lista responde 200 con todos los pacientes', async () => {
  const app = createApp(createMemoryRepository([ana, luis]));

  const res = await request(app).get('/api/pacientes');

  expect(res.status).toBe(200);
  expect(res.headers['content-type']).toMatch(/application\/json/);
  expect(res.body).toEqual([ana, luis]);
});

it('GET por id responde 200 con ese paciente', async () => {
  const app = createApp(createMemoryRepository([ana, luis]));

  const res = await request(app).get('/api/pacientes/2');

  expect(res.status).toBe(200);
  expect(res.body).toEqual(luis);
});

it('GET de un id que no existe responde 404 con detail', async () => {
  const app = createApp(createMemoryRepository([ana]));

  const res = await request(app).get('/api/pacientes/99');

  expect(res.status).toBe(404);
  expect(res.headers['content-type']).toMatch(/application\/json/);
  expect(res.body).toEqual({ detail: 'paciente not found' });
});

it('DELETE responde 204 sin cuerpo y el paciente deja de existir', async () => {
  const app = createApp(createMemoryRepository([ana]));

  const res = await request(app).delete('/api/pacientes/1');
  const despues = await request(app).get('/api/pacientes/1');

  expect(res.status).toBe(204);
  expect(res.text).toBe('');
  expect(despues.status).toBe(404);
});

it('DELETE de un id que no existe responde 404 con detail', async () => {
  const app = createApp(createMemoryRepository([ana]));

  const res = await request(app).delete('/api/pacientes/99');

  expect(res.status).toBe(404);
  expect(res.body).toEqual({ detail: 'paciente not found' });
});
