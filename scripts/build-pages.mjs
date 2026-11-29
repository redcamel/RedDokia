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

console.log('\n[build:pages] 4/4 Copying dist/ bundle, generating sitemap.xml, writing .nojekyll & verifying bundle...');
const LIB_DIST_DIR = path.join(ROOT_DIR, 'dist');
const PAGES_DIST_DIR = path.join(OUT_DIR, 'dist');
if (fs.existsSync(LIB_DIST_DIR)) {
  fs.cpSync(LIB_DIST_DIR, PAGES_DIST_DIR, { recursive: true });
}
fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '', 'utf8');

const SITE_ORIGIN = 'https://redcamel.github.io';
const htmlUrls = [];

function collectHtmlFiles(dir, relPrefix = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const relPath = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'dist') continue;
      collectHtmlFiles(fullPath, relPath);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      if (entry.name === '404.html') continue;
      if (relPath === 'docs/index.html') continue;
      const cleanRel =
        relPath === 'index.html'
          ? ''
          : relPath.endsWith('/index.html')
            ? relPath.slice(0, -'index.html'.length)
            : relPath;
      htmlUrls.push(`${SITE_ORIGIN}${PAGES_BASE}${cleanRel}`);
    }
  }
}

collectHtmlFiles(OUT_DIR);

// Add all 20 tutorial steps and 2 flagship showcases under /examples/?step=<slug>
const EXAMPLES_DIRS = [
  path.join(ROOT_DIR, 'examples', 'tutorial'),
  path.join(ROOT_DIR, 'examples', 'showcase'),
];
for (const dir of EXAMPLES_DIRS) {
  if (!fs.existsSync(dir)) continue;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      htmlUrls.push(`${SITE_ORIGIN}${PAGES_BASE}examples/?step=${entry.name}`);
    }
  }
}

htmlUrls.sort();

const todayIso = new Date().toISOString().split('T')[0];
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...htmlUrls.map((loc) => {
    const priority =
      loc.endsWith(PAGES_BASE)
        ? '1.0'
        : loc.endsWith('/examples/') || loc.endsWith('/docs/en/') || loc.endsWith('/docs/ko/')
          ? '0.9'
          : loc.includes('/examples/?step=') || loc.includes('/guide/')
            ? '0.8'
            : '0.6';
    return `  <url><loc>${loc}</loc><lastmod>${todayIso}</lastmod><priority>${priority}</priority></url>`;
  }),
  '</urlset>',
  '',
].join('\n');

fs.writeFileSync(path.join(OUT_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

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
  'og-image.png',
  'robots.txt',
  'llms.txt',
  'sitemap.xml',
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
