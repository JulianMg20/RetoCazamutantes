// Cliente HTTP del API. En los tests de componentes se reemplaza con vi.mock.
export async function fetchPacientes() {
  const res = await fetch('/api/pacientes');
  if (!res.ok) throw new Error('No se pudo cargar la lista');
  return res.json();
}

export async function createPaciente(paciente) {
  const res = await fetch('/api/pacientes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(paciente),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.detail ?? 'No se pudo guardar');
  return body;
}
