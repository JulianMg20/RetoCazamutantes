# Ficha — Centro de Diálisis

| Dato | Valor |
|---|---|
| Dominio | Centro de Diálisis |
| Entidad | Paciente (`paciente`), plural Pacientes (`pacientes`) |
| Campos | `nombre` (texto, obligatorio), `tratamiento` (texto, obligatorio), `edad` (entero de 0 a 120) |
| Backend | express |
| API | http://localhost:8160 |
| Frontend | http://localhost:4260 |
| BD PostgreSQL | `localhost:5560`, base `pacientes`, usuario y contraseña `reto` |

## Contrato del API

| Método | Ruta | Respuestas |
|---|---|---|
| `GET` | `/api/pacientes` | 200 con la lista, ordenada por `id` |
| `GET` | `/api/pacientes/{id}` | 200 con el registro · 404 `{"detail": "paciente not found"}` |
| `POST` | `/api/pacientes` | 201 con el registro creado · 422 `{"detail": "..."}` |
| `DELETE` | `/api/pacientes/{id}` | 204 · 404 |

Reglas: `nombre` y `tratamiento` son obligatorios y se guardan sin espacios al inicio ni al final;
`edad` es un entero entre 0 y 120, ambos incluidos. Al crear, el servicio avisa al notificador
con el registro guardado; si el notificador falla, el registro se guarda igual.

## Comandos (desde partida/)

| Para | Comando |
|---|---|
| Levantar la BD | `docker compose up -d --wait db` |
| Arrancar el backend | `cd api && pnpm start` |
| Tests del backend | `cd api && pnpm test` |
| Tests del front | `cd front && pnpm test` |
| Abrir el front | `cd front && pnpm dev --port 4260` |
| E2E (con el backend arriba) | `cd e2e && pnpm test` |
