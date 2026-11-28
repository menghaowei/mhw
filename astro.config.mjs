import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://menghaowei.github.io',
  base: '/mhw',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
