// src/lib/cover-svg.ts
// Buat banner sampul hijau (SVG) dengan gaya sama seperti cover bawaan:
// gradasi hijau + pola bintang emas + judul artikel + "PCM WEDI".

import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { uploadsDir } from "@/lib/db";

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapTitle(title: string, max: number): string[] {
  const words = title.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const candidate = (cur ? cur + " " : "") + w;
    if (candidate.length <= max) {
      cur = candidate;
    } else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [""];
}

export function buildCoverSvg(title: string): string {
  const t = (title || "PCM Wedi").trim();
  let lines = wrapTitle(t, 26);
  if (lines.length > 2) {
    const half = Math.ceil(lines.length / 2);
    lines = [lines.slice(0, half).join(" "), lines.slice(half).join(" ")];
  }
  const fontSize = lines.length === 1 ? 40 : 30;
  const lineHeight = fontSize * 1.4;
  const startY = 255 - ((lines.length - 1) * lineHeight) / 2;
  const titleText = lines
    .map(
      (ln, i) =>
        `<text x="400" y="${Math.round(startY + i * lineHeight)}" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="800" font-size="${fontSize}" fill="#ffffff">${escapeXml(ln)}</text>`,
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0e7a52"/><stop offset="1" stop-color="#084a34"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#g)"/>
  <g fill="none" stroke="#c9a13a" stroke-opacity="0.14" stroke-width="2"><rect x="250" y="70" width="300" height="300"/><rect x="250" y="70" width="300" height="300" transform="rotate(45 400 220)"/></g>
  <g fill="none" stroke="#c9a13a" stroke-opacity="0.22" stroke-width="2"><rect x="318" y="138" width="164" height="164"/><rect x="318" y="138" width="164" height="164" transform="rotate(45 400 220)"/></g>
  ${titleText}
  <text x="400" y="440" text-anchor="middle" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-weight="600" font-size="20" fill="#c9a13a" letter-spacing="6">PCM WEDI</text>
</svg>`;
}

export function writeAutoCover(title: string): string {
  const svg = buildCoverSvg(title);
  const dir = path.join(uploadsDir, "covers");
  fs.mkdirSync(dir, { recursive: true });
  const name = `auto-${Date.now()}-${randomBytes(4).toString("hex")}.svg`;
  fs.writeFileSync(path.join(dir, name), svg);
  return `/api/uploads/covers/${name}`;
}
