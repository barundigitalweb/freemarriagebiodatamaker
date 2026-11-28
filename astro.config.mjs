import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://freemarriagebiodatamaker.com',
  output: 'static',
  trailingSlash: 'never',
  integrations: [
    tailwind(),
    react()
  ],
  compressHTML: true,
  build: {
    format: 'file',
    inlineStylesheets: 'auto'
  }
});
