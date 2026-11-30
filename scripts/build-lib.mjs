import { build } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const sharedOutputMinify = {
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
};

async function buildAllEntries() {
  // 1. Main entry (`reddokia` — Unified root entry + style.css, Pure ESM)
  await build({
    configFile: path.resolve(rootDir, 'vite.lib.config.ts'),
  });

  // 2. React 18/19 entry (`reddokia/react` — External 'react' & 'react-dom', Pure ESM)
  await build({
    configFile: false,
    publicDir: false,
    root: rootDir,
    plugins: [react()],
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      minify: 'oxc',
      lib: {
        entry: path.resolve(rootDir, 'src/react/index.ts'),
        formats: ['es'],
        fileName: () => 'react.js',
      },
      rolldownOptions: {
        external: [
          'react',
          'react-dom',
          'react/jsx-runtime',
          'react/jsx-dev-runtime',
        ],
        output: sharedOutputMinify,
      },
    },
  });

  // 3. Vue 3 entry (`reddokia/vue` — External 'vue' peer dependency, Pure ESM)
  await build({
    configFile: false,
    publicDir: false,
    root: rootDir,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      minify: 'oxc',
      lib: {
        entry: path.resolve(rootDir, 'src/vue/index.ts'),
        formats: ['es'],
        fileName: () => 'vue.js',
      },
      rolldownOptions: {
        external: ['vue'],
        output: sharedOutputMinify,
      },
    },
  });

  // 4. Svelte 5 entry (`reddokia/svelte` — External 'svelte' peer dependency, Pure ESM)
  await build({
    configFile: false,
    publicDir: false,
    root: rootDir,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      minify: 'oxc',
      lib: {
        entry: path.resolve(rootDir, 'src/svelte/index.ts'),
        formats: ['es'],
        fileName: () => 'svelte.js',
      },
      rolldownOptions: {
        external: ['svelte', 'svelte/reactivity'],
        output: sharedOutputMinify,
      },
    },
  });
}

buildAllEntries().catch((err) => {
  console.error('[build-lib] Failed:', err);
  process.exit(1);
});
