import { expect, test } from '@playwright/test';

test('registra un paciente y lo muestra en la lista', async ({ page }) => {
  const nombre = `Paciente ${Date.now()}`;
  const tratamiento = 'Hemodialisis';
  const edad = '45';

  await page.goto('/');

  // 1. llenar Nombre, Tratamiento y Edad
  await page.getByLabel('Nombre').fill(nombre);
  await page.getByLabel('Tratamiento').fill(tratamiento);
  await page.getByLabel('Edad').fill(edad);

  // 2. clic en el boton Guardar
  await page.getByRole('button', { name: 'Guardar' }).click();

  // 3. la lista "Pacientes" contiene el paciente con sus tres campos
  await expect(page.getByRole('list', { name: 'Pacientes' }))
    .toContainText(`${nombre} — ${tratamiento} (${edad})`);
});
