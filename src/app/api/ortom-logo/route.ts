import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const slug = body?.slug as string | undefined;
  const logo = body?.logo as string | undefined;
  if (!slug || !logo) {
    return NextResponse.json(
      { ok: false, error: "Data tidak lengkap." },
      { status: 400 },
    );
  }

  const row = db
    .prepare("SELECT id, meta FROM content WHERE kind = 'ortom' AND slug = ?")
    .get(slug) as { id: number; meta: string } | undefined;
  if (!row) {
    return NextResponse.json(
      { ok: false, error: "Ortom tidak ditemukan." },
      { status: 404 },
    );
  }

  let meta: Record<string, unknown>;
  try {
    meta = JSON.parse(row.meta || "{}");
  } catch {
    meta = {};
  }
  meta.logo = logo;

  db.prepare(
    "UPDATE content SET meta = ?, updated_at = datetime('now') WHERE id = ?",
  ).run(JSON.stringify(meta), row.id);

  return NextResponse.json({ ok: true });
}
