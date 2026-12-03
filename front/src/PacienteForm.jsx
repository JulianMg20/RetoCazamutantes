import { useState } from 'react';
import { validatePacienteForm } from './validate-form.js';

// Formulario de registro. Valida con validatePacienteForm y delega el envío en onSubmit.
export default function PacienteForm({ onSubmit }) {
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const paciente = {
      nombre: form.get('nombre').trim(),
      tratamiento: form.get('tratamiento').trim(),
      edad: Number(form.get('edad')),
    };

    const validationError = validatePacienteForm(paciente);
    setError(validationError);
    if (validationError) return;

    // Deshabilita el botón mientras guarda: un doble clic no envía dos veces
    setSaving(true);
    try {
      await onSubmit(paciente);
      event.target.reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Nuevo registro">
      <label>
        Nombre
        <input name="nombre" />
      </label>
      <label>
        Tratamiento
        <input name="tratamiento" />
      </label>
      <label>
        Edad
        <input name="edad" type="number" required />
      </label>
      <button type="submit" disabled={saving}>
        Guardar
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
