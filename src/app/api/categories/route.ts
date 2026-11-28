import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { getCategories, addCategory, deleteCategory } from "@/lib/site-data";

async function requireAdmin() {
  const user = await getUser();
  return user && user.role === "admin" ? user : null;
}

const TYPES = ["berita", "artikel", "khutbah", "kultum"];

export async function GET(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const type = new URL(req.url).searchParams.get("type") ?? "";
  if (!TYPES.includes(type)) {
    return NextResponse.json({ ok: false, error: "Jenis tidak valid." }, { status: 400 });
  }
  return NextResponse.json({ ok: true, data: getCategories(type) });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const type = body?.type;
  const name = ((body?.name ?? "") as string).trim();
  if (!TYPES.includes(type)) {
    return NextResponse.json({ ok: false, error: "Jenis tidak valid." }, { status: 400 });
  }
  if (!name) {
    return NextResponse.json({ ok: false, error: "Nama kategori wajib diisi." }, { status: 400 });
  }
  const row = addCategory(type, name);
  return NextResponse.json({ ok: true, data: row });
}

export async function DELETE(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (id) deleteCategory(id);
  return NextResponse.json({ ok: true });
}
