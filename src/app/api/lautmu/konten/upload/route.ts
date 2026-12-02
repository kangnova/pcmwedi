import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { getUser, canManageLautmu } from "@/lib/auth";
import { uploadsDir } from "@/lib/db";
import { optimizeImageUpload } from "@/lib/upload-opt";

const ALLOWED = [".png", ".jpg", ".jpeg", ".webp"];
const MAX_SIZE = 12 * 1024 * 1024; // 12MB (dikompres setelah diterima)

export async function POST(req: Request) {
  const user = await getUser();
  if (!user || !canManageLautmu(user)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json(
      { ok: false, error: "Pilih gambar dulu." },
      { status: 400 },
    );
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { ok: false, error: `Ukuran file "${file.name}" melebihi 5MB.` },
      { status: 400 },
    );
  }
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED.includes(ext)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Format "${file.name}" tidak didukung. Gunakan PNG, JPG, JPEG, atau WEBP.`,
      },
      { status: 400 },
    );
  }

  const dir = path.join(uploadsDir, "lautmu", "konten");
  fs.mkdirSync(dir, { recursive: true });

  const raw = Buffer.from(await file.arrayBuffer());
  const opt = await optimizeImageUpload(raw, { maxEdge: 1920 });
  const name = `${Date.now()}-${randomBytes(4).toString("hex")}${opt ? opt.ext : ext}`;
  fs.writeFileSync(path.join(dir, name), opt ? opt.buffer : raw);

  return NextResponse.json({ ok: true, path: `/api/uploads/lautmu/konten/${name}` });
}
