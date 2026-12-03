import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import PacienteForm from '../src/PacienteForm.jsx';

it('no envía y avisa cuando falta el nombre', async () => {
  // Arrange
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<PacienteForm onSubmit={onSubmit} />);

  // Act
  await user.type(screen.getByLabelText('Tratamiento'), 'Hemodiálisis');
  await user.type(screen.getByLabelText('Edad'), '40');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  // Assert
  expect(screen.getByRole('alert')).toHaveTextContent('Nombre es obligatorio');
  expect(onSubmit).not.toHaveBeenCalled();
});

it('no envía y avisa cuando falta el tratamiento', async () => {
  // Arrange
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<PacienteForm onSubmit={onSubmit} />);

  // Act
  await user.type(screen.getByLabelText('Nombre'), 'Ana');
  await user.type(screen.getByLabelText('Edad'), '40');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  // Assert
  expect(screen.getByRole('alert')).toHaveTextContent('Tratamiento es obligatorio');
  expect(onSubmit).not.toHaveBeenCalled();
});

it('envía los datos limpios (sin espacios y edad como número) y vacía el formulario', async () => {
  // Arrange
  const user = userEvent.setup();
  const onSubmit = vi.fn().mockResolvedValue(undefined);
  render(<PacienteForm onSubmit={onSubmit} />);

  // Act
  await user.type(screen.getByLabelText('Nombre'), '  Ana  ');
  await user.type(screen.getByLabelText('Tratamiento'), 'Hemodiálisis');
  await user.type(screen.getByLabelText('Edad'), '40');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  // Assert
  expect(onSubmit).toHaveBeenCalledExactlyOnceWith({ nombre: 'Ana', tratamiento: 'Hemodiálisis', edad: 40 });
  expect(screen.getByLabelText('Nombre')).toHaveValue('');
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('si guardar falla, muestra el mensaje y conserva lo escrito', async () => {
  // Arrange: onSubmit es un stub que falla
  const user = userEvent.setup();
  const onSubmit = vi.fn().mockRejectedValue(new Error('No se pudo guardar'));
  render(<PacienteForm onSubmit={onSubmit} />);

  // Act
  await user.type(screen.getByLabelText('Nombre'), 'Ana');
  await user.type(screen.getByLabelText('Tratamiento'), 'Hemodiálisis');
  await user.type(screen.getByLabelText('Edad'), '40');
  await user.click(screen.getByRole('button', { name: 'Guardar' }));

  // Assert
  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo guardar');
  expect(screen.getByLabelText('Nombre')).toHaveValue('Ana');
  expect(screen.getByRole('button', { name: 'Guardar' })).toBeEnabled();
});
