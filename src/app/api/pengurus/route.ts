import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import {
  listPengurus,
  getPengurus,
  upsertPengurus,
  deletePengurus,
} from "@/lib/db";
import { normalizeJabatan } from "@/lib/pengurus-template";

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
  const slug = new URL(req.url).searchParams.get("unit") ?? "";
  if (!slug || !canAccess(user, slug)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, data: listPengurus(slug) });
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.unit_slug || !canAccess(user, body.unit_slug)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  if (!body.nama?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Nama wajib diisi." },
      { status: 400 },
    );
  }
  const jabatan = normalizeJabatan(body.jabatan);
  const row = upsertPengurus({
    id: body.id ? Number(body.id) : undefined,
    unit_slug: body.unit_slug,
    nama: body.nama.trim(),
    jabatan,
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

  const row = getPengurus(id);
  if (!row) return NextResponse.json({ ok: true });
  if (!canAccess(user, row.unit_slug)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  deletePengurus(id);
  return NextResponse.json({ ok: true });
}
