import { NextResponse } from "next/server";
import { getUser, canManageLautmu } from "@/lib/auth";
import {
  listDokumentasi,
  getDokumentasi,
  upsertDokumentasi,
  deleteDokumentasi,
} from "@/lib/db";

async function requireAdmin() {
  const user = await getUser();
  return canManageLautmu(user) ? user : null;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, data: listDokumentasi() });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.judul?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Judul / keterangan aksi wajib diisi." },
      { status: 400 },
    );
  }
  const gambarIn = body.gambar;
  const gambar: string[] = Array.isArray(gambarIn)
    ? gambarIn
        .filter(
          (g: unknown): g is string => typeof g === "string" && g.trim() !== "",
        )
        .map((g: string) => g.trim())
    : typeof gambarIn === "string" && gambarIn.trim()
      ? [gambarIn.trim()]
      : [];
  const row = upsertDokumentasi({
    id: body.id ? Number(body.id) : undefined,
    judul: body.judul.trim(),
    keterangan: (body.keterangan ?? "").trim(),
    tanggal: (body.tanggal ?? "").trim(),
    gambar,
    urutan: Number(body.urutan ?? 0),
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
  if (!getDokumentasi(id)) return NextResponse.json({ ok: true });
  deleteDokumentasi(id);
  return NextResponse.json({ ok: true });
}
