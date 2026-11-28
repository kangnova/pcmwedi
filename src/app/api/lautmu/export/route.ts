import ExcelJS from "exceljs";
import { getUser, canManageLautmu } from "@/lib/auth";
import { listPermohonan } from "@/lib/db";
import {
  rekapOperasional,
  summaryOperasional,
  type RekapMode,
} from "@/lib/rekap";

export const dynamic = "force-dynamic";

const MODES: RekapMode[] = ["harian", "mingguan", "bulanan", "tahunan"];

const STATUS_LABEL: Record<string, string> = {
  pending: "Menunggu Persetujuan",
  disetujui: "Disetujui",
  ditolak: "Ditolak",
};
const JADWAL_LABEL: Record<string, string> = {
  "": "-",
  upcoming: "Upcoming (Mendatang)",
  selesai: "Selesai (Terealisasi)",
  batal: "Batal Operasional",
};

function headerStyle(cell: ExcelJS.Cell) {
  cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
  cell.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF0E7A52" },
  };
  cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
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
  const buckets = rekapOperasional(mode, rows);
  const sum = summaryOperasional(rows);

  const wb = new ExcelJS.Workbook();
  wb.creator = "LAUTMU PCM Wedi";
  wb.created = new Date();

  // ===== Sheet 1: Rekap =====
  const ws = wb.addWorksheet("Rekap Operasional");
  ws.mergeCells("A1:G1");
  ws.getCell("A1").value = `REKAP OPERASIONAL LAUTMU PCM WEDI — ${mode.toUpperCase()}`;
  ws.getCell("A1").font = { bold: true, size: 14 };
  ws.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };

  ws.mergeCells("A2:G2");
  ws.getCell("A2").value =
    "Layanan Umat Muhammadiyah Wedi, Klaten — " +
    new Date().toLocaleString("id-ID");
  ws.getCell("A2").font = { size: 10 };
  ws.getCell("A2").alignment = { horizontal: "center", vertical: "middle" };

  ws.mergeCells("A4:G4");
  ws.getCell("A4").value =
    `Ringkasan umum: Menunggu ${sum.pending} · Ditolak ${sum.ditolak} · ` +
    `Disetujui ${sum.disetujui} · Selesai ${sum.selesai} · Upcoming ${sum.upcoming} · ` +
    `Batal ${sum.batal} · Total jarak ${sum.jarak.toLocaleString("id-ID")} km · ` +
    `Total donasi Rp ${sum.donasi.toLocaleString("id-ID")}`;
  ws.getCell("A4").font = { italic: true, size: 10 };

  const headRow = ws.getRow(6);
  const headers = [
    "Periode",
    "Disetujui",
    "Selesai",
    "Upcoming",
    "Batal",
    "Total Jarak (km)",
    "Total Donasi (Rp)",
  ];
  headers.forEach((h, i) => {
    const c = headRow.getCell(i + 1);
    c.value = h;
    headerStyle(c);
  });
  headRow.height = 22;

  buckets.forEach((b, idx) => {
    const r = ws.getRow(7 + idx);
    const vals = [
      b.label,
      b.total,
      b.selesai,
      b.upcoming,
      b.batal,
      b.jarak.toLocaleString("id-ID"),
      b.donasi.toLocaleString("id-ID"),
    ];
    vals.forEach((v, i) => {
      const c = r.getCell(i + 1);
      c.value = v;
      border(c);
      if (i >= 1) c.alignment = { horizontal: "center" };
    });
  });

  ws.columns = [
    { width: 22 },
    { width: 10 },
    { width: 10 },
    { width: 10 },
    { width: 10 },
    { width: 16 },
    { width: 18 },
  ];
  ws.views = [{ state: "frozen", ySplit: 6 }];

  // ===== Sheet 2: Detail =====
  const ds = wb.addWorksheet("Detail Operasional");
  const dHead = [
    "No", "ID", "Masuk", "Pemesan", "No HP", "Layanan", "Pasien", "Alamat",
    "Hari/Tanggal", "Alamat Jemput", "Koordinat Jemput", "Tujuan",
    "Koordinat Tujuan", "Jarak (km)", "Antar/Jemput", "Waktu Jemput",
    "Waktu Pulang", "Persetujuan", "Sopir", "No Sopir", "Jadwal",
    "Status Operasional", "Keterangan", "Donasi", "Catatan",
  ];
  const dHeadRow = ds.getRow(1);
  dHead.forEach((h, i) => {
    const c = dHeadRow.getCell(i + 1);
    c.value = h;
    headerStyle(c);
  });
  dHeadRow.height = 22;

  rows.forEach((r, idx) => {
    const rr = ds.getRow(2 + idx);
    const jadwal = r.jadwal_tanggal
      ? `${r.jadwal_tanggal} ${r.jadwal_waktu}`.trim()
      : "";
    const vals = [
      idx + 1,
      r.id,
      r.created_at,
      r.nama_pemesan,
      r.no_hp,
      r.layanan,
      r.nama_pasien,
      r.alamat,
      `${r.hari}, ${r.tanggal}`,
      r.lokasi_jemput,
      r.koordinat_jemput,
      r.tujuan,
      r.koordinat_tujuan,
      r.jarak_km,
      r.antar_jemput,
      r.waktu_jemput,
      r.waktu_pulang,
      STATUS_LABEL[r.status] ?? r.status,
      r.sopir,
      r.sopir_no,
      jadwal,
      JADWAL_LABEL[r.status_jadwal] ?? r.status_jadwal,
      r.keterangan,
      r.donasi,
      r.catatan,
    ];
    vals.forEach((v, i) => {
      const c = rr.getCell(i + 1);
      c.value = v;
      border(c);
    });
  });

  const buf = await wb.xlsx.writeBuffer();
  const dateTag = new Date().toISOString().slice(0, 10);
  const filename = `rekap-lautmu-${mode}-${dateTag}.xlsx`;
  return new Response(new Uint8Array(buf), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
