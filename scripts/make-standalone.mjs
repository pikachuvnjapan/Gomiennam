import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve, extname, basename } from 'node:path';

const dist = resolve('dist');
const mimeTypes = {
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.woff': 'font/woff',
};

function dataUrl(file) {
  const mime = mimeTypes[extname(file).toLowerCase()];
  if (!mime) throw new Error(`Unsupported asset: ${file}`);
  return `data:${mime};base64,${readFileSync(file).toString('base64')}`;
}

let html = readFileSync(resolve(dist, 'index.html'), 'utf8');
const script = html.match(/<script[^>]*src="([^"]+\.js)"[^>]*><\/script>/);
const stylesheet = html.match(/<link[^>]*href="([^"]+\.css)"[^>]*>/);
if (!script || !stylesheet) throw new Error('Vite output is missing its JavaScript or CSS entry.');

const js = readFileSync(resolve(dist, script[1].replace(/^\//, '')), 'utf8')
  .replace(/<\/script/gi, '<\\/script');
const css = readFileSync(resolve(dist, stylesheet[1].replace(/^\//, '')), 'utf8')
  .replace(/url\((['"]?)(\/(?:assets|images)\/[^'"()]+)\1\)/g, (_, quote, url) =>
    `url("${dataUrl(resolve(dist, url.slice(1)))}")`);

const images = Object.fromEntries(readdirSync(resolve(dist, 'images'))
  .map(name => [name, dataUrl(resolve(dist, 'images', name))]));
images['logo.svg'] = dataUrl(resolve(dist, 'logo.svg'));

html = html.replace(/<script>if \(location\.protocol === 'file:'\) location\.replace\('\.\/Gomiennam\.html'\);<\/script>/, '')
  .replace(stylesheet[0], () => `<style>${css}</style>`)
  .replace(script[0], '')
  .replace('href="/logo.svg"', `href="${images['logo.svg']}"`)
  .replace('</body>', () => `<script>window.GOMIENNAM_EMBEDDED_ASSETS=${JSON.stringify(images)};</script>\n<script type="module">${js}</script>\n</body>`);

writeFileSync(resolve('Gomiennam.html'), html);
writeFileSync(resolve(dist, 'Gomiennam.html'), html);
console.log(`Standalone HTML created: ${basename('Gomiennam.html')}`);
