import fs from 'node:fs';
import path from 'node:path';

const LOCALES_DIR = path.resolve('src/locales');
const LANGS = ['te', 'en', 'hi', 'kn', 'ta'];

function flattenKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (Array.isArray(v)) {
      keys.push(`${full}[${v.length}]`);
    } else if (v && typeof v === 'object') {
      keys.push(...flattenKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

const base = JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, 'en.json'), 'utf8'));
const baseKeys = new Set(flattenKeys(base));
let hasErrors = false;

for (const lang of LANGS) {
  const data = JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, `${lang}.json`), 'utf8'));
  const keys = new Set(flattenKeys(data));
  const missing = [...baseKeys].filter((k) => !keys.has(k));
  if (missing.length > 0) {
    console.error(`[i18n] ${lang}.json is missing keys:`, missing);
    hasErrors = true;
  } else {
    console.log(`[i18n] ${lang}.json OK (${keys.size} keys/arrays)`);
  }
}

if (hasErrors) process.exit(1);
