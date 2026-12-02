// src/lib/img.ts
// Helper URL gambar: minta varian lebar tertentu dari route /api/uploads.
// Route uploads meng-cache tiap varian (…-w480.webp), jadi thumbnail 160px
// tidak perlu mengunduh file 1600px (foto kamera 3–4MB).
// Path non-upload (mis. /covers/*.svg, /lautmu/*.jpg) dibiarkan apa adanya.

const SIZABLE = /\.(jpe?g|png|webp)$/i;

export function uploadVariant(src: string | null | undefined, w: number): string {
  const s = (src ?? "").trim();
  if (!s || !s.startsWith("/api/uploads/")) return s;
  const [base] = s.split("?");
  if (!SIZABLE.test(base)) return s;
  return `${s}${s.includes("?") ? "&" : "?"}w=${w}`;
}
