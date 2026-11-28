import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { resetVisits, getVisitorTotal } from "@/lib/db";

// Hapus seluruh data kunjungan (admin only).
export async function POST() {
  const user = await getUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  resetVisits();
  return NextResponse.json({ ok: true, total: getVisitorTotal() });
}
