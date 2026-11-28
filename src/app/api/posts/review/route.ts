import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { updatePostStatus, deletePost } from "@/lib/site-data";

// Verifikasi postingan kiriman unit (berita/artikel/khutbah) — khusus admin.
// action: "approve" -> tampil publik, "reject" -> ditolak (tetap tersimpan),
//         "delete" -> hapus permanen.
export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }
  if (user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Hanya admin PCM Wedi." }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  const action = typeof body?.action === "string" ? body.action : "";

  if (!id) {
    return NextResponse.json({ ok: false, error: "ID tidak valid." }, { status: 400 });
  }

  if (action === "approve") {
    updatePostStatus(id, "approved");
  } else if (action === "reject") {
    updatePostStatus(id, "rejected");
  } else if (action === "delete") {
    deletePost(id);
  } else {
    return NextResponse.json({ ok: false, error: "Aksi tidak dikenal." }, { status: 400 });
  }

  return NextResponse.json({ ok: true, id, action });
}
