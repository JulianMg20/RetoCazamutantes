// Lógica pura del formulario: sin React, sin DOM.
// Devuelve el mensaje de error, o una cadena vacía si los datos son válidos.
export function validatePacienteForm({ nombre, tratamiento }) {
  if (!nombre.trim()) return 'Nombre es obligatorio';
  if (!tratamiento.trim()) return 'Tratamiento es obligatorio';
  return '';
}
