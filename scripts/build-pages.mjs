// Assembles the unified GitHub Pages static bundle (dist-pages/) for /, /examples/, /docs/en/, and /docs/ko/.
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

if (fs.existsSync(OUT_DIR)) {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
}

runStep('1/4 Building core library (dist/)', 'npm run build:lib');

runStep(
  `2/4 Building MPA root landing & examples (${PAGES_BASE})`,
  'npx vite build --outDir dist-pages',
  { REDDOKIA_BASE: PAGES_BASE }
);

runStep(
  `3/4 Building dual-locale documentation & API site (${PAGES_BASE}docs/)`,
  'npm run build:docs',
  {
    REDDOKIA_BASE: PAGES_BASE,
    REDDOKIA_DOCS_OUTDIR: 'dist-pages/docs'
  }
);

console.log('\n[build:pages] 4/4 Copying dist/ bundle, writing dist-pages/.nojekyll & verifying bundle...');
const LIB_DIST_DIR = path.join(ROOT_DIR, 'dist');
const PAGES_DIST_DIR = path.join(OUT_DIR, 'dist');
if (fs.existsSync(LIB_DIST_DIR)) {
  fs.cpSync(LIB_DIST_DIR, PAGES_DIST_DIR, { recursive: true });
}
fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '', 'utf8');

const requiredFiles = [
  'index.html',
  'examples/index.html',
  'docs/index.html',
  'docs/en/index.html',
  'docs/en/api/index.html',
  'docs/ko/index.html',
  'docs/ko/api/index.html',
  'dist/reddokia.js',
  'dist/style.css',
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
console.log(`  - Landing:         ${PAGES_BASE}`);
console.log(`  - Playground:      ${PAGES_BASE}examples/`);
console.log(`  - Docs & API (EN): ${PAGES_BASE}docs/en/`);
console.log(`  - Docs & API (KO): ${PAGES_BASE}docs/ko/`);
console.log(`  - ESM Bundle CDN:  ${PAGES_BASE}dist/reddokia.js`);
