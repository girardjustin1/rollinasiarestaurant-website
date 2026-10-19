import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { sharingMetadata } from './scripts/sharing-metadata';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), sharingMetadata()],
  // The server bundle only renders HTML at build time; it never serves the public files.
  build: { copyPublicDir: !isSsrBuild },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: false,
  },
}));
