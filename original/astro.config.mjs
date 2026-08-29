import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://heriscaleup.github.io',
  base: '/mahagoni',
  output: 'static',
  trailingSlash: 'always',
  prefetch: false
});
