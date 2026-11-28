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

// Password default saat reset / pembuatan akun, per kategori.
// Format: "password" + kategori (mudah dihafal petugas); admin: CHANGE_ME.
export const DEFAULT_PASSWORD: Record<UserKategori, string> = {
  admin: "CHANGE_ME",
  lautmu: "CHANGE_ME",
  pimpinan: "pimpinan123",
  majelis: "CHANGE_ME",
  lembaga: "CHANGE_ME",
  prm: "CHANGE_ME",
  ortom: "CHANGE_ME",
  unknown: "",
};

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
