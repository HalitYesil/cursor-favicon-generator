#!/usr/bin/env node
/**
 * Generate favicon set from a source image.
 * Usage: node generate-favicons.js <source-image> [output-dir]
 * Default output-dir: ./public
 */

const fs = require('fs');
const path = require('path');

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.error('Usage: node generate-favicons.js <source-image> [output-dir]');
    process.exit(1);
  }

  const sourcePath = path.resolve(process.cwd(), args[0]);
  const outputDir = path.resolve(process.cwd(), args[1] || 'public');

  if (!fs.existsSync(sourcePath)) {
    console.error('Source image not found:', sourcePath);
    process.exit(1);
  }

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const sharp = require('sharp');
  const toIco = require('to-ico');

  const sizes = [
    { w: 16, h: 16, name: 'favicon-16x16.png' },
    { w: 32, h: 32, name: 'favicon-32x32.png' },
    { w: 48, h: 48, name: 'favicon-48x48.png' },
    { w: 180, h: 180, name: 'apple-touch-icon.png' },
    { w: 192, h: 192, name: 'icon-192x192.png' },
    { w: 512, h: 512, name: 'icon-512x512.png' },
  ];

  const pipeline = sharp(sourcePath);

  for (const { w, h, name } of sizes) {
    const outPath = path.join(outputDir, name);
    await pipeline
      .clone()
      .resize(w, h)
      .png()
      .toFile(outPath);
    console.log('Written:', outPath);
  }

  const icoSizes = [16, 32, 48];
  const pngBuffers = [];
  for (const size of icoSizes) {
    const buf = await sharp(sourcePath).resize(size, size).png().toBuffer();
    pngBuffers.push(buf);
  }
  const icoBuffer = await toIco(pngBuffers);
  const icoPath = path.join(outputDir, 'favicon.ico');
  fs.writeFileSync(icoPath, icoBuffer);
  console.log('Written:', icoPath);

  console.log('Done. Favicon set written to', outputDir);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
