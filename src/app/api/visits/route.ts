import { NextResponse } from "next/server";
import { recordVisit, getVisitorTotal } from "@/lib/db";

// Catat kunjungan halaman publik. Tanpa autentikasi — dipanggil dari
// komponen penghitung pengunjung di footer (sekali per sesi per halaman).
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const raw = typeof body?.path === "string" ? body.path : "/";
  const path = raw.replace(/[\r\n\t]/g, "").slice(0, 200) || "/";
  recordVisit(path);
  return NextResponse.json({ ok: true, total: getVisitorTotal() });
}
