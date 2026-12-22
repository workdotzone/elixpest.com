// Records the width and height of every image in public/ so pages reserve the
// right space while images load. Run after adding images.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.join(import.meta.dirname, "..", "public");
const files = fs
  .readdirSync(root, { recursive: true })
  .map((f) => String(f).replaceAll("\\", "/"))
  .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
  .sort();
const entries = await Promise.all(
  files.map(async (f) => {
    const { width, height } = await sharp(path.join(root, f)).metadata();
    return [`/${f}`, [width, height]];
  }),
);
fs.writeFileSync(
  path.join(import.meta.dirname, "..", "lib", "image-sizes.json"),
  `{\n${entries.map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n")}\n}\n`,
);
console.log(`Recorded ${entries.length} images`);
