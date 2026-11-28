// src/lib/pengurus-template.ts
// Struktur kolom jabatan untuk template Excel "Susunan Pengurus".
// Default berlaku untuk semua unit; beberapa lembaga punya struktur khusus.

export type PengurusTemplateRow = {
  no: number;
  jabatan: string;
};

const DEFAULT_JABATAN = ["Ketua", "Sekretaris", "Bendahara", "Anggota"];

// Struktur khusus per lembaga (dikunci lewat slug).
const TEMPLATE_BY_SLUG: Record<string, string[]> = {
  // Lembaga Pembinaan Jamaah Haji dan Umrah
  "lembaga-haji-umrah": [
    "Ketua 1",
    "Ketua 2",
    "Sekretaris 1",
    "Sekretaris 2",
    "Bendahara 1",
    "Bendahara 2",
    "Seksi Manasik Haji",
    "Seksi Pemberangkatan Haji",
  ],
  // Lembaga Seni Budaya
  "lembaga-seni-budaya": [
    "Ketua",
    "Wk Ketua",
    "Wk Ketua",
    "Sekretaris 1",
    "Sekretaris 2",
    "Bendahara 1",
    "Bendahara 2",
    "Seksi Seni Jawa",
    "Seksi Seni Islam/Rebana",
    "Pembina Parogo",
  ],
  // Lembaga Amil Zakat, Infak dan Shadaqah (Lazismu)
  lazismu: ["Ketua", "Wakil Ketua", "Sekretaris", "Bendahara", "Anggota"],
};

export function getPengurusTemplate(slug: string): PengurusTemplateRow[] {
  const jabatan = TEMPLATE_BY_SLUG[slug] ?? DEFAULT_JABATAN;
  return jabatan.map((j, i) => ({ no: i + 1, jabatan: j }));
}

// Normalisasi label jabatan ke bentuk judul (title case).
// Nilai lama (ketua/sekretaris/bendahara/anggota) dipetakan ke label kanonik.
const JABATAN_CANONICAL: Record<string, string> = {
  ketua: "Ketua",
  sekretaris: "Sekretaris",
  bendahara: "Bendahara",
  anggota: "Anggota",
};

export function normalizeJabatan(jabatan: string | null | undefined): string {
  const t = (jabatan ?? "").trim();
  if (!t) return "Anggota";
  return JABATAN_CANONICAL[t.toLowerCase()] ?? t;
}
