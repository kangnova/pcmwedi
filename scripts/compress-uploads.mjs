// Kompres file gambar di data/uploads agar hemat disk.
// - JPEG/WEBP: sisi terpanjang maks 2400px, kualitas 85 (mozjpeg utk JPEG)
// - PNG: resize + kompresi maksimal (alpha dipertahankan)
// - File ditimpa di tempat (nama sama, jadi semua referensi DB tetap valid),
//   ditulis ke file sementara lalu di-rename (atomik, aman saat pm2 jalan).
// Pakai: node scripts/compress-uploads.mjs [--dry]
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

sharp.cache(false);
sharp.concurrency(1);

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dir = path.join(root, "data", "uploads");
const DRY = process.argv.includes("--dry");
const MAX_EDGE = 2400;
const MIN_BYTES = 800 * 1024; // file kecil tidak disentuh
const IMG = /\.(jpe?g|png|webp)$/i;

function walk(d) {
  return fs
    .readdirSync(d, { withFileTypes: true })
    .flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
}

const files = walk(dir).filter((f) => IMG.test(f));
let before = 0;
let after = 0;
let touched = 0;
let skipped = 0;
const rows = [];

for (const f of files) {
  const st = fs.statSync(f);
  before += st.size;
  if (st.size < MIN_BYTES) {
    skipped += 1;
    after += st.size;
    continue;
  }
  const meta = await sharp(f).metadata();
  const longEdge = Math.max(meta.width ?? 0, meta.height ?? 0);
  const ext = path.extname(f).toLowerCase();
  let pipe = sharp(f).rotate().resize({
    width: MAX_EDGE,
    height: MAX_EDGE,
    fit: "inside",
    withoutEnlargement: true,
  });
  if (ext === ".png") pipe = pipe.png({ compressionLevel: 9, palette: meta.hasAlpha ? false : true });
  else if (ext === ".webp") pipe = pipe.webp({ quality: 85 });
  else pipe = pipe.jpeg({ quality: 85, mozjpeg: true });

  const buf = await pipe.toBuffer();
  // hanya tulis kalau benar-benar lebih kecil
  if (buf.length >= st.size * 0.92) {
    skipped += 1;
    after += st.size;
    rows.push([path.relative(dir, f), st.size, st.size, "dilewati"]);
    continue;
  }
  if (!DRY) {
    const tmp = `${f}.tmp-${process.pid}`;
    fs.writeFileSync(tmp, buf);
    fs.renameSync(tmp, f);
  }
  touched += 1;
  after += buf.length;
  rows.push([path.relative(dir, f), st.size, buf.length, `${meta.width}x${meta.height} → ${Math.max(1, Math.min(longEdge, MAX_EDGE))}px`]);
}

const mb = (n) => (n / 1048576).toFixed(1) + "MB";
for (const [name, b, a, note] of rows) {
  console.log(`${name} | ${mb(b)} → ${mb(a)} | ${note}`);
}
console.log(
  `\n${DRY ? "[DRY RUN] " : ""}${files.length} gambar, ${touched} dikompres, ${skipped} dilewati.`,
);
console.log(`Total: ${mb(before)} → ${mb(after)} (hemat ${mb(before - after)}, ${Math.round((1 - after / before) * 100)}%)`);
