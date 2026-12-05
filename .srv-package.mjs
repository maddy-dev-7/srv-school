import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = resolve('srv-homepage');
const dist = resolve(root, 'dist');
let html = await readFile(resolve(dist, 'index.html'), 'utf8');
const scriptTag = html.match(/<script[^>]+src="([^"]+)"[^>]*><\/script>/);
const styleTag = html.match(/<link[^>]+href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (!scriptTag || !styleTag) throw Error('Expected Vite build assets');

let app = await readFile(resolve(dist, '.' + scriptTag[1]), 'utf8');
const styles = await readFile(resolve(dist, '.' + styleTag[1]), 'utf8');
for (const name of ['logo', 'campus', 'trust', 'veeranan', 'selvarathi']) {
  const source = '/images/' + name + '.webp';
  const image = await readFile(resolve(dist, '.' + source));
  const dataUrl = 'data:image/webp;base64,' + image.toString('base64');
  app = app.replaceAll(source, dataUrl);
  html = html.replaceAll(source, dataUrl);
}
app = app.replace(/<\/script/gi, '<\\/script');
html = html.replace(scriptTag[0], () => '')
  .replace(styleTag[0], () => '<style>' + styles + '</style>')
  .replace('</body>', () => '<script type="module">' + app + '</script></body>');
if (!html.includes('Education from') || !html.includes('programme-tabs') || html.includes('src="/assets/')) {
  throw Error('Standalone build verification failed');
}
await writeFile(resolve(process.argv[2] ?? 'SRV_Homepage.html'), html);
console.log('Standalone React build saved.');

