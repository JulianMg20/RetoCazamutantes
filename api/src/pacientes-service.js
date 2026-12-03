// Reglas de negocio de: Pacientes (Centro de Diálisis).
// No sabe nada de HTTP ni de la BD: recibe el repositorio y el notificador por
// parámetro, así se pueden reemplazar por dobles de prueba.

export class ValidationError extends Error {}
export class NotFoundError extends Error {}

export const MAX_EDAD = 120;

export function validatePaciente(data) {
  if (typeof data?.nombre !== 'string' || data.nombre.trim() === '') {
    throw new ValidationError('nombre is required');
  }
  if (typeof data.tratamiento !== 'string' || data.tratamiento.trim() === '') {
    throw new ValidationError('tratamiento is required');
  }
  if (!Number.isInteger(data.edad)) {
    throw new ValidationError('edad must be an integer');
  }
  if (data.edad < 0) {
    throw new ValidationError('edad cannot be negative');
  }
  if (data.edad > MAX_EDAD) {
    throw new ValidationError(`edad cannot be greater than ${MAX_EDAD}`);
  }
  return { nombre: data.nombre.trim(), tratamiento: data.tratamiento.trim(), edad: data.edad };
}

export function createPacientesService(repository, notifier) {
  return {
    list: () => repository.findAll(),

    async get(id) {
      const paciente = await repository.findById(id);
      if (!paciente) throw new NotFoundError('paciente not found');
      return paciente;
    },

    async create(data) {
      const paciente = await repository.create(validatePaciente(data));
      // Si la notificación falla, el registro ya quedó guardado: se registra el error y se sigue
      try {
        await notifier.pacienteCreated(paciente);
      } catch (err) {
        console.error(`No se pudo notificar el registro ${paciente.id}: ${err.message}`);
      }
      return paciente;
    },

    async remove(id) {
      const deleted = await repository.delete(id);
      if (!deleted) throw new NotFoundError('paciente not found');
    },
  };
}
