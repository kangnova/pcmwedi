import ExcelJS from "exceljs";
import { getUser, canManageLautmu } from "@/lib/auth";
import { listPermohonan } from "@/lib/db";
import { rekapOperasional, summaryOperasional, type RekapMode } from "@/lib/rekap";

export const dynamic = "force-dynamic";

const MODES: RekapMode[] = ["harian", "mingguan", "bulanan", "tahunan"];

function headerStyle(cell: ExcelJS.Cell) {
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
}

function border(cell: ExcelJS.Cell) {
  cell.border = {
    top: { style: "thin" },
    left: { style: "thin" },
    bottom: { style: "thin" },
    right: { style: "thin" },
  };
}

export async function GET(req: Request) {
  const user = await getUser();
  if (!user || !(canManageLautmu(user) || user.role === "pimpinan")) {
    return new Response("Forbidden", { status: 403 });
  }
  const modeParam = new URL(req.url).searchParams.get("mode") ?? "bulanan";
  const mode: RekapMode = (MODES as string[]).includes(modeParam)
    ? (modeParam as RekapMode)
    : "bulanan";

  const rows = listPermohonan();
  // rekapOperasional hanya menghitung permohonan "disetujui" (terealisasi).
  const buckets = rekapOperasional(mode, rows);
  const sum = summaryOperasional(rows);

  const wb = new ExcelJS.Workbook();
  wb.creator = "LAUTMU PCM Wedi";
  wb.created = new Date();

  const ws = wb.addWorksheet("Rekap Donasi");

  ws.mergeCells("A1:C1");
  ws.getCell("A1").value = `REKAP DONASI/INFAK LAUTMU PCM WEDI — ${mode.toUpperCase()}`;
  ws.getCell("A1").font = { bold: true, size: 14 };
  ws.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };

  ws.mergeCells("A2:C2");
  ws.getCell("A2").value =
    "Layanan Umat Muhammadiyah Wedi, Klaten — " + new Date().toLocaleString("id-ID");
  ws.getCell("A2").font = { size: 10 };
  ws.getCell("A2").alignment = { horizontal: "center", vertical: "middle" };

  ws.mergeCells("A4:C4");
  ws.getCell("A4").value =
    `Total donasi dari ${sum.disetujui} layanan disetujui: Rp ${sum.donasi.toLocaleString("id-ID")}`;
  ws.getCell("A4").font = { italic: true, size: 10 };

  const headRow = ws.getRow(6);
  ["Periode", "Jumlah Layanan", "Total Donasi (Rp)"].forEach((h, i) => {
    const c = headRow.getCell(i + 1);
    c.value = h;
    headerStyle(c);
  });
  headRow.height = 22;

  buckets.forEach((b, idx) => {
    const r = ws.getRow(7 + idx);
    r.getCell(1).value = b.label;
    r.getCell(2).value = b.total;
    r.getCell(3).value = b.donasi.toLocaleString("id-ID");
    border(r.getCell(1));
    border(r.getCell(2));
    border(r.getCell(3));
    r.getCell(2).alignment = { horizontal: "center" };
    r.getCell(3).alignment = { horizontal: "right" };
  });

  ws.columns = [{ width: 22 }, { width: 16 }, { width: 18 }];
  ws.views = [{ state: "frozen", ySplit: 6 }];

  const buf = await wb.xlsx.writeBuffer();
  const dateTag = new Date().toISOString().slice(0, 10);
  const filename = `rekap-donasi-lautmu-${mode}-${dateTag}.xlsx`;
  return new Response(new Uint8Array(buf), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
