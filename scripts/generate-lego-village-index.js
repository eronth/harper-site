#!/usr/bin/env node

/**
 * Generates an index.ts for every photo folder under src/assets/lego-village
 * (any folder with images and no subfolders), exporting its images as an array.
 *
 * Folders that already have an index.ts are skipped unless --force is passed.
 *
 *   npm run generate-lego-village-index [-- --force]
 */

import fs from 'fs';
import path from 'path';

const ROOT = path.join(import.meta.dirname, '../src/assets/lego-village');
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
const force = process.argv.includes('--force');

// "elf toy workshop" -> "elfToyWorkshopImages"
const toVariableName = (name) =>
  name
    .split(/[\s-]+/)
    .map((w, i) => (i ? w[0].toUpperCase() : w[0].toLowerCase()) + w.slice(1).toLowerCase())
    .join('') + 'Images';

function processFolder(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const subfolders = entries.filter((e) => e.isDirectory());

  if (subfolders.length) {
    subfolders.forEach((e) => processFolder(path.join(dir, e.name)));
    return;
  }

  const name = path.basename(dir);
  const images = entries
    .filter((e) => e.isFile() && IMAGE_EXTENSIONS.includes(path.extname(e.name).toLowerCase()))
    .map((e) => e.name)
    .sort();
  const indexPath = path.join(dir, 'index.ts');

  if (!images.length) return;
  if (!force && fs.existsSync(indexPath)) {
    console.log(`⏭️  ${path.relative(ROOT, dir)} (has index.ts)`);
    return;
  }

  const varName = toVariableName(name);
  const content = [
    `// ${name[0].toUpperCase() + name.slice(1)} images`,
    ...images.map((file, i) => `import img${i + 1} from './${file}';`),
    '',
    `export const ${varName} = [`,
    ...images.map((_, i) => `  img${i + 1},`),
    '];',
    '',
    `export default ${varName};`,
    '',
  ].join('\n');

  fs.writeFileSync(indexPath, content);
  console.log(`✅ ${path.relative(ROOT, dir)} (${images.length} images)`);
}

processFolder(ROOT);
