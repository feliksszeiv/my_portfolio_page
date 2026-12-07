// Converts the original artworks in /references/artworks into web-sized WebP files in /public/art.
import sharp from 'sharp';
import { readdirSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join, parse } from 'node:path';

const SRC = 'references/artworks';
const OUT = 'public/art';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

mkdirSync(OUT, { recursive: true });
const manifest = {};
for (const file of walk(SRC)) {
  const category = file.split(/[\\/]/)[2];
  const name = `${slug(category)}-${slug(parse(file).name)}`;
  for (const [suffix, width] of [['full', 2000], ['thumb', 700]]) {
    const out = join(OUT, `${name}-${suffix}.webp`);
    const info = await sharp(file)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: suffix === 'full' ? 82 : 75 })
      .toFile(out);
    if (suffix === 'thumb') manifest[name] = { width: info.width, height: info.height };
    console.log(out, `${info.width}x${info.height}`, Math.round(info.size / 1024) + 'KB');
  }
}
mkdirSync('src/data', { recursive: true });
writeFileSync('src/data/artManifest.json', JSON.stringify(manifest, null, 2));
