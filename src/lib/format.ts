// src/lib/format.ts
// Helper format tanggal & label untuk tampilan publik/admin.

const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

// "YYYY-MM-DD" -> "18 November 2026"; selain itu kembalikan apa adanya.
export function formatTanggal(s: string | null | undefined): string {
  if (!s) return "";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
  if (!m) return s;
  const hari = parseInt(m[3], 10);
  const bulan = parseInt(m[2], 10);
  if (bulan < 1 || bulan > 12) return s;
  return `${hari} ${BULAN[bulan - 1]} ${m[1]}`;
}
