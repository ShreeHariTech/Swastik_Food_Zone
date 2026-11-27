/**
 * Image optimiser for Swastik Food Zone.
 * Usage:  node tools/optimize-images.js <source-image> <output-name> [maxWidth]
 * Writes assets/images/<output-name>-640 / -1280 (/-1920) .avif + .webp
 * (only sizes up to maxWidth / the source width are generated).
 */
const sharp = require('sharp');
const path = require('path');
const OUT = path.join(__dirname, '..', 'assets', 'images');
const WIDTHS = [640, 1280, 1920];

async function optimise(src, name, maxWidth = 1280) {
  const meta = await sharp(src).metadata();
  const made = [];
  for (const w of WIDTHS) {
    if (w > maxWidth || (w !== 640 && meta.width < w * 0.75)) continue; // small sources still get a (non-enlarged) large file
    const base = sharp(src).rotate().resize({ width: w, withoutEnlargement: true });
    await base.clone().webp({ quality: 78 }).toFile(path.join(OUT, `${name}-${w}.webp`));
    await base.clone().avif({ quality: 52 }).toFile(path.join(OUT, `${name}-${w}.avif`));
    made.push(w);
  }
  if (!made.length) throw new Error(`${src} is too small (min 640px wide)`);
  return made;
}

module.exports = optimise;
if (require.main === module) {
  const [src, name, max] = process.argv.slice(2);
  if (!src || !name) { console.log('Usage: node tools/optimize-images.js <source> <name> [maxWidth]'); process.exit(1); }
  optimise(src, name, Number(max) || 1280).then(w => console.log(name, w.join(', '))).catch(e => { console.error(e.message); process.exit(1); });
}
