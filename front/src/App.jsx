import { useEffect, useState } from 'react';
import { createPaciente, fetchPacientes } from './api.js';
import PacienteForm from './PacienteForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPacientes()
      // Combina en lugar de reemplazar: conserva lo creado mientras la lista cargaba
      .then(
        (loaded) =>
          setItems((current) => [
            ...loaded,
            ...current.filter((item) => !loaded.some((x) => x.id === item.id)),
          ]),
        (err) => setError(err.message),
      )
      .finally(() => setLoading(false));
  }, []);

  async function handleCreate(paciente) {
    const created = await createPaciente(paciente);
    setItems((current) => [...current, created]);
  }

  return (
    <main>
      <h1>Centro de Diálisis — Pacientes</h1>
      {error && <p role="alert">{error}</p>}
      {loading && <p>Cargando…</p>}
      {!loading && !error && items.length === 0 && <p>Aún no hay registros.</p>}
      {items.length > 0 && (
        <ul aria-label="Pacientes">
          {items.map((item) => (
            <li key={item.id}>
              {item.nombre} — {item.tratamiento} ({item.edad})
            </li>
          ))}
        </ul>
      )}
      <PacienteForm onSubmit={handleCreate} />
    </main>
  );
}
