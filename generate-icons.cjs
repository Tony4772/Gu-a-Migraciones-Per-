const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const sourceIcon = path.join(__dirname, 'Logo.png');
const outputDir = path.join(__dirname, 'android', 'app', 'src', 'main', 'res');

const densities = [
  { name: 'mdpi', factor: 1, size: 48 },
  { name: 'hdpi', factor: 1.5, size: 72 },
  { name: 'xhdpi', factor: 2, size: 96 },
  { name: 'xxhdpi', factor: 3, size: 144 },
  { name: 'xxxhdpi', factor: 4, size: 192 },
];

const adaptiveIconSize = 108;
const adaptiveIconSafeZone = 72;

async function generateIcons() {
  console.log('Generating launcher icons from Logo.png...');

  for (const density of densities) {
    const mipmapDir = path.join(outputDir, `mipmap-${density.name}`);
    if (!fs.existsSync(mipmapDir)) {
      fs.mkdirSync(mipmapDir, { recursive: true });
    }

    const size = density.size;

    await sharp(sourceIcon)
      .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .png()
      .toFile(path.join(mipmapDir, 'ic_launcher.png'));

    await sharp(sourceIcon)
      .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
      .png()
      .toFile(path.join(mipmapDir, 'ic_launcher_round.png'));

    const foregroundSize = Math.round(adaptiveIconSize * density.factor);
    await sharp(sourceIcon)
      .resize(adaptiveIconSafeZone * density.factor, adaptiveIconSafeZone * density.factor, { fit: 'contain' })
      .extend({
        top: Math.floor((foregroundSize - adaptiveIconSafeZone * density.factor) / 2),
        bottom: Math.ceil((foregroundSize - adaptiveIconSafeZone * density.factor) / 2),
        left: Math.floor((foregroundSize - adaptiveIconSafeZone * density.factor) / 2),
        right: Math.ceil((foregroundSize - adaptiveIconSafeZone * density.factor) / 2),
        background: { r: 255, g: 255, b: 255, alpha: 0 }
      })
      .png()
      .toFile(path.join(mipmapDir, 'ic_launcher_foreground.png'));

    console.log(`Generated icons for ${density.name} (${size}x${size})`);
  }

  console.log('All launcher icons generated successfully!');
}

generateIcons().catch(console.error);