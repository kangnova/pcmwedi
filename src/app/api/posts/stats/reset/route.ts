import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { resetPostStats } from "@/lib/site-data";

// Reset statistik (pengunjung / share / salin tautan) — khusus admin.
// Body: { id } untuk satu postingan, atau {} untuk reset semua.
export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  if (user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Hanya admin PCM Wedi." }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const id = body?.id ? Number(body.id) : undefined;
  resetPostStats(id);
  return NextResponse.json({ ok: true, id: id ?? null });
}
