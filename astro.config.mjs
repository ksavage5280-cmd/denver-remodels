import { defineConfig } from 'astro/config';

export default defineConfig({
  outDir: './dist',
  srcDir: './src',
  publicDir: './public',
  output: 'static',
});
