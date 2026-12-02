import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { getUser, canManageLautmu } from "@/lib/auth";
import { uploadsDir } from "@/lib/db";
import { optimizeImageUpload } from "@/lib/upload-opt";

const ALLOWED = [".png", ".jpg", ".jpeg", ".webp"];
const MAX_SIZE = 15 * 1024 * 1024; // 15MB (dikompres setelah diterima)

export async function POST(req: Request) {
  const user = await getUser();
  if (!user || !canManageLautmu(user)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const form = await req.formData();
  const files = form
    .getAll("file")
    .filter((f): f is File => f instanceof File && f.size > 0);

  if (files.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Pilih foto dokumentasi dulu." },
      { status: 400 },
    );
  }

  const dir = path.join(uploadsDir, "lautmu");
  fs.mkdirSync(dir, { recursive: true });

  const paths: string[] = [];
  for (const file of files) {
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
    const raw = Buffer.from(await file.arrayBuffer());
    const opt = await optimizeImageUpload(raw, { maxEdge: 2400 });
    const finalExt = opt ? opt.ext : ext;
    const name = `${Date.now()}-${randomBytes(4).toString("hex")}${finalExt}`;
    fs.writeFileSync(path.join(dir, name), opt ? opt.buffer : raw);
    paths.push(`/api/uploads/lautmu/${name}`);
  }

  return NextResponse.json({ ok: true, paths });
}
