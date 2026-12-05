// Build the site and verify the deployable output in srv-homepage/dist.
// Usage (from the repo root): node .srv-package.mjs
//
// dist/ is a multi-page static site:
//   /          dist/index.html      Sri Raam Vidyalaya homepage
//   /lp1/      dist/lp1/index.html  SRV Group of Institutions landing page
//   /lp2/      dist/lp2/index.html  Sri Raam Vidyalaya landing page
// Upload the whole dist/ folder to any static host.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const root = resolve('srv-homepage');
const dist = resolve(root, 'dist');

execSync('npm run build', { cwd: root, stdio: 'inherit' });

const pages = [
  { file: 'index.html', expect: 'Sri Raam Vidyalaya' },
  { file: 'lp1/index.html', expect: 'SRV Group of Institutions' },
  { file: 'lp2/index.html', expect: 'Sri Raam Vidyalaya' },
];

const missing = [];
const checkAsset = (from, ref) => {
  if (!ref.startsWith('/') || ref.startsWith('//')) return; // external URLs are not ours to check
  const path = join(dist, decodeURI(ref.split(/[?#]/)[0]));
  if (!existsSync(path)) missing.push(`${from} -> ${ref}`);
};

for (const { file, expect } of pages) {
  const path = join(dist, file);
  if (!existsSync(path)) throw Error(`Missing page: dist/${file}`);
  const html = await readFile(path, 'utf8');
  if (!html.includes(expect)) throw Error(`dist/${file} does not look like the ${expect} page`);
  if (html.includes('src="/src')) throw Error(`dist/${file} still points at source files`);
  for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) checkAsset(file, ref);
}

// Images referenced from the bundled JavaScript (literal paths only).
const assets = join(dist, 'assets');
for (const name of await readdir(assets)) {
  if (!name.endsWith('.js')) continue;
  const js = await readFile(join(assets, name), 'utf8');
  for (const [, ref] of js.matchAll(/(?<!\+)["'`](\/(?:images|img)\/[\w.-]+\.(?:webp|png|jpe?g|svg))/g)) checkAsset(`assets/${name}`, ref);
}

if (missing.length) throw Error('Missing assets:\n  ' + missing.join('\n  '));
console.log('\nBuild verified: dist/ has /, /lp1/ and /lp2/ with all referenced assets.');
