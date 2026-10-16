import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { sharingMetadata } from './scripts/sharing-metadata';

export default defineConfig({
  plugins: [react(), sharingMetadata()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: false,
  },
});
