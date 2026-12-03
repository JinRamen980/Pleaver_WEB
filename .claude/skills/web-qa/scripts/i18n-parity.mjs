#!/usr/bin/env node
// Compare translation keys between web locales (ko is the source of truth), and optionally
// against the app repo's locales to spot keys that exist in both with different text paths.
// Usage: node i18n-parity.mjs [--app ../Pleaver_APP/src/shared/i18n/locales]
// Exit code 1 if web locales are missing keys from each other.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const WEB_DIR = 'src/shared/i18n/locales';
const appIndex = process.argv.indexOf('--app');
const APP_DIR = appIndex > -1 ? process.argv[appIndex + 1] : null;

const flatten = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? flatten(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]],
  );
const load = (dir, locale) =>
  new Map(flatten(JSON.parse(readFileSync(join(dir, `${locale}.json`), 'utf8'))));

const ko = load(WEB_DIR, 'ko');
const en = load(WEB_DIR, 'en');
const report = {
  missingInEn: [...ko.keys()].filter((k) => !en.has(k)),
  missingInKo: [...en.keys()].filter((k) => !ko.has(k)),
  emptyValues: [...ko, ...en].filter(([, v]) => v === '').map(([k]) => k),
};

if (APP_DIR && existsSync(join(APP_DIR, 'ko.json'))) {
  const appKo = load(APP_DIR, 'ko');
  // Same Korean text under different keys → probably should share the app's key
  const byText = new Map([...appKo].map(([k, v]) => [v, k]));
  report.sameTextDifferentKey = [...ko]
    .filter(([k, v]) => byText.has(v) && byText.get(v) !== k)
    .map(([k, v]) => ({ web: k, app: byText.get(v), text: v }));
  // Same key, different Korean text → shared meaning drifted
  report.sameKeyDifferentText = [...ko]
    .filter(([k, v]) => appKo.has(k) && appKo.get(k) !== v)
    .map(([k, v]) => ({ key: k, web: v, app: appKo.get(k) }));
}

console.log(JSON.stringify(report, null, 2));
process.exit(report.missingInEn.length || report.missingInKo.length ? 1 : 0);
