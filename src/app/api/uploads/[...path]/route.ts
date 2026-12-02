import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import sharp from "sharp";
import { uploadsDir } from "@/lib/db";

const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".m4v": "video/mp4",
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx":
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx":
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".odt": "application/vnd.oasis.opendocument.text",
  ".ods": "application/vnd.oasis.opendocument.spreadsheet",
};

function mimeOf(file: string): string {
  return MIME[path.extname(file).toLowerCase()] ?? "application/octet-stream";
}

// Cache hasil optimasi di luar folder uploads (agar tidak ikut tersaji).
const OPT_DIR = path.join(uploadsDir, "..", ".opt");
const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const MAX_W = 1600;

// Lebar turunan yang diizinkan untuk `?w=` (thumbnail kartu, strip, lightbox).
// Menghemat bandwidth: thumbnail 160px tidak perlu mengunduh file 1600px.
const ALLOWED_W = new Set([160, 320, 480, 640, 960, 1280, 1600]);

function optPathFor(rel: string, width: number): string {
  const key = rel.replace(/[\\/]+/g, "__");
  return path.join(OPT_DIR, key + (width === MAX_W ? "" : `-w${width}`) + ".webp");
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await params;

  // cegah path traversal
  if (
    !segments ||
    segments.length === 0 ||
    segments.some((s) => s === "" || s === ".." || s.includes(".."))
  ) {
    return new NextResponse("Not found", { status: 404 });
  }

  const rel = path.join(...segments);
  const wParam = Number(new URL(req.url).searchParams.get("w"));
  const width = ALLOWED_W.has(wParam) ? wParam : MAX_W;
  const full = path.resolve(uploadsDir, rel);
  if (!full.startsWith(uploadsDir + path.sep) || !fs.existsSync(full)) {
    return new NextResponse("Not found", { status: 404 });
  }

  const stat = fs.statSync(full);
  const mime = mimeOf(full);
  const ext = path.extname(full).toLowerCase();

  // ── Optimasi gambar (jpg/png/webp) → WebP max 1600px + cache disk ──
  // Foto kamera/upload bisa 2–3MB+; ini memangkasnya ke puluhan-ratusan KB
  // dan hasilnya di-cache permanen (immutable) karena nama file unik.
  if (IMAGE_EXT.has(ext)) {
    const opt = optPathFor(rel, width);
    if (fs.existsSync(opt)) {
      const buf = fs.readFileSync(opt);
      return new NextResponse(new Uint8Array(buf), {
        status: 200,
        headers: {
          "Content-Type": "image/webp",
          "Content-Length": String(buf.length),
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }
    try {
      const buf = await sharp(full)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: width <= 480 ? 78 : 82 })
        .toBuffer();
      fs.mkdirSync(path.dirname(opt), { recursive: true });
      fs.writeFileSync(opt, buf);
      return new NextResponse(new Uint8Array(buf), {
        status: 200,
        headers: {
          "Content-Type": "image/webp",
          "Content-Length": String(buf.length),
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    } catch (e) {
      console.error("[uploads] optimize failed, fallback:", rel, e);
    }
  }

  // ── Fallback: stream file asli (video, svg, dokumen, gambar gagal-optimasi) ──
  const range = req.headers.get("range");

  const headers: Record<string, string> = {
    "Content-Type": mime,
    "Accept-Ranges": "bytes",
    // Publik & boleh di-cache (sebelumnya no-store = selalu download ulang).
    "Cache-Control": "public, max-age=86400",
  };

  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    const start = m && m[1] ? parseInt(m[1], 10) : 0;
    const end = m && m[2] ? parseInt(m[2], 10) : stat.size - 1;
    const chunkSize = end - start + 1;
    const stream = fs.createReadStream(full, { start, end });
    return new NextResponse(Readable.toWeb(stream) as ReadableStream, {
      status: 206,
      headers: {
        ...headers,
        "Content-Range": `bytes ${start}-${end}/${stat.size}`,
        "Content-Length": String(chunkSize),
      },
    });
  }

  const stream = fs.createReadStream(full);
  return new NextResponse(Readable.toWeb(stream) as ReadableStream, {
    status: 200,
    headers: {
      ...headers,
      "Content-Length": String(stat.size),
    },
  });
}
