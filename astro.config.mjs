// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import securityHeaders from './src/integrations/security-headers.ts';

export default defineConfig({
  site: 'https://shantanudas.dev',
  integrations: [sitemap(), securityHeaders()],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
