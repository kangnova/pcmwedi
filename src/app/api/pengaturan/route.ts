import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { getSetting, setSetting } from "@/lib/db";

export async function GET() {
  const user = await getUser();
  if (!user || (user.role !== "admin" && user.role !== "pimpinan")) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, petugas_wa: getSetting("petugas_wa") });
}

export async function POST(req: Request) {
  const user = await getUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const value = (body?.petugas_wa ?? "").trim();
  setSetting("petugas_wa", value);
  return NextResponse.json({ ok: true, petugas_wa: value });
}
