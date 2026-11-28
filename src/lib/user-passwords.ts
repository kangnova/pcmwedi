// Password default per kategori akun — KHUSUS SERVER.
//
// JANGAN import file ini dari komponen "use client": password tidak boleh
// ikut ter-bundle ke browser, dan repo ini publik (tidak ada password di kode).
//
// Urutan sumber password default:
//   1. Environment variable (ADMIN_PASSWORD, MAJELIS_PASSWORD, ...) — cocok untuk
//      server produksi lewat `.env` yang git-ignored.
//   2. File lokal `data/.default-passwords.json` (mode 600, ikut git-ignored),
//      dibuat otomatis berisi password ACAK pada pemakaian pertama.
//
// Jadi salinan baru repo ini tidak pernah punya password yang bisa ditebak dari
// kode publik: tiap instalasi punya password default sendiri.

import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { UserKategori } from "@/lib/user-categories";

const ENV_KEY: Record<UserKategori, string> = {
  admin: "ADMIN_PASSWORD",
  lautmu: "LAUTMU_PASSWORD",
  pimpinan: "PIMPINAN_PASSWORD",
  majelis: "MAJELIS_PASSWORD",
  lembaga: "LEMBAGA_PASSWORD",
  prm: "PRM_PASSWORD",
  ortom: "ORTOM_PASSWORD",
  unknown: "",
};

const KATEGORI_TERSEDIA: UserKategori[] = [
  "admin",
  "lautmu",
  "pimpinan",
  "majelis",
  "lembaga",
  "prm",
  "ortom",
];

const STORE_PATH = path.join(process.cwd(), "data", ".default-passwords.json");

let cache: Record<string, string> | null = null;

function bacaStore(): Record<string, string> {
  if (cache) return cache;
  try {
    const raw = JSON.parse(fs.readFileSync(STORE_PATH, "utf8"));
    cache = raw && typeof raw === "object" ? (raw as Record<string, string>) : {};
  } catch {
    cache = {};
  }
  return cache;
}

function simpanStore(store: Record<string, string>) {
  fs.mkdirSync(path.dirname(STORE_PATH), { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2) + "\n", {
    mode: 0o600,
  });
  try {
    fs.chmodSync(STORE_PATH, 0o600);
  } catch {
    // best effort (mis. filesystem tanpa dukungan chmod)
  }
}

/** Password default satu kategori. Kosong ("") hanya untuk kategori "unknown". */
export function defaultPasswordFor(kategori: UserKategori): string {
  const key = ENV_KEY[kategori];
  if (!key) return "";

  const dariEnv = process.env[key];
  if (dariEnv && dariEnv.trim()) return dariEnv.trim();

  const store = bacaStore();
  const tersimpan = store[kategori];
  if (typeof tersimpan === "string" && tersimpan.length > 0) return tersimpan;

  const baru = randomBytes(12).toString("base64url");
  store[kategori] = baru;
  simpanStore(store);
  return baru;
}

/** Semua password default (untuk halaman admin /admin/pengguna). */
export function defaultPasswordMap(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const k of KATEGORI_TERSEDIA) out[k] = defaultPasswordFor(k);
  return out;
}
