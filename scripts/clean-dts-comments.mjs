// Strips @ko localization tags from generated dist/**/*.d.ts files so npm consumers see pure standard English JSDoc.
import fs from 'node:fs';
import path from 'node:path';
import { transformSourceJsDoc } from './jsdoc-i18n.mjs';

const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist');

function walkDts(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walkDts(full, list);
    } else if (ent.name.endsWith('.d.ts')) {
      list.push(full);
    }
  }
  return list;
}

for (const file of walkDts(DIST_DIR)) {
  const raw = fs.readFileSync(file, 'utf8');
  if (!raw.includes('@ko')) continue;
  const cleaned = transformSourceJsDoc(file, raw, 'en');
  if (cleaned !== raw) {
    fs.writeFileSync(file, cleaned, 'utf8');
  }
}
