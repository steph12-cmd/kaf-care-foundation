// Makes every photo smaller than 100 KB so the site loads fast.
//
// It runs by itself every time you run "npm run dev" or "npm run build".
// You can also run it yourself:  npm run compress
//
// What it does for each photo in the folders below:
// 1. If the photo is already under 100 KB, it leaves it alone.
// 2. If not, it saves a copy of the original in the "image-backups" folder.
// 3. Then it shrinks the photo (lower quality, then smaller size) until it is under 100 KB.

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const MAX_KB = 100;
const MAX_BYTES = MAX_KB * 1024;

// Each folder, and the widest the photos in it need to be (in pixels)
const folders = {
  "public/hero": 1600,
  "public/team": 800,
  "public/gallery": 1200,
  "public/news": 1200,
};

const BACKUP_FOLDER = "image-backups";
const fileTypes = [".jpg", ".jpeg", ".png", ".webp"];

// Saves a picture in its own file type, at the given quality
function encode(image, extension, quality) {
  if (extension === ".png") {
    return image.png({ palette: true, quality, compressionLevel: 9 });
  }
  if (extension === ".webp") {
    return image.webp({ quality });
  }
  return image.jpeg({ quality, mozjpeg: true }); // .jpg and .jpeg
}

async function compressPhoto(file, maxWidth) {
  const original = fs.readFileSync(file);
  const extension = path.extname(file).toLowerCase();

  // Already small enough: nothing to do
  if (original.length <= MAX_BYTES) return;

  const info = await sharp(original).metadata();
  let width = Math.min(info.width, maxWidth);
  let quality = 80;
  let result;

  // Keep trying until the photo is small enough
  while (true) {
    result = await encode(
      sharp(original).rotate().resize({ width, withoutEnlargement: true }), // rotate() fixes phone photos that are sideways
      extension,
      quality
    ).toBuffer();

    if (result.length <= MAX_BYTES) break; // done!

    if (quality > 50) {
      quality -= 10; // first try lower quality
    } else {
      width = Math.round(width * 0.85); // then make the picture a bit smaller
      quality = 70;
    }

    if (width < 300) break; // give up, the photo is just too detailed
  }

  // Keep a copy of the original before we replace it
  const backupFile = path.join(BACKUP_FOLDER, file);
  fs.mkdirSync(path.dirname(backupFile), { recursive: true });
  if (!fs.existsSync(backupFile)) fs.writeFileSync(backupFile, original);

  fs.writeFileSync(file, result);

  const before = Math.round(original.length / 1024);
  const after = Math.round(result.length / 1024);
  const warning = result.length > MAX_BYTES ? "  (still over 100 KB, try a simpler photo)" : "";
  console.log(`${file}: ${before} KB -> ${after} KB${warning}`);
}

async function main() {
  for (const [folder, maxWidth] of Object.entries(folders)) {
    if (!fs.existsSync(folder)) continue; // folder not created yet

    for (const name of fs.readdirSync(folder)) {
      const extension = path.extname(name).toLowerCase();
      if (!fileTypes.includes(extension)) continue; // skip anything that is not a photo

      await compressPhoto(path.join(folder, name), maxWidth);
    }
  }
}

main().catch((error) => {
  // Never stop the site from starting because of a compression problem
  console.warn("Image compression skipped:", error.message);
});