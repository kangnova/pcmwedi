// Rekap operasional LAUTMU — murni (dipakai client & server, tanpa node:sqlite).

export type RekapMode = "harian" | "mingguan" | "bulanan" | "tahunan";

export const REKAP_MODES: { value: RekapMode; label: string }[] = [
  { value: "harian", label: "Harian" },
  { value: "mingguan", label: "Mingguan" },
  { value: "bulanan", label: "Bulanan" },
  { value: "tahunan", label: "Tahunan" },
];

export type RekapRow = {
  status: string;
  status_jadwal: string;
  tanggal: string;
  jadwal_tanggal: string;
  jarak_km: string;
  donasi: string;
};

export type RekapBucket = {
  key: string;
  label: string;
  total: number;
  selesai: number;
  upcoming: number;
  batal: number;
  jarak: number;
  donasi: number;
};

export type RekapSummary = {
  pending: number;
  ditolak: number;
  disetujui: number;
  selesai: number;
  upcoming: number;
  batal: number;
  jarak: number;
  donasi: number;
};

function parseKm(s: string): number {
  const n = parseFloat((s || "").replace(",", "."));
  return Number.isFinite(n) ? n : 0;
}

function parseDonasi(s: string): number {
  const digits = (s || "").replace(/[^0-9]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

function isoWeek(dateStr: string): { year: number; week: number } {
  const d = new Date(dateStr + "T00:00:00");
  const day = d.getDay() || 7; // Senin=1 .. Minggu=7
  d.setDate(d.getDate() + 4 - day); // geser ke Kamis pekan tersebut
  const yearStart = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7,
  );
  return { year: d.getFullYear(), week };
}

const BULAN = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export function bucketOf(
  mode: RekapMode,
  dateStr: string,
): { key: string; label: string } {
  const y = dateStr.slice(0, 4);
  const m = dateStr.slice(5, 7);
  const d = dateStr.slice(8, 10);
  if (mode === "harian") return { key: dateStr, label: `${d}/${m}/${y}` };
  if (mode === "bulanan")
    return { key: `${y}-${m}`, label: `${BULAN[Number(m) - 1]} ${y}` };
  if (mode === "tahunan") return { key: y, label: y };
  const { year, week } = isoWeek(dateStr);
  return {
    key: `${year}-W${String(week).padStart(2, "0")}`,
    label: `Minggu ${week} / ${year}`,
  };
}

export function rekapOperasional(
  mode: RekapMode,
  rows: RekapRow[],
): RekapBucket[] {
  const map = new Map<string, RekapBucket>();
  for (const r of rows) {
    if (r.status !== "disetujui") continue;
    const dateStr = (r.jadwal_tanggal || r.tanggal).slice(0, 10);
    if (!dateStr) continue;
    const { key, label } = bucketOf(mode, dateStr);
    let b = map.get(key);
    if (!b) {
      b = { key, label, total: 0, selesai: 0, upcoming: 0, batal: 0, jarak: 0, donasi: 0 };
      map.set(key, b);
    }
    b.total += 1;
    b.jarak += parseKm(r.jarak_km);
    b.donasi += parseDonasi(r.donasi);
    if (r.status_jadwal === "selesai") b.selesai += 1;
    else if (r.status_jadwal === "batal") b.batal += 1;
    else b.upcoming += 1;
  }
  return [...map.values()].sort((a, b) => a.key.localeCompare(b.key));
}

export function summaryOperasional(rows: RekapRow[]): RekapSummary {
  const s: RekapSummary = {
    pending: 0,
    ditolak: 0,
    disetujui: 0,
    selesai: 0,
    upcoming: 0,
    batal: 0,
    jarak: 0,
    donasi: 0,
  };
  for (const r of rows) {
    if (r.status === "pending") s.pending += 1;
    else if (r.status === "ditolak") s.ditolak += 1;
    else if (r.status === "disetujui") {
      s.disetujui += 1;
      if (r.status_jadwal === "selesai") s.selesai += 1;
      else if (r.status_jadwal === "batal") s.batal += 1;
      else s.upcoming += 1;
      s.jarak += parseKm(r.jarak_km);
      s.donasi += parseDonasi(r.donasi);
    }
  }
  return s;
}
