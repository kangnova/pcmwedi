import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import {
  listPrograms,
  getProgram,
  upsertProgram,
  deleteProgram,
} from "@/lib/db";

function canAccess(
  user: { role: string; majelis_slug: string | null },
  slug: string,
): boolean {
  return user.role === "admin" || user.majelis_slug === slug;
}

export async function GET(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const slug = new URL(req.url).searchParams.get("majelis") ?? "";
  if (!slug || !canAccess(user, slug)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, data: listPrograms(slug) });
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.majelis_slug || !canAccess(user, body.majelis_slug)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  if (!body.judul?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Judul program wajib diisi." },
      { status: 400 },
    );
  }
  const terealisasi = body.terealisasi ? 1 : 0;
  const row = upsertProgram({
    id: body.id ? Number(body.id) : undefined,
    majelis_slug: body.majelis_slug,
    judul: body.judul.trim(),
    deskripsi: body.deskripsi ?? "",
    status: terealisasi ? "selesai" : "berjalan",
    tahun: body.tahun ?? "",
    terealisasi,
    tanggal_pelaksanaan: body.tanggal_pelaksanaan ?? "",
    sort: Number(body.sort ?? 0),
  });
  return NextResponse.json({ ok: true, data: row });
}

export async function DELETE(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: true });

  const row = getProgram(id);
  if (!row) return NextResponse.json({ ok: true });
  if (!canAccess(user, row.majelis_slug)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  deleteProgram(id);
  return NextResponse.json({ ok: true });
}
