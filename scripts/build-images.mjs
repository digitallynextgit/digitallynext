// Makes the sized WebP copies that src/lib/image-loader.ts serves for local images, so no image
// goes through the hosted image optimiser. Runs before `next build` (see the build script in
// package.json); the output, public/_img/, is not committed.
//
//   node scripts/build-images.mjs
//
// For every png, jpg and webp under public/ it writes public/_img/<width>/<same path> for each
// width in src/config/image-sizes.json. A .webp keeps its name; anything else gains ".webp".
// No copy is wider than its source: widths past it get the full-size copy. A copy newer than its
// source is kept, so a second run only does new or changed images.
import { copyFile, mkdir, readdir, readFile, stat } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC = 'public';
const OUT = path.join(PUBLIC, '_img');
/** Folders under public/ that are not images for next/image. */
const SKIP = new Set([OUT]);

const sizes = JSON.parse(await readFile('src/config/image-sizes.json', 'utf8'));
const WIDTHS = [...new Set([...sizes.imageSizes, ...sizes.deviceSizes])].sort((a, b) => a - b);

async function* rasters(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP.has(full)) yield* rasters(full);
    } else if (/\.(png|jpe?g|webp)$/i.test(entry.name)) {
      yield full;
    }
  }
}

async function isFresh(out, sourceTime) {
  try {
    return (await stat(out)).mtimeMs >= sourceTime;
  } catch {
    return false;
  }
}

let made = 0;
let kept = 0;

async function build(file) {
  const rel = path.relative(PUBLIC, file);
  const name = rel.endsWith('.webp') ? rel : `${rel}.webp`;
  const sourceTime = (await stat(file)).mtimeMs;
  const { width: sourceWidth = WIDTHS.at(-1) } = await sharp(file).metadata();
  // Logos and graphics (png) keep crisp edges; photos are fine at 75.
  const webp = /\.png$/i.test(file) ? { quality: 90, alphaQuality: 100 } : { quality: 75 };

  let fullSize = null;
  for (const width of WIDTHS) {
    const out = path.join(OUT, String(width), name);
    if (await isFresh(out, sourceTime)) {
      kept++;
      if (width >= sourceWidth) fullSize ??= out;
      continue;
    }
    await mkdir(path.dirname(out), { recursive: true });
    if (width >= sourceWidth && fullSize) {
      await copyFile(fullSize, out);
    } else {
      await sharp(file)
        .resize({ width: Math.min(width, sourceWidth), withoutEnlargement: true })
        .webp({ ...webp, effort: 4 })
        .toFile(out);
      if (width >= sourceWidth) fullSize = out;
    }
    made++;
  }
}

const files = [];
for await (const file of rasters(PUBLIC)) files.push(file);

const started = Date.now();
const queue = [...files];
await Promise.all(
  Array.from({ length: Math.max(1, availableParallelism() - 1) }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) await build(file);
  })
);

console.log(
  `images: ${files.length} sources × ${WIDTHS.length} widths: ${made} made, ${kept} up to date in ${((Date.now() - started) / 1000).toFixed(1)}s`
);
