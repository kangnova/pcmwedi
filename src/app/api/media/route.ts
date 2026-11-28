import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { getUser } from "@/lib/auth";
import {
  listMedia,
  getMedia,
  deleteMedia,
  updateMediaCaption,
  uploadsDir,
} from "@/lib/db";

export async function GET(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const majelis = searchParams.get("majelis");

  if (user.role !== "admin") {
    return NextResponse.json({ ok: true, data: listMedia(user.majelis_slug ?? "") });
  }
  return NextResponse.json({ ok: true, data: listMedia(majelis ?? undefined) });
}

export async function PATCH(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  const media = getMedia(id);
  if (!media) {
    return NextResponse.json({ ok: false, error: "Tidak ditemukan." }, { status: 404 });
  }
  if (user.role !== "admin" && media.majelis_slug !== user.majelis_slug) {
    return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 403 });
  }
  const caption =
    typeof body?.caption === "string" && body.caption.trim()
      ? body.caption.trim()
      : null;
  updateMediaCaption(id, caption);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  const media = getMedia(id);
  if (!media) {
    return NextResponse.json({ ok: false, error: "Tidak ditemukan." }, { status: 404 });
  }
  if (user.role !== "admin" && media.majelis_slug !== user.majelis_slug) {
    return NextResponse.json({ ok: false, error: "Tidak diizinkan." }, { status: 403 });
  }

  const rel = media.filename.replace(/^\/uploads\//, "");
  const full = path.join(uploadsDir, rel);
  if (fs.existsSync(full)) fs.unlinkSync(full);
  deleteMedia(id);
  return NextResponse.json({ ok: true });
}
