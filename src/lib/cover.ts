// src/lib/cover.ts
// Tentukan cara menampilkan gambar sampul postingan.
// - SVG potret (dokumen/makalah) → "contain" (ikon kecil di banner hijau)
// - Gambar lanskap / foto raster → "cover" (memenuhi area, object-cover)

import fs from "node:fs";
import path from "node:path";

export type CoverMode = "cover" | "contain";

export function resolveCoverPath(gambar: string): string | null {
  if (!gambar) return null;
  if (gambar.startsWith("/api/uploads/")) {
    const rel = gambar.replace(/^\/api\/uploads\//, "");
    return path.join(process.cwd(), "data", "uploads", rel);
  }
  return path.join(process.cwd(), "public", gambar.replace(/^\//, ""));
}

function parseSvgDims(file: string): { w: number; h: number } | null {
  try {
    const head = fs.readFileSync(file, "utf8").slice(0, 4096);
    const vb = /viewBox\s*=\s*["']([\d.\-eE\s]+)["']/i.exec(head);
    if (vb) {
      const parts = vb[1].trim().split(/\s+/).map(Number);
      if (parts.length >= 4 && parts[2] > 0 && parts[3] > 0) {
        return { w: parts[2], h: parts[3] };
      }
    }
    const w = /<svg[^>]*\bwidth\s*=\s*["']([\d.]+)/i.exec(head);
    const h = /<svg[^>]*\bheight\s*=\s*["']([\d.]+)/i.exec(head);
    if (w && h) return { w: parseFloat(w[1]), h: parseFloat(h[1]) };
  } catch {
    /* abaikan */
  }
  return null;
}

export function coverMode(gambar: string): CoverMode {
  if (!gambar) return "contain";
  if (!gambar.toLowerCase().endsWith(".svg")) return "cover"; // foto → full cover
  const file = resolveCoverPath(gambar);
  if (!file || !fs.existsSync(file)) return "cover";
  const dims = parseSvgDims(file);
  if (dims && dims.h > dims.w) return "contain"; // SVG potret → ikon kecil
  return "cover";
}
