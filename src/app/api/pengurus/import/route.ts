import { NextResponse } from "next/server";
import ExcelJS from "exceljs";
import { getUser } from "@/lib/auth";
import { deletePengurusByUnit, upsertPengurus } from "@/lib/db";
import { normalizeJabatan } from "@/lib/pengurus-template";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }

  const form = await req.formData().catch(() => null);
  const unit = form?.get("unit")?.toString() ?? "";
  if (!unit || (user.role !== "admin" && user.majelis_slug !== unit)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const fileRaw = form?.get("file");
  if (!fileRaw || typeof fileRaw === "string") {
    return NextResponse.json(
      { ok: false, error: "File tidak ditemukan." },
      { status: 400 },
    );
  }
  if (!/\.xlsx$/i.test(fileRaw.name)) {
    return NextResponse.json(
      { ok: false, error: "File harus berformat .xlsx." },
      { status: 400 },
    );
  }

  let wb: ExcelJS.Workbook;
  try {
    const arrayBuf = await fileRaw.arrayBuffer();
    wb = new ExcelJS.Workbook();
    await wb.xlsx.load(arrayBuf);
  } catch {
    return NextResponse.json(
      { ok: false, error: "File Excel tidak valid." },
      { status: 400 },
    );
  }

  const ws = wb.worksheets[0];
  if (!ws) {
    return NextResponse.json(
      { ok: false, error: "File tidak memiliki sheet." },
      { status: 400 },
    );
  }

  // Cari baris header (kolom B berisi "Jabatan").
  let headerRow = 0;
  ws.eachRow((row, rowNumber) => {
    if (headerRow) return;
    const b = String(row.getCell(2).value ?? "").trim().toLowerCase();
    if (b === "jabatan") headerRow = rowNumber;
  });
  if (!headerRow) {
    return NextResponse.json(
      {
        ok: false,
        error: "Struktur template tidak dikenali (kolom 'Jabatan' tidak ditemukan).",
      },
      { status: 400 },
    );
  }

  const items: { nama: string; jabatan: string }[] = [];
  ws.eachRow((row, rowNumber) => {
    if (rowNumber <= headerRow) return;
    const jabatan = String(row.getCell(2).value ?? "").trim();
    const nama = String(row.getCell(3).value ?? "").trim();
    if (!nama) return;
    items.push({ nama, jabatan: normalizeJabatan(jabatan) });
  });

  if (items.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Tidak ada data pengurus (kolom Nama masih kosong)." },
      { status: 400 },
    );
  }

  // Ganti seluruh susunan pengurus unit ini dengan data dari template.
  deletePengurusByUnit(unit);
  items.forEach((it, i) => {
    upsertPengurus({
      unit_slug: unit,
      nama: it.nama,
      jabatan: it.jabatan,
      sort: i,
    });
  });

  return NextResponse.json({ ok: true, count: items.length });
}
