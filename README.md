# 🧟 Reto Cazamutantes — Centro de Diálisis

![CI](https://github.com/JulianMg20/RetoCazamutantes/actions/workflows/ci.yml/badge.svg)

Reto final del **Bootcamp Testing ADSO (SENA)**: escribir una suite de pruebas capaz de
detectar *mutantes*, cambios pequeños sembrados en el código que lo rompen sin que se note.

**Resultado:** 9/9 misiones · 14/14 mutantes eliminados · jefe final en 2 min 27 s ·
**1050 XP — Leyenda QA** · 0 pistas. Detalle en [`informe-centro-de-dialisis.md`](informe-centro-de-dialisis.md).

## La app

CRUD de **pacientes** (`nombre`, `tratamiento`, `edad` 0–120) con React, Express y PostgreSQL.

## La suite

| Capa | Herramienta | Archivos | Qué prueba |
|---|---|---|---|
| Unitarias | Vitest | `api/tests/service.test.js` | reglas de validación con valores límite |
| API | Vitest + supertest | `api/tests/api.test.js` | contrato HTTP: 201, 200, 204, 404, 422 |
| Dobles | `vi.fn` / `vi.spyOn` | `api/tests/notifier.test.js` | aviso al notificador y su falla |
| Integración | Vitest + PostgreSQL | `api/tests/repository.test.js` | repositorio real contra la BD |
| Componentes | React Testing Library | `front/tests/*.test.jsx` | formulario y lista |
| E2E | Playwright | `e2e/tests/*.spec.js` | flujo completo, red lenta y errores con `page.route` |

Cobertura mínima del **80 %** en backend y front, exigida en CI
([`.github/workflows/ci.yml`](.github/workflows/ci.yml)).

## Correrlo

Requisitos: Docker, Node 22+ y pnpm.

```bash
docker compose up -d --wait db      # BD en localhost:5560
cd api && pnpm install && pnpm test # backend
cd ../front && pnpm install && pnpm test
cd ../api && pnpm start             # API en :8160 (otra terminal)
cd ../e2e && pnpm install && pnpm test
```
