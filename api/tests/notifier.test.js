import { afterEach, expect, it, vi } from 'vitest';
import { createPacientesService, ValidationError } from '../src/pacientes-service.js';
import { createMemoryRepository } from './memory-repository.js';

afterEach(() => {
  vi.restoreAllMocks();
});

it('al crear, avisa al notificador una sola vez con el registro guardado', async () => {
  // Arrange: un mock (vi.fn) en lugar del notificador real
  const notifier = { pacienteCreated: vi.fn() };
  const service = createPacientesService(createMemoryRepository(), notifier);

  // Act
  const creado = await service.create({ nombre: '  Ana  ', tratamiento: 'Hemodiálisis', edad: 40 });

  // Assert: se avisó una vez, con el registro ya guardado (con id y sin espacios)
  expect(notifier.pacienteCreated).toHaveBeenCalledExactlyOnceWith(creado);
  expect(creado).toEqual({ id: 1, nombre: 'Ana', tratamiento: 'Hemodiálisis', edad: 40 });
});

it('si los datos no son válidos, no avisa al notificador', async () => {
  const notifier = { pacienteCreated: vi.fn() };
  const service = createPacientesService(createMemoryRepository(), notifier);

  await expect(service.create({ nombre: '', tratamiento: 'Hemodiálisis', edad: 40 }))
    .rejects.toThrow(ValidationError);

  expect(notifier.pacienteCreated).not.toHaveBeenCalled();
});

it('si el notificador falla, el registro se guarda igual', async () => {
  // Arrange: un stub que siempre falla, y console.error espiado para no ensuciar la salida
  const notifier = { pacienteCreated: vi.fn().mockRejectedValue(new Error('caído')) };
  const repository = createMemoryRepository();
  const service = createPacientesService(repository, notifier);
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

  // Act
  const creado = await service.create({ nombre: 'Ana', tratamiento: 'Hemodiálisis', edad: 40 });

  // Assert: create terminó bien, el registro está en el repositorio y el error quedó registrado
  expect(creado.id).toBe(1);
  expect(await repository.findById(1)).toEqual(creado);
  expect(notifier.pacienteCreated).toHaveBeenCalledOnce();
  expect(consoleError).toHaveBeenCalledOnce();
});
