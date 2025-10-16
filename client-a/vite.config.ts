import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  server: { port: 3000 },
  plugins: [
    react(),
    federation({
      name: 'clientA',
      remotes: {
        clientB: {                       // <-- object syntax + ESM
          type: 'module',
          name: 'clientB',
          entry: 'http://localhost:3001/remoteEntry.js',
        },
      },
      shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
    }),
  ],
  build: { target: 'chrome89' },
});