import { NextResponse } from "next/server";
import ExcelJS from "exceljs";
import { getUser } from "@/lib/auth";
import { getUnitName } from "@/lib/site-data";
import { getPengurusTemplate } from "@/lib/pengurus-template";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Belum login." }, { status: 401 });
  }

  const slug = new URL(req.url).searchParams.get("unit") ?? "";
  if (!slug || (user.role !== "admin" && user.majelis_slug !== slug)) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const lembagaNama = getUnitName(slug);
  const rows = getPengurusTemplate(slug);

  const wb = new ExcelJS.Workbook();
  wb.creator = "PCM Wedi";
  wb.created = new Date();

  const ws = wb.addWorksheet("Susunan Pengurus");

  // Judul
  ws.mergeCells("A1:C1");
  const title = ws.getCell("A1");
  title.value = "SUSUNAN PENGURUS";
  title.font = { bold: true, size: 14 };
  title.alignment = { horizontal: "center", vertical: "middle" };

  ws.mergeCells("A2:C2");
  const subtitle = ws.getCell("A2");
  subtitle.value = lembagaNama;
  subtitle.font = { size: 11 };
  subtitle.alignment = { horizontal: "center", vertical: "middle" };

  // Header tabel (baris 4)
  const headerRow = ws.getRow(4);
  const headers = ["No", "Jabatan", "Nama"];
  headers.forEach((h, i) => {
    const cell = headerRow.getCell(i + 1);
    cell.value = h;
    cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF0E7A52" },
    };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    cell.border = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };
  });
  headerRow.height = 22;

  // Baris data (jabatan terisi, nama kosong)
  rows.forEach((r, idx) => {
    const row = ws.getRow(5 + idx);
    row.getCell(1).value = r.no;
    row.getCell(2).value = r.jabatan;
    row.getCell(3).value = "";
    row.getCell(1).alignment = { horizontal: "center", vertical: "middle" };
    row.getCell(2).alignment = { vertical: "middle" };
    row.getCell(3).alignment = { vertical: "middle" };
    for (let c = 1; c <= 3; c++) {
      row.getCell(c).border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    }
  });

  ws.columns = [{ width: 6 }, { width: 26 }, { width: 40 }];
  ws.views = [{ state: "frozen", ySplit: 4 }];

  const buf = await wb.xlsx.writeBuffer();
  const filename = `template-pengurus-${slug}.xlsx`;

  return new Response(new Uint8Array(buf), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
