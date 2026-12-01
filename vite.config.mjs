import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['REACT_APP_', 'VITE_']);
  return {
    plugins: [react()],
    // Preserve the existing public URL configuration without exposing other env values.
    define: {
      'process.env.REACT_APP_API_URL': JSON.stringify(env.VITE_API_URL || env.REACT_APP_API_URL || 'http://localhost:5000/api'),
      'process.env.REACT_APP_SOCKET_URL': JSON.stringify(env.VITE_SOCKET_URL || env.REACT_APP_SOCKET_URL || ''),
    },
    build: { outDir: 'build', emptyOutDir: true },
    css: { preprocessorOptions: { scss: { quietDeps: true } } },
    test: {
      globals: true, environment: 'jsdom',
      setupFiles: ['./src/setupTests.js'], clearMocks: true,
      include: ['src/**/*.test.{js,jsx}'],
      maxWorkers: 2,
    },
  };
});
