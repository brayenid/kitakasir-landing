import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://kitakasir.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
