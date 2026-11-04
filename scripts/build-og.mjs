/**
 * სოციალური ბარათის (OG image) გენერაცია: კონცეპტ-ილუსტრაციის SVG-იდან
 * სტანდარტული 1200×630 PNG. სურათი იგივე რჩება, იცვლება მხოლოდ ფორმატი და ზომა.
 *
 * გაშვება: node scripts/build-og.mjs
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const source = join(root, 'public', 'images', 'square-context-concept.svg');
const target = join(root, 'public', 'images', 'square-context-concept-1200x630.png');

const svg = await readFile(source);
const png = await sharp(svg, { density: 144 })
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .png({ compressionLevel: 9 })
  .toBuffer();

await writeFile(target, png);
console.log(`OG image written: ${target} (${png.length} bytes)`);
