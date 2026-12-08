import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://misa.is-a.dev',
  integrations: [react()],
  build: { format: 'file' },
});
