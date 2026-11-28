import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { setVisitorTampilPublic, getVisitorConfig } from "@/lib/db";

// Toggle "tampilkan penghitung di publik" (admin only).
export async function POST(req: Request) {
  const user = await getUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  setVisitorTampilPublic(body?.tampilkan_public ? true : false);
  return NextResponse.json({ ok: true, data: getVisitorConfig() });
}
