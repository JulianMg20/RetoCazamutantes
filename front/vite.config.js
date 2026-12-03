import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: {
    // El backend escucha en API_PORT (por defecto, el de tu ficha)
    proxy: { '/api': `http://localhost:${process.env.API_PORT ?? 8160}` },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
    coverage: {
      // Se mide la lógica de la interfaz. Quedan fuera el arranque y el cliente HTTP.
      include: ['src/**'],
      exclude: ['src/main.jsx', 'src/api.js'],
      // Misión 8: la suite del front falla si la cobertura baja del 80 %
      thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 },
    },
  },
});
