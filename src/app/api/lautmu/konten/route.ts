import { NextResponse } from "next/server";
import { getUser, canManageLautmu } from "@/lib/auth";
import {
  getLautmuKonten,
  upsertLautmuKonten,
  deleteLautmuKonten,
} from "@/lib/db";
import { LAUTMU_SECTIONS, type LautmuSectionKey } from "@/lib/lautmu-konten";

const VALID_SECTIONS = new Set(LAUTMU_SECTIONS.map((s) => s.key));

async function requireAdmin() {
  const user = await getUser();
  return canManageLautmu(user) ? user : null;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, data: getLautmuKonten() });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const section = body?.section as string;
  if (!section || !VALID_SECTIONS.has(section as LautmuSectionKey)) {
    return NextResponse.json(
      { ok: false, error: "Bagian konten tidak valid." },
      { status: 400 },
    );
  }
  if (body?.data === undefined || body?.data === null) {
    return NextResponse.json(
      { ok: false, error: "Data konten kosong." },
      { status: 400 },
    );
  }
  upsertLautmuKonten(section, body.data);
  return NextResponse.json({ ok: true, data: getLautmuKonten() });
}

export async function DELETE(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const section = new URL(req.url).searchParams.get("section") as string;
  if (!section || !VALID_SECTIONS.has(section as LautmuSectionKey)) {
    return NextResponse.json(
      { ok: false, error: "Bagian konten tidak valid." },
      { status: 400 },
    );
  }
  deleteLautmuKonten(section);
  return NextResponse.json({ ok: true, data: getLautmuKonten() });
}
