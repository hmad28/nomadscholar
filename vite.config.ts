import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { metaHtml } from './skrip/meta-html';

export default defineConfig({
  plugins: [react(), metaHtml()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
});
