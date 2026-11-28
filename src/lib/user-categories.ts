// Kategori akun pengguna + password default (plain module — dipakai server & client).

export type UserKategori =
  | "admin"
  | "lautmu"
  | "pimpinan"
  | "majelis"
  | "lembaga"
  | "prm"
  | "ortom"
  | "unknown";

export const KATEGORI_ORDER: UserKategori[] = [
  "admin",
  "lautmu",
  "pimpinan",
  "majelis",
  "lembaga",
  "prm",
  "ortom",
  "unknown",
];

export const KATEGORI_LABEL: Record<UserKategori, string> = {
  admin: "Admin",
  lautmu: "Lautmu",
  pimpinan: "Pimpinan",
  majelis: "Majelis",
  lembaga: "Lembaga",
  prm: "PRM",
  ortom: "Ortom",
  unknown: "Tidak dikenal",
};

// Password default per kategori ada di `src/lib/user-passwords.ts` (khusus
// server, dari env / file lokal git-ignored). File ini dipakai juga oleh
// komponen client, jadi TIDAK boleh memuat password apa pun.

export type Role = "admin" | "lautmu" | "pimpinan" | "majelis";

// Kategori → role di tabel users. Kategori unit (majelis/lembaga/prm/ortom)
// sama-sama memakai role 'majelis' (unit dibedakan lewat majelis_slug).
export function kategoriToRole(k: UserKategori): Role {
  if (k === "admin") return "admin";
  if (k === "lautmu") return "lautmu";
  if (k === "pimpinan") return "pimpinan";
  return "majelis";
}

// Slug majelis yang sebenarnya adalah Lembaga (konsisten dengan getUnitCategory).
const LEMBAGA_EXTRA_SLUGS = new Set(["lazismu"]);
export function isLembagaSlug(slug: string): boolean {
  return slug.startsWith("lembaga-") || LEMBAGA_EXTRA_SLUGS.has(slug);
}
