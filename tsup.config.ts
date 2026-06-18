import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: ['src/index.ts'],
    format: ['esm'],
    dts: true,
    outDir: 'dist',
    external: ['vite', 'parse5', 'postcss', 'postcss-scss'],
  },
  {
    entry: ['src/client/overlay.ts'],
    format: ['esm'],
    outDir: 'dist/client',
    minify: true,
  },
]);
