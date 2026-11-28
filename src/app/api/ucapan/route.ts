import { NextResponse } from "next/server";
import { getUser, canPublishUcapan } from "@/lib/auth";
import { listUcapan, getUcapan, upsertUcapan, deleteUcapan } from "@/lib/db";

async function requireAdmin() {
  const user = await getUser();
  return canPublishUcapan(user) ? user : null;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, data: listUcapan() });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.judul?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Judul ucapan wajib diisi." },
      { status: 400 },
    );
  }
  const row = upsertUcapan({
    id: body.id ? Number(body.id) : undefined,
    jenis: body.jenis === "pengumuman" ? "pengumuman" : "ucapan",
    judul: body.judul.trim(),
    subjudul: (body.subjudul ?? "").trim(),
    tema: (body.tema ?? "").trim(),
    keterangan: (body.keterangan ?? "").trim(),
    pesan: (body.pesan ?? "").trim(),
    gambar: (body.gambar ?? "").trim(),
    urutan: Number(body.urutan ?? 0),
    aktif: body.aktif ? 1 : 0,
  });
  return NextResponse.json({ ok: true, data: row });
}

export async function DELETE(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: true });
  if (!getUcapan(id)) return NextResponse.json({ ok: true });
  deleteUcapan(id);
  return NextResponse.json({ ok: true });
}
