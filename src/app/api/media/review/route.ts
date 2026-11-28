import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import {
  updateMediaStatusByEvent,
  deleteMediaByEvent,
  type MediaStatus,
} from "@/lib/db";

// Verifikasi dokumentasi per kegiatan (unit + event) — khusus admin PCM Wedi.
// action: "approve" -> lolos & tampil publik, "reject" -> ditolak (tetap tersimpan),
//         "delete" -> hapus permanen (record + file).
export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  if (user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Hanya admin PCM Wedi." }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const unitSlug = typeof body?.unit_slug === "string" ? body.unit_slug : "";
  const event =
    typeof body?.event === "string" && body.event.trim()
      ? body.event.trim()
      : null;
  const action = typeof body?.action === "string" ? body.action : "";

  if (!unitSlug) {
    return NextResponse.json({ ok: false, error: "Unit tidak valid." }, { status: 400 });
  }

  if (action === "approve" || action === "reject") {
    const status: MediaStatus = action === "approve" ? "approved" : "rejected";
    updateMediaStatusByEvent(unitSlug, event, status);
  } else if (action === "delete") {
    deleteMediaByEvent(unitSlug, event);
  } else {
    return NextResponse.json({ ok: false, error: "Aksi tidak dikenal." }, { status: 400 });
  }

  return NextResponse.json({ ok: true, action, unitSlug, event });
}
