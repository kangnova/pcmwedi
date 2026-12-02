import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { getUser } from "@/lib/auth";
import { uploadsDir } from "@/lib/db";
import { optimizeImageUpload } from "@/lib/upload-opt";

const ALLOWED = [".png", ".jpg", ".jpeg", ".webp", ".svg"];
const MAX_SIZE = 15 * 1024 * 1024; // 15MB (dikompres setelah diterima)

function sanitize(name: string): string {
  const base = path.basename(name).replace(/[^a-zA-Z0-9._-]/g, "-");
  return base || "gambar";
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "File tidak ditemukan." },
      { status: 400 },
    );
  }
  if (file.size === 0) {
    return NextResponse.json({ ok: false, error: "File kosong." }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { ok: false, error: "Ukuran file maksimal 10MB." },
      { status: 400 },
    );
  }
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED.includes(ext)) {
    return NextResponse.json(
      { ok: false, error: "Format tidak didukung. Gunakan PNG, JPG, WEBP, atau SVG." },
      { status: 400 },
    );
  }

  const dir = path.join(uploadsDir, "covers");
  fs.mkdirSync(dir, { recursive: true });

  let name = sanitize(file.name);
  if (fs.existsSync(path.join(dir, name))) {
    name = `${Date.now()}-${name}`;
  }

  const raw = Buffer.from(await file.arrayBuffer());
  if (ext === ".svg") {
    fs.writeFileSync(path.join(dir, name), raw);
    return NextResponse.json({ ok: true, path: `/api/uploads/covers/${name}` });
  }
  const opt = await optimizeImageUpload(raw, { maxEdge: 1600 });
  if (opt) {
    name = name.replace(/\.[^.]+$/, opt.ext);
    fs.writeFileSync(path.join(dir, name), opt.buffer);
  } else {
    fs.writeFileSync(path.join(dir, name), raw);
  }

  return NextResponse.json({ ok: true, path: `/api/uploads/covers/${name}` });
}
