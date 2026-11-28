import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { getUser, canPublishUcapan } from "@/lib/auth";
import { uploadsDir } from "@/lib/db";

const ALLOWED = [".png", ".jpg", ".jpeg", ".webp"];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(req: Request) {
  const user = await getUser();
  if (!user || !canPublishUcapan(user)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json(
      { ok: false, error: "Pilih gambar ucapan dulu." },
      { status: 400 },
    );
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json(
      { ok: false, error: "Ukuran file maksimal 5MB." },
      { status: 400 },
    );
  }
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED.includes(ext)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Format tidak didukung. Gunakan PNG, JPG, JPEG, atau WEBP.",
      },
      { status: 400 },
    );
  }

  const dir = path.join(uploadsDir, "ucapan");
  fs.mkdirSync(dir, { recursive: true });
  const name = `${Date.now()}-${randomBytes(4).toString("hex")}${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(path.join(dir, name), buf);

  return NextResponse.json({ ok: true, path: `/api/uploads/ucapan/${name}` });
}
