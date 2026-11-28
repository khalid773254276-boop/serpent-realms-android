import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const svg = await fs.readFile('assets/snake-app-icon.svg');
const root = 'android/app/src/main/res';

// Android 8+ prefers adaptive icons in mipmap-anydpi-v26. Remove those
// generated defaults so Android resolves the custom density-specific PNGs.
await fs.rm(path.join(root, 'mipmap-anydpi-v26'), { recursive: true, force: true });
await fs.rm(path.join(root, 'mipmap-anydpi'), { recursive: true, force: true });

const sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
for (const [density, size] of Object.entries(sizes)) {
  const dir = path.join(root, 'mipmap-' + density);
  await fs.mkdir(dir, { recursive: true });
  const png = await sharp(svg).resize(size, size).png().toBuffer();
  await fs.writeFile(path.join(dir, 'ic_launcher.png'), png);
  await fs.writeFile(path.join(dir, 'ic_launcher_round.png'), png);
}
console.log('Generated custom snake launcher icons and removed default adaptive icon overrides.');
