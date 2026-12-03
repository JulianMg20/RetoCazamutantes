# Informe Cazamutantes — Centro de Diálisis

- Slug: `centro-de-dialisis` · Entidad: `paciente` (`nombre`, `tratamiento`, `edad` ≤ 120) · Backend: express
- Inicio: 2026-12-02 18:55 · Informe: 2026-12-02 21:29
- XP: 1050 · Nivel: Leyenda QA
- Jefe final: 2 min 27 s

| # | Misión | Semana | Mutantes eliminados | Superada | Pistas |
|---|---|---|---|---|---|
| 1 | Primer E2E | S1 | 2/2 | 2026-12-02 19:35 | 0 |
| 2 | Unitarias y cobertura | S2 | 2/2 | 2026-12-02 21:06 | 0 |
| 3 | Componentes | S3 | 2/2 | 2026-12-02 20:34 | 0 |
| 4 | Contrato del API | S4 | 2/2 | 2026-12-02 20:41 | 0 |
| 5 | Dobles de prueba | S5 | 2/2 | 2026-12-02 21:01 | 0 |
| 6 | Integración con BD | S6 | 2/2 | 2026-12-02 21:06 | 0 |
| 7 | Playwright a fondo | S7 | 2/2 | 2026-12-02 21:12 | 0 |
| 8 | CI completo | S8 | — | 2026-12-02 21:23 | 0 |
| 9 | Mutante fantasma | S1-S8 | — | 2026-12-02 21:28 | 0 |

## Insignias

- 🎬 Primer contacto
- 🔬 Microscopio
- 🧩 Ensamblador
- 📜 Notario del contrato
- 🎭 Maestro de dobles
- 🗄️ Guardián de datos
- 🕹️ Titiritero
- 🏭 Fábrica verde
- 👻 Cazafantasmas
- 🎯 Francotirador (3 misiones sin pistas)
- ⚡ Relámpago (jefe en menos de 20 min)

## Huellas de la suite

Huella de cada archivo de test y del workflow, sin espacios ni saltos de línea.

- huella `8a82ce06b527f593` .github/workflows/ci.yml (87 líneas)
- huella `00c345ba92093005` api/tests/api.test.js (97 líneas)
- huella `f863bb66d9a16964` api/tests/notifier.test.js (47 líneas)
- huella `c95eb73f265496b6` api/tests/repository.test.js (74 líneas)
- huella `a18af1b4ad7c4929` api/tests/service.test.js (57 líneas)
- huella `bf29cae0729994e0` e2e/tests/red.spec.js (95 líneas)
- huella `645d1e2aefac7573` e2e/tests/registro.spec.js (21 líneas)
- huella `21ba672e0b48d771` front/tests/App.test.jsx (62 líneas)
- huella `7834969d14b27e50` front/tests/PacienteForm.test.jsx (72 líneas)

Sello: 4353a2b518a9ace214e2f51e1ea174cd
