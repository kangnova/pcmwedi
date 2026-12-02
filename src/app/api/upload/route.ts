import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { ReadableStream as NodeWebStream } from "node:stream/web";
import { getUser } from "@/lib/auth";
import { uploadsDir, createMedia } from "@/lib/db";
import { optimizeImageUpload, isOptimizableImage } from "@/lib/upload-opt";

// Batas ukuran file (video rekaman bisa besar, jadi dinaikkan)
const MAX_SIZE = 200 * 1024 * 1024; // 200MB

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }

  const form = await req.formData();
  const targetSlug = (form.get("majelis_slug") as string | null)?.trim() || "umum";

  const majelisSlug = user.role === "admin" ? targetSlug : (user.majelis_slug ?? "umum");
  if (!majelisSlug) {
    return NextResponse.json(
      { ok: false, error: "Lembaga tujuan tidak ditentukan." },
      { status: 400 },
    );
  }
  if (user.role !== "admin" && majelisSlug !== user.majelis_slug) {
    return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 403 });
  }

  // Terima satu atau banyak file (field "file" berulang).
  const files = form
    .getAll("file")
    .filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Pilih minimal satu file foto/video." },
      { status: 400 },
    );
  }

  // Validasi seluruh file dulu (gagal bersama bila ada yang tidak valid).
  const tooBig = files.filter((f) => f.size > MAX_SIZE).map((f) => f.name);
  if (tooBig.length > 0) {
    return NextResponse.json(
      { ok: false, error: `Melebihi 200MB: ${tooBig.join(", ")}.` },
      { status: 400 },
    );
  }
  const badType = files
    .filter((f) => !f.type.startsWith("image/") && !f.type.startsWith("video/"))
    .map((f) => f.name);
  if (badType.length > 0) {
    return NextResponse.json(
      { ok: false, error: `Hanya foto/video yang diizinkan: ${badType.join(", ")}.` },
      { status: 400 },
    );
  }

  const event = (form.get("event") as string | null)?.trim() || null;
  const caption = (form.get("caption") as string | null)?.trim() || null;
  const eventSlug = event ? slugify(event) : null;
  const dir = eventSlug
    ? path.join(uploadsDir, majelisSlug, eventSlug)
    : path.join(uploadsDir, majelisSlug);
  fs.mkdirSync(dir, { recursive: true });

  const saved = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const type = file.type.startsWith("video/") ? "video" : "photo";
    const origExt =
      path.extname(file.name).toLowerCase() || (type === "video" ? ".mp4" : ".jpg");
    let name = `${Date.now()}-${i}-${randomBytes(4).toString("hex")}${origExt}`;

    if (type === "photo" && isOptimizableImage(file.type)) {
      // Foto (termasuk hasil kamera): kompres dulu (maks 2400px, JPEG q85)
      // supaya disk tidak menyimpan file 3–4MB per foto.
      const raw = Buffer.from(await file.arrayBuffer());
      const opt = await optimizeImageUpload(raw, { maxEdge: 2400 });
      if (opt) {
        name = `${Date.now()}-${i}-${randomBytes(4).toString("hex")}${opt.ext}`;
        fs.writeFileSync(path.join(dir, name), opt.buffer);
      } else {
        fs.writeFileSync(path.join(dir, name), raw);
      }
    } else {
      // Video: streaming tulis ke disk (tidak memuat seluruh file ke memori)
      await pipeline(
        Readable.fromWeb(file.stream() as unknown as NodeWebStream),
        fs.createWriteStream(path.join(dir, name)),
      );
    }

    const rel = `/uploads/${majelisSlug}${eventSlug ? `/${eventSlug}` : ""}/${name}`;
    // Upload admin langsung lolos; upload unit menunggu verifikasi admin.
    const status = user.role === "admin" ? "approved" : "pending";
    saved.push(createMedia(majelisSlug, type, rel, file.name, caption, event, status));
  }

  return NextResponse.json({ ok: true, uploaded: saved.length, data: saved });
}
