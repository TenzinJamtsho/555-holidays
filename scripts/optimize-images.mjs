/* Make web-ready copies of every photo in public/images.
   For each name.jpg it writes name.webp (page images) and name-640.webp
   (cards, thumbnails and phones). The .jpg stays for social-media previews.
   Run after adding or replacing a photo:  node scripts/optimize-images.mjs
   Then add a line describing the photo to ALT in src/lib/site.js.        */
import sharp from 'sharp';
import { readdirSync, statSync } from 'node:fs';

const dir = 'public/images';
const force = process.argv.includes('--all');
let made = 0;
for (const f of readdirSync(dir).filter(f => f.endsWith('.jpg'))) {
  const src = `${dir}/${f}`, full = src.replace(/\.jpg$/, '.webp'), small = src.replace(/\.jpg$/, '-640.webp');
  const stale = out => { try { return force || statSync(out).mtimeMs < statSync(src).mtimeMs; } catch { return true; } };
  if (stale(full)) { await sharp(src).webp({ quality: 66, effort: 6, smartSubsample: true }).toFile(full); made++; }
  if (stale(small)) { await sharp(src).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 68, effort: 6, smartSubsample: true }).toFile(small); made++; }
}
console.log(made ? `Wrote ${made} WebP file(s).` : 'All WebP files are up to date.');
