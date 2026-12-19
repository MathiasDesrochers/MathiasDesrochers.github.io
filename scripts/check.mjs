#!/usr/bin/env node
// Checks the built site (dist/) before publishing. `npm run check` builds, then runs this.
//  1. PRIVATE: no line of ../private-blocklist.txt appears anywhere (that file lives outside
//     the repo on purpose: it lists what must never be published).
//  2. LINKS: every internal link and local image points to a file that exists.
//  3. REMOTE IMAGES: listed as a reminder (they work, but a local copy is safer).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
if (!existsSync(dist)) { console.error('✗ no dist/: run the build first'); process.exit(1); }

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(html|xml|txt|js|json|css)$/.test(f) && !f.startsWith('__')) files.push(p);
  }
})(dist);

let errors = 0;
const err = (m) => { errors++; console.log(`✗ ${m}`); };

// 1. Private details
const blockFile = join(root, '..', 'private-blocklist.txt');
if (existsSync(blockFile)) {
  const words = readFileSync(blockFile, 'utf8').split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  for (const f of files) {
    const t = readFileSync(f, 'utf8').toLowerCase();
    for (const w of words) if (t.includes(w.toLowerCase())) err(`PRIVATE "${w}" in ${relative(dist, f)}`);
  }
  console.log(`· private check: ${words.length} patterns, ${files.length} files`);
} else {
  console.log('! private-blocklist.txt not found next to the repo: private check skipped');
}

// 2. Internal links and local images
const remote = new Set();
for (const f of files.filter((x) => x.endsWith('.html'))) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src|poster)="([^"#?]+)[^"]*"/g)) {
    const url = m[1];
    if (/^(mailto:|tel:|data:|javascript:)/.test(url)) continue;
    if (/^https?:\/\//.test(url)) {
      if (/\.(jpe?g|png|webp|gif|svg|mp4)$/i.test(url) || url.includes('avatars.githubusercontent')) remote.add(url);
      continue;
    }
    if (!url.startsWith('/')) continue;
    const p = join(dist, decodeURI(url));
    const ok = existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
    if (!ok) err(`BROKEN ${url} in ${relative(dist, f)}`);
  }
}
if (remote.size) console.log(`· remote images (work, but copy them into public/images/ when you can):\n  ${[...remote].join('\n  ')}`);

console.log(errors ? `\n✗ ${errors} problem(s): fix before publishing` : '\n✓ site OK');
process.exit(errors ? 1 : 0);
