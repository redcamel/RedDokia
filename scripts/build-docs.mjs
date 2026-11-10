// Builds localized English (/docs/en/api/) and Korean (/docs/ko/api/) TypeDoc references via off-tree staging, then builds VitePress.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { transformSourceJsDoc } from './jsdoc-i18n.mjs';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const STAGING_ROOT = path.join(ROOT_DIR, '.cache', 'typedoc-staging');

function copyAndTransformSrc(srcDir, dstDir, targetLang) {
  fs.mkdirSync(dstDir, { recursive: true });
  for (const ent of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (ent.name === '__tests__') continue;
    const srcPath = path.join(srcDir, ent.name);
    const dstPath = path.join(dstDir, ent.name);
    if (ent.isDirectory()) {
      copyAndTransformSrc(srcPath, dstPath, targetLang);
    } else if (ent.name.endsWith('.test.ts')) {
      continue;
    } else if (ent.name.endsWith('.ts') || ent.name.endsWith('.tsx')) {
      const orig = fs.readFileSync(srcPath, 'utf8');
      const transformed = transformSourceJsDoc(srcPath, orig, targetLang);
      fs.writeFileSync(dstPath, transformed, 'utf8');
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function stageLocale(lang, outDirRel) {
  const stageDir = path.join(STAGING_ROOT, lang);
  fs.rmSync(stageDir, { recursive: true, force: true });
  copyAndTransformSrc(SRC_DIR, path.join(stageDir, 'src'), lang);

  // Append `./react` export in off-tree staging index.ts so TypeDoc generates unified API reference pages while keeping real `src/index.ts` framework-neutral.
  const stagedIndexPath = path.join(stageDir, 'src', 'index.ts');
  const stagedIndexRaw = fs.readFileSync(stagedIndexPath, 'utf8');
  if (!stagedIndexRaw.includes("export * from './react'")) {
    fs.writeFileSync(
      stagedIndexPath,
      `${stagedIndexRaw.trimEnd()}\nexport * from './react';\n`,
      'utf8'
    );
  }

  const stageTsconfig = {
    compilerOptions: {
      target: 'ES2020',
      useDefineForClassFields: true,
      lib: ['ES2020', 'DOM', 'DOM.Iterable'],
      module: 'ESNext',
      skipLibCheck: true,
      moduleResolution: 'bundler',
      resolveJsonModule: true,
      isolatedModules: true,
      noUncheckedSideEffectImports: false,
      jsx: 'react-jsx',
      strict: false,
      rootDir: './src',
      paths: {
        vue: ['./src/vue/vuePeer.d.ts']
      }
    },
    include: ['src']
  };
  fs.writeFileSync(
    path.join(stageDir, 'tsconfig.json'),
    JSON.stringify(stageTsconfig, null, 2),
    'utf8'
  );

  const stageTypedoc = {
    entryPoints: [path.join(stageDir, 'src', 'index.ts').replace(/\\/g, '/')],
    tsconfig: path.join(stageDir, 'tsconfig.json').replace(/\\/g, '/'),
    out: path.join(ROOT_DIR, outDirRel).replace(/\\/g, '/'),
    plugin: ['typedoc-plugin-markdown'],
    lang,
    entryFileName: 'index.md',
    readme: 'none',
    cleanOutputDir: true,
    excludePrivate: true,
    excludeInternal: true,
    hidePageHeader: false,
    useCodeBlocks: true,
    parametersFormat: 'table',
    interfacePropertiesFormat: 'table',
    disableSources: true
  };
  const typedocConfigPath = path.join(stageDir, 'typedoc.json');
  fs.writeFileSync(
    typedocConfigPath,
    JSON.stringify(stageTypedoc, null, 2),
    'utf8'
  );
  return typedocConfigPath;
}

if (fs.existsSync(STAGING_ROOT)) {
  fs.rmSync(STAGING_ROOT, { recursive: true, force: true });
}

console.log('[build:docs] 1/3 Generating English TypeDoc API (docs/en/api/)...');
const enConfig = stageLocale('en', 'docs/en/api');
execSync(`npx typedoc --options "${enConfig}"`, {
  cwd: ROOT_DIR,
  stdio: 'inherit'
});

console.log('[build:docs] 2/3 Generating Korean TypeDoc API (docs/ko/api/)...');
const koConfig = stageLocale('ko', 'docs/ko/api');
execSync(`npx typedoc --options "${koConfig}"`, {
  cwd: ROOT_DIR,
  stdio: 'inherit'
});

console.log('[build:docs] 3/3 Building dual-locale VitePress site...');
execSync('npx vitepress build docs', {
  cwd: ROOT_DIR,
  stdio: 'inherit',
  env: process.env
});
