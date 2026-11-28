import { NextResponse } from "next/server";
import { incrementPostStat } from "@/lib/site-data";

// Catat statistik postingan publik: pengunjung (view), share, dan salin tautan.
// Tanpa autentikasi — dipanggil dari halaman publik.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  const action = typeof body?.action === "string" ? body.action : "";

  if (!id || !["view", "share", "copy", "like"].includes(action)) {
    return NextResponse.json({ ok: false, error: "Permintaan tidak valid." }, { status: 400 });
  }

  incrementPostStat(id, action as "view" | "share" | "copy" | "like");
  return NextResponse.json({ ok: true });
}
