import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { getContent, upsertContent, parseMeta } from "@/lib/site-data";

function canAccess(
  user: { role: string; majelis_slug: string | null },
  slug: string,
): boolean {
  return user.role === "admin" || user.majelis_slug === slug;
}

function findMajelisRow(slug: string) {
  return getContent("majelis").find((r) => r.slug === slug);
}

function toList(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((s) => String(s).trim()).filter(Boolean);
}

export async function GET(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const slug = new URL(req.url).searchParams.get("slug") ?? "";
  if (!slug || !canAccess(user, slug)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const row = findMajelisRow(slug);
  if (!row) {
    return NextResponse.json({ ok: false, error: "Tidak ditemukan." }, { status: 404 });
  }
  const meta = parseMeta(row.meta);
  return NextResponse.json({
    ok: true,
    data: { tugas: toList(meta.tugas), program: toList(meta.program) },
  });
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const slug = typeof body?.slug === "string" ? body.slug : "";
  if (!slug || !canAccess(user, slug)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const row = findMajelisRow(slug);
  if (!row) {
    return NextResponse.json({ ok: false, error: "Tidak ditemukan." }, { status: 404 });
  }

  // Pertahankan meta lain (mis. singkatan), hanya perbarui tugas & program.
  const meta = parseMeta(row.meta);
  meta.tugas = toList(body?.tugas);
  meta.program = toList(body?.program);

  upsertContent({
    id: row.id,
    kind: "majelis",
    slug,
    title: row.title,
    body: row.body,
    meta,
    sort: row.sort,
  });

  return NextResponse.json({ ok: true });
}
