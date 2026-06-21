import { createServer } from 'vite';
import react from '@vitejs/plugin-react';

async function start() {
  const server = await createServer({
    configFile: false,
    root: process.cwd(),
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: 5173,
    },
  });
  await server.listen();
  server.printUrls();
}

start().catch(console.error);
