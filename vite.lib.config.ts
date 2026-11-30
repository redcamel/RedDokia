// Vite library build configuration for packaging root `reddokia` (Pure ESM, framework-neutral bundle).
import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: 'oxc',
    lib: {
      entry: path.resolve(import.meta.dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: () => 'reddokia.js',
    },
    rolldownOptions: {
      external: [],
      output: {
        minify: {
          compress: true,
          mangle: true,
          codegen: {
            removeWhitespace: true,
          },
        },
        comments: {
          legal: false,
          annotation: true,
          jsdoc: false,
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'style.css';
          }
          return assetInfo.name || 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
