import { describe, expect, it } from 'vitest';
import { MAX_EDAD, validatePaciente, ValidationError } from '../src/pacientes-service.js';

const valido = { nombre: 'Ana', tratamiento: 'Hemodiálisis', edad: 40 };

describe('validatePaciente', () => {
  it('rechaza una edad negativa', () => {
    // Arrange
    const data = { ...valido, edad: -1 };
    // Act + Assert
    expect(() => validatePaciente(data)).toThrow(ValidationError);
  });
});

it('acepta la edad máxima', () => {
  // Arrange
  const data = { ...valido, edad: MAX_EDAD };
  // Act
  const resultado = validatePaciente(data);
  // Assert
  expect(resultado.edad).toBe(MAX_EDAD);
});

it('rechaza una edad mayor al máximo', () => {
  expect(() => validatePaciente({ ...valido, edad: MAX_EDAD + 1 })).toThrow(ValidationError);
});

it('acepta la edad 0', () => {
  expect(validatePaciente({ ...valido, edad: 0 }).edad).toBe(0);
});

it('rechaza una edad que no es entera', () => {
  expect(() => validatePaciente({ ...valido, edad: 1.5 })).toThrow(ValidationError);
});

it('rechaza un nombre vacío', () => {
  expect(() => validatePaciente({ ...valido, nombre: '' })).toThrow(ValidationError);
});

it('rechaza un nombre con solo espacios', () => {
  expect(() => validatePaciente({ ...valido, nombre: '   ' })).toThrow(ValidationError);
});

it('quita los espacios alrededor del nombre', () => {
  expect(validatePaciente({ ...valido, nombre: '  Ana  ' }).nombre).toBe('Ana');
});

it('rechaza un tratamiento vacío', () => {
  expect(() => validatePaciente({ ...valido, tratamiento: '' })).toThrow(ValidationError);
});

it('rechaza un tratamiento con solo espacios', () => {
  expect(() => validatePaciente({ ...valido, tratamiento: '   ' })).toThrow(ValidationError);
});

it('quita los espacios alrededor del tratamiento', () => {
  expect(validatePaciente({ ...valido, tratamiento: '  Hemodiálisis  ' }).tratamiento).toBe('Hemodiálisis');
});