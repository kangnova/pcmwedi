import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { listInfaq, getInfaq, upsertInfaq, deleteInfaq } from "@/lib/db";

async function requireAdmin() {
  const user = await getUser();
  return user && user.role === "admin" ? user : null;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, data: listInfaq() });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  if (!body?.nama?.trim()) {
    return NextResponse.json(
      { ok: false, error: "Nama lembaga/penerima wajib diisi." },
      { status: 400 },
    );
  }
  const row = upsertInfaq({
    id: body.id ? Number(body.id) : undefined,
    jenis: (body.jenis ?? "").trim() || "Infaq",
    nama: body.nama.trim(),
    metode: body.metode === "qris" ? "qris" : "transfer",
    bank: (body.bank ?? "").trim(),
    no_rekening: (body.no_rekening ?? "").trim(),
    atas_nama: (body.atas_nama ?? "").trim(),
    no_wa: (body.no_wa ?? "").trim(),
    qris: (body.qris ?? "").trim(),
    catatan: (body.catatan ?? "").trim(),
    urutan: Number(body.urutan ?? 0),
    aktif: body.aktif ? 1 : 0,
  });
  return NextResponse.json({ ok: true, data: row });
}

export async function DELETE(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: true });
  if (!getInfaq(id)) return NextResponse.json({ ok: true });
  deleteInfaq(id);
  return NextResponse.json({ ok: true });
}
