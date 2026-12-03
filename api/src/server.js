import { createApp } from './app.js';
import { createDb, createKnexRepository, ensureSchema } from './repository.js';
import { createLogNotifier } from './notifier.js';

const db = createDb(process.env.DATABASE_URL ?? 'postgres://reto:reto@localhost:5560/pacientes');
await ensureSchema(db);

const port = Number(process.env.PORT ?? 8160);
createApp(createKnexRepository(db), createLogNotifier()).listen(port, () => {
  console.log(`API de pacientes escuchando en http://localhost:${port}`);
});
