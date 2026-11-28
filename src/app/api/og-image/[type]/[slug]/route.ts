import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { getPostBySlug } from "@/lib/site-data";
import { resolveCoverPath } from "@/lib/cover";

export const dynamic = "force-dynamic";

// Gambar pratinjau saat link dibagikan (WhatsApp / Facebook / X / Telegram).
// Selalu dioptimasi & di-cache: kover foto diubah jadi JPEG kecil (maks 1200x630,
// letterbox hijau), SVG di-rasterisasi ke PNG, tanpa kover -> logo PCM Wedi.
// Ini penting karena WhatsApp/Facebook menolak og:image yang besar (MB) atau
// yang disajikan dengan `Cache-Control: no-store` — lalu jatuh ke favicon/logo.
const GREEN = "#0e7a52";
const W = 1200;
const H = 630;

export async function GET(
  req: Request,
  { params }: { params: Promise<{ type: string; slug: string }> },
) {
  const { type, slug } = await params;
  const post = getPostBySlug(type, slug);
  const gambar = (post?.gambar ?? "").trim();
  const logoPath = path.join(process.cwd(), "public", "logo.png");

  let source: Buffer | null = null;
  let isSvg = false;
  let contentType = "image/jpeg";

  if (gambar) {
    const resolved = resolveCoverPath(gambar);
    if (resolved && fs.existsSync(resolved)) {
      source = fs.readFileSync(resolved);
      if (gambar.toLowerCase().endsWith(".svg")) {
        isSvg = true;
        contentType = "image/png";
      }
    }
  }
  if (!source) {
    source = fs.readFileSync(logoPath);
    contentType = "image/jpeg";
  }

  let out: Buffer;
  if (isSvg) {
    out = await sharp(source, { density: 150 })
      .resize(W, H, { fit: "contain", background: GREEN })
      .png()
      .toBuffer();
  } else {
    out = await sharp(source)
      .resize(W, H, { fit: "contain", background: GREEN })
      .flatten({ background: GREEN })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
  }

  return new NextResponse(out as unknown as BodyInit, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=604800",
    },
  });
}
