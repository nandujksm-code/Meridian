// Verifies every URL (main link + deep links) in src/data/{business,health,arts,books,food-travel,design}.ts.
//   node scripts/check-links.mjs [business|health|arts|books|food-travel|design ...]
// Needs Node 23.6+ (imports the .ts data files directly). Writes scripts/link-report.json.
// BROKEN = 404/410 or DNS failure; UNVERIFIED = blocked (401/403/429/5xx) or timeout: check by hand.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const tabs = process.argv.slice(2).length ? process.argv.slice(2) : ['business', 'health', 'arts', 'books', 'food-travel', 'design'];

const targets = [];
for (const tab of tabs) {
  const mod = await import(pathToFileURL(path.join(here, `../src/data/${tab}.ts`)).href);
  for (const o of mod.OUTLETS) {
    targets.push({ tab, name: o.name, label: 'main', url: o.url });
    for (const l of o.links ?? []) targets.push({ tab, name: o.name, label: l.label, url: l.url });
  }
}

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

async function check(t) {
  try {
    const res = await fetch(t.url, {
      redirect: 'follow',
      headers: { 'User-Agent': UA, Accept: 'text/html,*/*;q=0.8', 'Accept-Language': 'en' },
      signal: AbortSignal.timeout(20000),
    });
    res.body?.cancel();
    const state = res.ok ? 'OK' : res.status === 404 || res.status === 410 ? 'BROKEN' : 'UNVERIFIED';
    return { ...t, status: res.status, finalUrl: res.url, state };
  } catch (e) {
    const code = String(e.cause?.code ?? e.name ?? e.message);
    const state = code === 'ENOTFOUND' ? 'BROKEN' : 'UNVERIFIED';
    return { ...t, status: 0, finalUrl: t.url, state, error: code };
  }
}

const results = [];
const queue = [...targets];
await Promise.all(
  Array.from({ length: 10 }, async () => {
    while (queue.length) results.push(await check(queue.shift()));
  }),
);

const trim = (u) => {
  try {
    const x = new URL(u);
    return x.hostname.replace(/^www\./, '') + x.pathname.replace(/\/$/, '');
  } catch {
    return u;
  }
};

results.sort((a, b) => a.tab.localeCompare(b.tab) || a.name.localeCompare(b.name));
for (const state of ['BROKEN', 'UNVERIFIED', 'OK']) {
  const group = results.filter((r) => r.state === state);
  console.log(`\n== ${state} (${group.length}) ==`);
  for (const r of group) {
    const moved = trim(r.finalUrl) !== trim(r.url) ? `  -> ${r.finalUrl}` : '';
    if (state !== 'OK' || moved)
      console.log(`${String(r.status).padEnd(4)} [${r.tab}] ${r.name} (${r.label})  ${r.url}${r.error ? ' [' + r.error + ']' : ''}${moved}`);
  }
}

fs.writeFileSync(
  path.join(here, 'link-report.json'),
  JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2),
);
console.log(`\nChecked ${results.length} links. Report: scripts/link-report.json`);
process.exit(results.some((r) => r.state === 'BROKEN') ? 1 : 0);
