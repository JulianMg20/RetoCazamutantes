import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import App from '../src/App.jsx';
import { createPaciente, fetchPacientes } from '../src/api.js';

// El cliente HTTP se reemplaza por dobles: App se prueba sin backend
vi.mock('../src/api.js');

beforeEach(() => {
  vi.resetAllMocks();
});

const ana = { id: 1, nombre: 'Ana', tratamiento: 'Hemodiálisis', edad: 40 };

it('muestra el estado vacío cuando no hay registros', async () => {
  fetchPacientes.mockResolvedValue([]);

  render(<App />);

  expect(await screen.findByText('Aún no hay registros.')).toBeInTheDocument();
  expect(screen.queryByRole('list', { name: 'Pacientes' })).not.toBeInTheDocument();
});

it('muestra la lista con los tres campos de cada paciente', async () => {
  fetchPacientes.mockResolvedValue([ana]);

  render(<App />);

  const lista = await screen.findByRole('list', { name: 'Pacientes' });
  expect(lista).toHaveTextContent('Ana — Hemodiálisis (40)');
  expect(screen.queryByText('Aún no hay registros.')).not.toBeInTheDocument();
});

it('muestra el aviso de error si la lista no carga', async () => {
  fetchPacientes.mockRejectedValue(new Error('No se pudo cargar la lista'));

  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo cargar la lista');
  expect(screen.queryByText('Aún no hay registros.')).not.toBeInTheDocument();
});

it('al guardar, agrega el paciente creado a la lista', async () => {
  // Arrange
  const user = userEvent.setup();
  fetchPacientes.mockResolvedValue([]);
  createPaciente.mockResolvedValue({ id: 7, nombre: 'Luis', tratamiento: 'Diálisis peritoneal', edad: 65 });
  render(<App />);
  await screen.findByText('Aún no hay registros.');

  // Act
  await user.type(screen.getByLabelText('Nombre'), 'Luis');
  await user.type(screen.getByLabelText('Tratamiento'), 'Diálisis peritoneal');
  await user.type(screen.getByLabelText('Edad'), '65');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  // Assert
  const lista = await screen.findByRole('list', { name: 'Pacientes' });
  expect(lista).toHaveTextContent('Luis — Diálisis peritoneal (65)');
  expect(createPaciente).toHaveBeenCalledExactlyOnceWith({ nombre: 'Luis', tratamiento: 'Diálisis peritoneal', edad: 65 });
});
