#!/usr/bin/env node
// Smoke-check rendered pages of a production build: status, <html lang>, title, description,
// Open Graph, canonical, hreflang, robots. Run `npm run build` first.
// Usage:
//   node smoke.mjs [--base http://localhost:3011] [--public /,/en] [--member /my,/chat] [--expect404 /fr]
//   Without --base, starts `next start` on a free port and stops it afterwards.
// Exit code 1 if any check fails. Prints a JSON report to stdout.
import { execSync, spawn } from 'node:child_process';
import { createServer } from 'node:net';

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .reduce(
      (pairs, arg, i, all) =>
        arg.startsWith('--') ? [...pairs, [arg.slice(2), all[i + 1]]] : pairs,
      [],
    ),
);
const list = (value, fallback) => (value ? value.split(',').filter(Boolean) : fallback);
const publicPaths = list(args.public, ['/', '/en']);
const memberPaths = list(args.member, []);
const notFoundPaths = list(args.expect404, []);

// Git Bash on Windows rewrites "/en" into "C:/Program Files/Git/en" — run with MSYS_NO_PATHCONV=1
const badPath = [...publicPaths, ...memberPaths, ...notFoundPaths].find((p) => !p.startsWith('/'));
if (badPath)
  fail(
    `path must start with "/": ${badPath} (on Git Bash, prefix the command with MSYS_NO_PATHCONV=1)`,
  );

const freePort = () =>
  new Promise((resolve) => {
    const srv = createServer().listen(0, () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });

let server;
let base = args.base;
if (!base) {
  const port = await freePort();
  base = `http://localhost:${port}`;
  server = spawn('npx', ['next', 'start', '-p', String(port)], { shell: true, stdio: 'ignore' });
  let up = false;
  for (let i = 0; i < 60 && !up; i++) {
    await new Promise((r) => setTimeout(r, 500));
    up = await fetch(base, { redirect: 'manual' }).then(
      () => true,
      () => false,
    );
  }
  if (!up) {
    stop();
    fail('next start did not come up — did you run `npm run build`?');
  }
}

function stop() {
  if (!server?.pid) return;
  try {
    if (process.platform === 'win32')
      execSync(`taskkill /pid ${server.pid} /T /F`, { stdio: 'ignore' });
    else process.kill(-server.pid);
  } catch {
    server.kill();
  }
}
function fail(msg) {
  console.error(`✖ ${msg}`);
  process.exit(2);
}

const pick = (html, re) => html.match(re)?.[1]?.trim() ?? null;
const meta = (html, attr, key) =>
  pick(html, new RegExp(`<meta[^>]*${attr}="${key}"[^>]*content="([^"]*)"`, 'i')) ??
  pick(html, new RegExp(`<meta[^>]*content="([^"]*)"[^>]*${attr}="${key}"`, 'i'));

async function inspect(path) {
  const res = await fetch(base + path);
  const html = await res.text();
  return {
    path,
    status: res.status,
    lang: pick(html, /<html[^>]*lang="([^"]+)"/i),
    title: pick(html, /<title>([^<]*)<\/title>/i),
    description: meta(html, 'name', 'description'),
    ogTitle: meta(html, 'property', 'og:title'),
    ogImage: meta(html, 'property', 'og:image'),
    canonical: pick(html, /<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i),
    hreflang: [...html.matchAll(/<link[^>]*hreflang="([^"]+)"/gi)].map((m) => m[1]),
    robots: meta(html, 'name', 'robots'),
  };
}

const results = [];
try {
  for (const path of publicPaths) {
    const r = await inspect(path);
    const problems = [];
    if (r.status !== 200) problems.push(`status ${r.status}`);
    if (!r.lang) problems.push('no <html lang>');
    if (!r.title) problems.push('no <title>');
    if (!r.description) problems.push('no meta description');
    if (!r.ogTitle) problems.push('no og:title');
    if (!r.ogImage) problems.push('no og:image (warn until OG images exist)');
    if (!r.canonical) problems.push('no canonical');
    if (r.hreflang.length === 0) problems.push('no hreflang alternates');
    if (r.robots?.includes('noindex')) problems.push('public page is noindex');
    results.push({ kind: 'public', ...r, problems });
  }
  for (const path of memberPaths) {
    const r = await inspect(path);
    const problems = [];
    if (r.status >= 500) problems.push(`status ${r.status}`);
    if (!r.robots?.includes('noindex')) problems.push('member page is indexable (missing noindex)');
    results.push({ kind: 'member', ...r, problems });
  }
  for (const path of notFoundPaths) {
    const r = await inspect(path);
    results.push({
      kind: 'expect404',
      ...r,
      problems: r.status === 404 ? [] : [`expected 404, got ${r.status}`],
    });
  }
} finally {
  stop();
}

console.log(JSON.stringify({ base, results }, null, 2));
const hard = results.flatMap((r) => r.problems.filter((p) => !p.includes('(warn')));
process.exit(hard.length ? 1 : 0);
