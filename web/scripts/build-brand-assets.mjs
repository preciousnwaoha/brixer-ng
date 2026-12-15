import { readFile, writeFile, copyFile } from "node:fs/promises";
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const assets = new URL("../public/assets/brand/", import.meta.url);
const app = new URL("../src/app/", import.meta.url);
const path = (name) => new URL(name, assets);
const mark = await readFile(path("the-brand-fixer-icon.svg"));

// The SVG masters are the source of truth. No image-generation call is needed to rebuild exports.
await Promise.all(["the-brand-fixer", "the-brand-fixer-inverse", "the-brand-fixer-mono"].map(async (name) => {
  await sharp(await readFile(path(`${name}.svg`))).resize({ width: 2048 }).png().toFile(fileURLToPath(path(`${name}.png`)));
}));

const sizes = [16, 32, 48, 180, 192, 512];
const icons = new Map(await Promise.all(sizes.map(async (size) => {
  let image = sharp(mark).resize(size, size);
  if (size === 180) image = image.flatten({ background: "#1b4332" });
  const png = await image.png().toBuffer();
  await writeFile(path(`icon-${size}.png`), png);
  return [size, png];
})));

// A standard ICO directory containing all three PNG resolutions.
const icoSizes = [16, 32, 48];
const directory = Buffer.alloc(6 + icoSizes.length * 16);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(icoSizes.length, 4);
let offset = directory.length;
icoSizes.forEach((size, index) => {
  const entry = 6 + index * 16;
  const png = icons.get(size);
  directory[entry] = size;
  directory[entry + 1] = size;
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(png.length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += png.length;
});
const ico = Buffer.concat([directory, ...icoSizes.map((size) => icons.get(size))]);

await Promise.all([
  writeFile(path("favicon.ico"), ico),
  writeFile(new URL("favicon.ico", app), ico),
  copyFile(path("the-brand-fixer-icon.svg"), new URL("icon.svg", app)),
  writeFile(new URL("apple-icon.png", app), icons.get(180)),
  writeFile(new URL("icon1.png", app), icons.get(32)),
  writeFile(new URL("icon2.png", app), icons.get(192)),
  writeFile(new URL("icon3.png", app), icons.get(512)),
]);

console.log("Generated transparent wordmarks, SVG/ICO favicons and 16–512px PNG icons.");
