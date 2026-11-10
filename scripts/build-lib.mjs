import { build } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function buildAllEntries() {
  // 1. Main entry (`reddokia` — React + Vanilla + Core + style.css)
  await build({
    configFile: path.resolve(rootDir, 'vite.lib.config.ts'),
  });

  // 2. Vanilla entry (`reddokia/vanilla` — Zero external dependencies)
  await build({
    configFile: false,
    root: rootDir,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: path.resolve(rootDir, 'src/vanilla/index.ts'),
        name: 'RedDokiaVanilla',
        formats: ['es', 'umd'],
        fileName: (format) =>
          format === 'es' ? 'vanilla.js' : 'vanilla.umd.cjs',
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

  // 3. Headless Core entry (`reddokia/core` — Pure math/tree/solver/history, zero DOM/framework dependencies)
  await build({
    configFile: false,
    root: rootDir,
    build: {
      outDir: 'dist',
      emptyOutDir: false,
      lib: {
        entry: path.resolve(rootDir, 'src/core/index.ts'),
        name: 'RedDokiaCore',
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
