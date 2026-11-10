import { build } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function buildAllEntries() {
  // 1. Main entry (`reddokia` — Unified root entry + style.css, Pure ESM)
  await build({
    configFile: path.resolve(rootDir, 'vite.lib.config.ts'),
  });

  // 2. React 18/19 entry (`reddokia/react` — External 'react' & 'react-dom', Pure ESM)
  await build({
    configFile: false,
    root: rootDir,
    plugins: [react()],
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: path.resolve(rootDir, 'src/react/index.ts'),
        formats: ['es'],
        fileName: () => 'react.js',
      },
      rollupOptions: {
        external: [
          'react',
          'react-dom',
          'react/jsx-runtime',
          'react/jsx-dev-runtime',
        ],
        output: {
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

  // 3. Vanilla entry (`reddokia/vanilla` — Zero external dependencies, Pure ESM)
  await build({
    configFile: false,
    root: rootDir,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: path.resolve(rootDir, 'src/vanilla/index.ts'),
        formats: ['es'],
        fileName: () => 'vanilla.js',
      },
      rollupOptions: {
        external: [],
        output: {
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

  // 3. Vue 3 entry (`reddokia/vue` — External 'vue' peer dependency, Pure ESM)
  await build({
    configFile: false,
    root: rootDir,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: path.resolve(rootDir, 'src/vue/index.ts'),
        formats: ['es'],
        fileName: () => 'vue.js',
      },
      rollupOptions: {
        external: ['vue'],
        output: {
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

  // 4. Svelte 4/5 entry (`reddokia/svelte` — Zero external runtime dependencies, Pure ESM)
  await build({
    configFile: false,
    root: rootDir,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: path.resolve(rootDir, 'src/svelte/index.ts'),
        formats: ['es'],
        fileName: () => 'svelte.js',
      },
      rollupOptions: {
        external: [],
        output: {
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

  // 5. Headless Core entry (`reddokia/core` — Pure math/tree/solver/history, zero DOM/framework dependencies, Pure ESM)
  await build({
    configFile: false,
    root: rootDir,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: path.resolve(rootDir, 'src/core/index.ts'),
        formats: ['es'],
        fileName: () => 'core.js',
      },
      rollupOptions: {
        external: [],
      },
    },
  });
}

buildAllEntries().catch((err) => {
  console.error('[build-lib] Failed:', err);
  process.exit(1);
});
