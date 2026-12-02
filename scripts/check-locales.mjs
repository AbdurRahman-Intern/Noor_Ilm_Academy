// Verifies that all five locale files have exactly the same keys,
// and that no non-English value is an untranslated copy of the English text.
// Usage: npm run check:i18n
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'locales');
const langs = ['en', 'fa', 'ps', 'ar', 'ur'];

function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') flatten(v, key, out);
    else out[key] = v;
  }
  return out;
}

const data = Object.fromEntries(
  langs.map((l) => [l, flatten(JSON.parse(readFileSync(join(root, l, 'translation.json'), 'utf8')))]),
);

const enKeys = Object.keys(data.en);
let problems = 0;

for (const lang of langs.slice(1)) {
  const keys = new Set(Object.keys(data[lang]));
  const missing = enKeys.filter((k) => !keys.has(k));
  const extra = [...keys].filter((k) => !(k in data.en));
  const empty = [...keys].filter((k) => String(data[lang][k]).trim() === '');
  // Values that are still plain English (Latin letters only, longer than a word)
  const latinOnly = enKeys.filter((k) => {
    const v = String(data[lang][k] ?? '');
    return v === data.en[k] && /[A-Za-z]{4,}/.test(v) && !/^(Zoom|WhatsApp)$/.test(v);
  });

  console.log(`${lang}: ${keys.size} keys, missing ${missing.length}, extra ${extra.length}, empty ${empty.length}, untranslated ${latinOnly.length}`);
  for (const [label, list] of [['missing', missing], ['extra', extra], ['empty', empty], ['untranslated', latinOnly]]) {
    if (list.length) {
      problems += list.length;
      console.log(`  ${label}:`, list.slice(0, 15).join(', '));
    }
  }
}

console.log(`en: ${enKeys.length} keys`);
if (problems) {
  console.error(`\n${problems} problem(s) found.`);
  process.exit(1);
}
console.log('\nAll locales are in sync.');
