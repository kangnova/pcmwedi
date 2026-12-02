// src/lib/tanggal.ts
// Format & parsing tanggal postingan.
// Disimpan sebagai ISO "YYYY-MM-DD"; ditampilkan sebagai "18 November 2026".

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

// "2026-11-18" -> "18 November 2026". Format lain ditampilkan apa adanya.
export function formatTanggal(value: string | null | undefined): string {
  const s = (value ?? "").trim();
  if (!s) return "";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (m) {
    const month = parseInt(m[2], 10);
    const day = parseInt(m[3], 10);
    if (month >= 1 && month <= 12) {
      return `${day} ${BULAN[month - 1]} ${m[1]}`;
    }
  }
  return s;
}

// Tanggal hari ini (lokal browser) sebagai ISO, untuk default form.
export function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Waktu sekarang (lokal browser) sebagai "YYYY-MM-DDTHH:MM", untuk membandingkan
// jadwal tayang (publish_at) yang menyimpan tanggal + jam.
export function nowISO(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${todayISO()}T${hh}:${mm}`;
}

// "2026-12-03T15:00" -> "2026-12-03T15:00"; "2026-12-03" -> "2026-12-03T00:00".
// Dipakai agar nilai lama (tanggal saja) tetap valid di input datetime-local.
export function toLocalDateTime(value: string): string {
  const s = (value ?? "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return `${s}T00:00`;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s)) return s.slice(0, 16);
  return "";
}

// Ubah nilai lama (ISO atau "18 November 2026") ke ISO, untuk isi input date.
// Gagal parse -> string kosong.
export function toISO(value: string): string {
  const s = (value ?? "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/.exec(s);
  if (m) {
    const day = parseInt(m[1], 10);
    const name = m[2].toLowerCase();
    const idx = BULAN.findIndex((b) => b.toLowerCase() === name);
    if (idx >= 0 && day >= 1 && day <= 31) {
      return `${m[3]}-${String(idx + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    }
  }
  return "";
}
