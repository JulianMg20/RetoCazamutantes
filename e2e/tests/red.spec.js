import { expect, test } from '@playwright/test';

// Misión 7: con page.route interceptamos las peticiones a la API para
// demorarlas o inventar la respuesta, y vemos cómo reacciona la interfaz.

// Demora las peticiones de un método (GET o POST) a /api/pacientes.
// Primero pide la respuesta real, luego espera y al final la entrega.
async function retrasar(page, method, ms) {
  await page.route('**/api/pacientes', async (route) => {
    if (route.request().method() !== method) return route.fallback();
    const response = await route.fetch();
    await new Promise((resolve) => setTimeout(resolve, ms));
    await route.fulfill({ response });
  });
}

// Llena el formulario con un nombre único para encontrarlo luego en la lista
async function llenarFormulario(page) {
  const nombre = `Red ${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  await page.getByLabel('Nombre').fill(nombre);
  await page.getByLabel('Tratamiento').fill('Hemodiálisis');
  await page.getByLabel('Edad').fill('50');
  return nombre;
}

test('doble clic en Guardar con el POST lento envía un solo POST', async ({ page }) => {
  // Arrange: el POST tarda 800 ms y contamos cuántos POST salen
  await retrasar(page, 'POST', 800);
  const posts = [];
  page.on('request', (r) => {
    if (r.method() === 'POST' && r.url().includes('/api/pacientes')) posts.push(r);
  });
  await page.goto('/');
  const nombre = await llenarFormulario(page);

  // Act: doble clic mientras el primer POST todavía no responde
  await page.getByRole('button', { name: 'Guardar' }).dblclick();

  // Assert: aparece en la lista una sola vez y salió un solo POST
  const lista = page.getByRole('list', { name: 'Pacientes' });
  await expect(lista.getByText(nombre)).toHaveCount(1);
  expect(posts).toHaveLength(1);
});

test('guardar mientras la lista carga no hace desaparecer el registro nuevo', async ({ page }) => {
  // Arrange: la carga de la lista (GET) tarda 2 s
  await retrasar(page, 'GET', 2000);
  await page.goto('/');
  await expect(page.getByText('Cargando…')).toBeVisible();

  // Act: se guarda un paciente antes de que termine de cargar la lista
  const nombre = await llenarFormulario(page);
  await page.getByRole('button', { name: 'Guardar' }).click();
  const lista = page.getByRole('list', { name: 'Pacientes' });
  await expect(lista).toContainText(nombre);

  // Assert: cuando la lista termina de cargar, el registro nuevo sigue ahí
  await expect(page.getByText('Cargando…')).toBeHidden();
  await expect(lista).toContainText(nombre);
});

test('si la API falla al cargar, muestra el aviso de error', async ({ page }) => {
  // Arrange: respuesta inventada, la API responde 500
  await page.route('**/api/pacientes', (route) =>
    route.fulfill({ status: 500, contentType: 'application/json', body: '{}' }),
  );

  // Act
  await page.goto('/');

  // Assert: aparece el aviso y no se queda en "Cargando…"
  await expect(page.getByRole('alert')).toHaveText('No se pudo cargar la lista');
  await expect(page.getByText('Cargando…')).toBeHidden();
  await expect(page.getByText('Aún no hay registros.')).toBeHidden();
});

test('si la API rechaza el registro, muestra el detail del error', async ({ page }) => {
  // Arrange: la lista carga normal, pero el POST responde 422 inventado
  await page.route('**/api/pacientes', (route) => {
    if (route.request().method() !== 'POST') return route.fallback();
    return route.fulfill({
      status: 422,
      contentType: 'application/json',
      body: JSON.stringify({ detail: 'edad cannot be greater than 120' }),
    });
  });
  await page.goto('/');
  await llenarFormulario(page);

  // Act
  await page.getByRole('button', { name: 'Guardar' }).click();

  // Assert
  await expect(page.getByRole('alert')).toHaveText('edad cannot be greater than 120');
});
