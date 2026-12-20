import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const paper = "#f8f5ee";
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const seal = await sharp(fileURLToPath(new URL("app/LIEN_seal.png", root))).trim().png().toBuffer();

async function renderIcon(size, scale, opaque = true) {
  const insetSize = Math.round(size * scale);
  const mark = await sharp(seal).resize(insetSize, insetSize, { fit: "contain", background: transparent }).png().toBuffer();
  const icon = await sharp({ create: { width: size, height: size, channels: 4, background: opaque ? paper : transparent } })
    .composite([{ input: mark, gravity: "centre" }]).png().toBuffer();
  return opaque ? sharp(icon).removeAlpha().png().toBuffer() : icon;
}

// ICO stores PNG frames in a directory so browsers can choose the right size.
async function renderFavicon() {
  const sizes = [16, 32, 48, 64, 128, 256];
  const frames = await Promise.all(sizes.map((size) => renderIcon(size, .94, false)));
  const directory = Buffer.alloc(6 + sizes.length * 16);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(sizes.length, 4);
  let offset = directory.length;
  for (const [index, size] of sizes.entries()) {
    const entry = 6 + index * 16;
    directory[entry] = size === 256 ? 0 : size;
    directory[entry + 1] = size === 256 ? 0 : size;
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(frames[index].length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    offset += frames[index].length;
  }
  return Buffer.concat([directory, ...frames]);
}

const appleIcon = await renderIcon(180, .84);
const assets = [
  ["app/favicon.ico", await renderFavicon()],
  ["app/icon.png", await renderIcon(512, .94, false)],
  ["app/apple-icon.png", appleIcon],
  ["public/icon-180.png", appleIcon],
  ["public/icon-192.png", await renderIcon(192, .84)],
  ["public/icon-512.png", await renderIcon(512, .84)],
  // A square at 55% fits inside the manifest's circular 40%-radius safe zone.
  // https://www.w3.org/TR/appmanifest/#icon-masks
  ["public/icon-512-maskable.png", await renderIcon(512, .55)],
];
for (const [name, bytes] of assets) await fs.writeFile(new URL(name, root), bytes);
console.log(`Generated ${assets.length} icon assets from app/LIEN_seal.png.`);
