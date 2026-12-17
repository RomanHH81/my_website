// Builds icon.png (browser tab, fallback) and apple-icon.png (iOS home screen) from the primaflow P mark.
// Next.js App Router picks them up from src/app/. icon.svg next to them is the adaptive favicon
// for browsers that support SVG icons; the PNGs sit on a paper tile so they read in light and dark tabs.
//
// Run: node scripts/build-favicon.mjs

import sharp from "sharp";
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const appDir = join(dirname(fileURLToPath(import.meta.url)), "../src/app");

const INK = "#262c47";
const PAPER = "#f7f4e6";
const MARK = "M4 44V4h23l13 13v11L28 40H16v4H4Zm12-28v12h7l5-5v-2l-5-5h-7Z";

// Tab icon is the bare P (the signal triangle is a sliver at 16px). P spans x 4..40, y 4..44.
function tile(size, radius, pad) {
  const s = (size - 2 * pad) / 40;
  const tx = size / 2 - 22 * s;
  const ty = size / 2 - 24 * s;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
      `<rect width="${size}" height="${size}" rx="${radius}" fill="${PAPER}"/>` +
      `<g transform="translate(${tx} ${ty}) scale(${s})">` +
      `<path fill="${INK}" fill-rule="evenodd" d="${MARK}"/></g></svg>`
  );
}

const png = (size, radius, pad) =>
  sharp(tile(size, radius, pad), { density: 72 * 4 }).resize(size, size).png().toBuffer();

writeFileSync(join(appDir, "icon.png"), await png(64, 14, 6));
writeFileSync(join(appDir, "apple-icon.png"), await png(180, 0, 34));

console.log("Wrote:");
console.log("  src/app/icon.png        (64x64, browser tab fallback)");
console.log("  src/app/apple-icon.png  (180x180, iOS home screen)");
