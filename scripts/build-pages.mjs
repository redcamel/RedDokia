import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'dist-pages');
const PAGES_BASE = (process.env.REDDOKIA_BASE || '/RedDokia/').replace(
  /\/?$/,
  '/'
);

function runStep(label, command, extraEnv = {}) {
  console.log(`\n[build:pages] ${label}...`);
  execSync(command, {
    cwd: ROOT_DIR,
    stdio: 'inherit',
    env: {
      ...process.env,
      ...extraEnv
    }
  });
}

// 1. Clean output directory
if (fs.existsSync(OUT_DIR)) {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
}

// 2. Build library bundle & declarations (dist/)
runStep('1/4 Building core library (dist/)', 'npm run build:lib');

// 3. Build MPA Root Landing (/) + Playground (/examples/) into dist-pages/
runStep(
  `2/4 Building MPA root landing & examples (${PAGES_BASE})`,
  'npx vite build --outDir dist-pages',
  { REDDOKIA_BASE: PAGES_BASE }
);

// 4. Generate TypeDoc API & build VitePress docs directly into dist-pages/docs/
//    (keeps local docs/.vitepress/dist intact for npm run dev!)
runStep(
  `3/4 Building documentation & API site (${PAGES_BASE}docs/)`,
  'npm run build:docs',
  {
    REDDOKIA_BASE: PAGES_BASE,
    REDDOKIA_DOCS_OUTDIR: 'dist-pages/docs'
  }
);

// 5. Emit .nojekyll to prevent GitHub Jekyll from ignoring underscore-prefixed chunks
console.log('\n[build:pages] 4/4 Writing dist-pages/.nojekyll & verifying bundle...');
fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '', 'utf8');

// 6. Verify required output artifacts
const requiredFiles = [
  'index.html',
  'examples/index.html',
  'docs/index.html',
  'docs/api/index.html',
  'favicon.svg',
  '.nojekyll'
];

for (const rel of requiredFiles) {
  const full = path.join(OUT_DIR, rel);
  if (!fs.existsSync(full)) {
    throw new Error(`[build:pages] Missing required artifact: dist-pages/${rel}`);
  }
}

console.log(`\n[build:pages] Success! Unified GitHub Pages artifact ready at dist-pages/ (base: ${PAGES_BASE})`);
console.log(`  - Landing:    ${PAGES_BASE}`);
console.log(`  - Playground: ${PAGES_BASE}examples/`);
console.log(`  - Docs & API: ${PAGES_BASE}docs/`);
