import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  server: { port: 3001 },
  plugins: [
    react(),
    federation({
      name: 'clientB',
      filename: 'remoteEntry.js',
      library: { type: 'module' },     // <-- key change
      exposes: { './Widget': './src/Widget.tsx' },
      shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
    })
  ],
  build: { target: 'chrome89' },
});