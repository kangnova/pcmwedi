// src/lib/upload-opt.ts (server-only)
// Kompres gambar SAAT UPLOAD agar disk tidak menyimpan foto kamera 3–4MB.
// Semua file tetap disajikan lewat /api/uploads yang punya varian ?w=,
// jadi kompresi ini hanya soal hemat disk + mempercepat konversi varian.
import sharp from "sharp";

export type OptimizedImage = {
  buffer: Buffer;
  ext: ".jpg" | ".png";
  mime: "image/jpeg" | "image/png";
  width: number;
  height: number;
};

sharp.cache(false);
sharp.concurrency(1);

const IMAGE_MIME = /^image\/(jpeg|jpg|png|webp)$/i;

export function isOptimizableImage(type: string): boolean {
  return IMAGE_MIME.test(type);
}

/**
 * Kompres buffer gambar. `maxEdge` = sisi terpanjang maksimum.
 * PNG transparan tetap PNG; selain itu jadi JPEG q85 (mozjpeg).
 * Mengembalikan null bila bukan gambar / gagal (route menyimpan file asli).
 */
export async function optimizeImageUpload(
  input: Buffer,
  opts: { maxEdge?: number; quality?: number } = {},
): Promise<OptimizedImage | null> {
  const maxEdge = opts.maxEdge ?? 2400;
  const quality = opts.quality ?? 85;
  try {
    const meta = await sharp(input).metadata();
    if (!meta.format || !["jpeg", "jpg", "png", "webp"].includes(meta.format)) return null;

    const keepAlpha = Boolean(meta.hasAlpha);
    let pipe = sharp(input).rotate().resize({
      width: maxEdge,
      height: maxEdge,
      fit: "inside",
      withoutEnlargement: true,
    });
    pipe = keepAlpha
      ? pipe.png({ compressionLevel: 9, palette: false })
      : pipe.jpeg({ quality, mozjpeg: true });

    const out = await pipe.toBuffer();
    const finalMeta = await sharp(out).metadata();
    // Kalau hasil kompresi tidak lebih kecil (mis. gambar kecil/sudah optimal),
    // simpan aslinya supaya tidak menurunkan kualitas tanpa manfaat.
    if (out.length >= input.length) return null;

    return {
      buffer: out,
      ext: keepAlpha ? ".png" : ".jpg",
      mime: keepAlpha ? "image/png" : "image/jpeg",
      width: finalMeta.width ?? 0,
      height: finalMeta.height ?? 0,
    };
  } catch {
    return null;
  }
}
