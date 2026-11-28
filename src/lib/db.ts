import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { majelis, prm, ortom } from "@/lib/content";
import { hashPassword } from "@/lib/password";
import {
  DEFAULT_KONTEN,
  mergeKonten,
  type LautmuKonten,
  type LautmuSectionKey,
} from "@/lib/lautmu-konten";
import { isLembagaSlug } from "@/lib/user-categories";
import { defaultPasswordFor } from "@/lib/user-passwords";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "pcmwedi.db");
export const uploadsDir = path.join(dataDir, "uploads");

fs.mkdirSync(uploadsDir, { recursive: true });

// Singleton global agar koneksi tidak dibuka ulang saat hot-reload
const g = globalThis as unknown as { __pcmdb?: DatabaseSync };
export const db: DatabaseSync =
  g.__pcmdb ?? (g.__pcmdb = new DatabaseSync(dbPath));

db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'majelis',
    majelis_slug TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS media (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    majelis_slug TEXT NOT NULL,
    type TEXT NOT NULL,
    filename TEXT NOT NULL,
    original_name TEXT,
    caption TEXT,
    event TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS program_kerja (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    majelis_slug TEXT NOT NULL,
    judul TEXT NOT NULL,
    deskripsi TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'berjalan',
    tahun TEXT NOT NULL DEFAULT '',
    terealisasi INTEGER NOT NULL DEFAULT 0,
    tanggal_pelaksanaan TEXT NOT NULL DEFAULT '',
    sort INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS pengurus (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    unit_slug TEXT NOT NULL,
    nama TEXT NOT NULL,
    jabatan TEXT NOT NULL DEFAULT 'anggota',
    sort INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS infaq (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    jenis TEXT NOT NULL DEFAULT 'Infaq',
    nama TEXT NOT NULL,
    metode TEXT NOT NULL DEFAULT 'transfer',
    bank TEXT NOT NULL DEFAULT '',
    no_rekening TEXT NOT NULL DEFAULT '',
    atas_nama TEXT NOT NULL DEFAULT '',
    no_wa TEXT NOT NULL DEFAULT '',
    qris TEXT NOT NULL DEFAULT '',
    catatan TEXT NOT NULL DEFAULT '',
    urutan INTEGER NOT NULL DEFAULT 0,
    aktif INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS ucapan (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    jenis TEXT NOT NULL DEFAULT 'ucapan',
    judul TEXT NOT NULL DEFAULT '',
    subjudul TEXT NOT NULL DEFAULT '',
    tema TEXT NOT NULL DEFAULT '',
    keterangan TEXT NOT NULL DEFAULT '',
    pesan TEXT NOT NULL DEFAULT '',
    gambar TEXT NOT NULL DEFAULT '',
    urutan INTEGER NOT NULL DEFAULT 0,
    aktif INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS permohonan (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama_pemesan TEXT NOT NULL,
    no_hp TEXT NOT NULL,
    layanan TEXT NOT NULL,
    nama_pasien TEXT NOT NULL,
    alamat TEXT NOT NULL,
    infeksius TEXT NOT NULL DEFAULT 'Tidak',
    penyakit TEXT NOT NULL,
    kondisi TEXT NOT NULL,
    status_pengajuan TEXT NOT NULL,
    hari TEXT NOT NULL,
    tanggal TEXT NOT NULL,
    lokasi_jemput TEXT NOT NULL,
    tujuan TEXT NOT NULL,
    koordinat_jemput TEXT NOT NULL DEFAULT '',
    koordinat_tujuan TEXT NOT NULL DEFAULT '',
    jarak_km TEXT NOT NULL DEFAULT '',
    antar_jemput TEXT NOT NULL,
    waktu_jemput TEXT NOT NULL,
    waktu_pulang TEXT NOT NULL DEFAULT '',
    donasi TEXT NOT NULL DEFAULT '',
    catatan TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'pending',
    sopir TEXT NOT NULL DEFAULT '',
    sopir_no TEXT NOT NULL DEFAULT '',
    jadwal_tanggal TEXT NOT NULL DEFAULT '',
    jadwal_waktu TEXT NOT NULL DEFAULT '',
    status_jadwal TEXT NOT NULL DEFAULT '',
    keterangan TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    path TEXT NOT NULL DEFAULT '',
    date TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_visits_date ON visits(date);
  CREATE TABLE IF NOT EXISTS visitor_config (
    id INTEGER PRIMARY KEY,
    tampilkan_public INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS lautmu_dokumentasi (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    judul TEXT NOT NULL DEFAULT '',
    keterangan TEXT NOT NULL DEFAULT '',
    tanggal TEXT NOT NULL DEFAULT '',
    gambar TEXT NOT NULL DEFAULT '',
    urutan INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS lautmu_konten (
    section TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS pengaturan (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL DEFAULT ''
  );
`);

// Migrasi: tambah kolom 'event' (nama kegiatan) jika belum ada
const mediaCols = db.prepare("PRAGMA table_info(media)").all() as { name: string }[];
if (!mediaCols.some((c) => c.name === "event")) {
  db.exec("ALTER TABLE media ADD COLUMN event TEXT");
  // Backfill: data lama memakai caption sebagai nama event
  db.exec("UPDATE media SET event = caption WHERE caption IS NOT NULL AND caption <> ''");
}

// Migrasi: tambah kolom 'status' (verifikasi admin) jika belum ada.
// Media lama yang sudah tayang dianggap sudah lolos verifikasi.
if (!mediaCols.some((c) => c.name === "status")) {
  db.exec("ALTER TABLE media ADD COLUMN status TEXT NOT NULL DEFAULT 'approved'");
}

// Migrasi: tambah kolom 'terealisasi' & 'tanggal_pelaksanaan' pada program_kerja
const progCols = db.prepare("PRAGMA table_info(program_kerja)").all() as { name: string }[];
if (!progCols.some((c) => c.name === "terealisasi")) {
  db.exec("ALTER TABLE program_kerja ADD COLUMN terealisasi INTEGER NOT NULL DEFAULT 0");
}
if (!progCols.some((c) => c.name === "tanggal_pelaksanaan")) {
  db.exec("ALTER TABLE program_kerja ADD COLUMN tanggal_pelaksanaan TEXT NOT NULL DEFAULT ''");
}

// Migrasi: kolom koordinat & estimasi jarak pada permohonan LAUTMU
const permohonanCols = db.prepare("PRAGMA table_info(permohonan)").all() as { name: string }[];
if (!permohonanCols.some((c) => c.name === "koordinat_jemput")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN koordinat_jemput TEXT NOT NULL DEFAULT ''");
}
if (!permohonanCols.some((c) => c.name === "koordinat_tujuan")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN koordinat_tujuan TEXT NOT NULL DEFAULT ''");
}
if (!permohonanCols.some((c) => c.name === "jarak_km")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN jarak_km TEXT NOT NULL DEFAULT ''");
}
if (!permohonanCols.some((c) => c.name === "status")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN status TEXT NOT NULL DEFAULT 'pending'");
}
if (!permohonanCols.some((c) => c.name === "sopir")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN sopir TEXT NOT NULL DEFAULT ''");
}
if (!permohonanCols.some((c) => c.name === "sopir_no")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN sopir_no TEXT NOT NULL DEFAULT ''");
}
if (!permohonanCols.some((c) => c.name === "jadwal_tanggal")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN jadwal_tanggal TEXT NOT NULL DEFAULT ''");
}
if (!permohonanCols.some((c) => c.name === "jadwal_waktu")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN jadwal_waktu TEXT NOT NULL DEFAULT ''");
}
if (!permohonanCols.some((c) => c.name === "status_jadwal")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN status_jadwal TEXT NOT NULL DEFAULT ''");
}
if (!permohonanCols.some((c) => c.name === "keterangan")) {
  db.exec("ALTER TABLE permohonan ADD COLUMN keterangan TEXT NOT NULL DEFAULT ''");
}

// Migrasi: kolom 'jenis' pada ucapan (ucapan | pengumuman)
const ucapanCols = db.prepare("PRAGMA table_info(ucapan)").all() as { name: string }[];
if (!ucapanCols.some((c) => c.name === "jenis")) {
  db.exec("ALTER TABLE ucapan ADD COLUMN jenis TEXT NOT NULL DEFAULT 'ucapan'");
}

export type User = {
  id: number;
  username: string;
  role: string;
  majelis_slug: string | null;
};

export type MediaStatus = "pending" | "approved" | "rejected";

export type MediaRow = {
  id: number;
  majelis_slug: string;
  type: string;
  filename: string;
  original_name: string | null;
  caption: string | null;
  event: string | null;
  status: MediaStatus;
  created_at: string;
};

export type ProgramRow = {
  id: number;
  majelis_slug: string;
  judul: string;
  deskripsi: string;
  status: string;
  tahun: string;
  terealisasi: number;
  tanggal_pelaksanaan: string;
  sort: number;
  created_at: string;
  updated_at: string;
};

export type PengurusRow = {
  id: number;
  unit_slug: string;
  nama: string;
  jabatan: string;
  sort: number;
  created_at: string;
  updated_at: string;
};

const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "admin";

// Seed akun admin + akun tiap unit (idempotent, dipanggil dari auth.ts).
// Password awal diambil dari pengaturan server (env / file lokal), bukan kode.
export function seedUsers() {
  if (!findUserByUsername(ADMIN_USERNAME)) {
    db.prepare(
      "INSERT INTO users (username, password_hash, role) VALUES (?, ?, 'admin')",
    ).run(ADMIN_USERNAME, hashPassword(defaultPasswordFor("admin")));
  }
  const insert = db.prepare(
    "INSERT INTO users (username, password_hash, role, majelis_slug) VALUES (?, ?, 'majelis', ?)",
  );
  for (const m of majelis) {
    if (!findUserByUsername(m.slug)) {
      const pw = isLembagaSlug(m.slug)
        ? defaultPasswordFor("lembaga")
        : defaultPasswordFor("majelis");
      insert.run(m.slug, hashPassword(pw), m.slug);
    }
  }
  for (const p of prm) {
    if (!findUserByUsername(p.slug)) {
      insert.run(p.slug, hashPassword(defaultPasswordFor("prm")), p.slug);
    }
  }
  for (const o of ortom) {
    if (!findUserByUsername(o.slug)) {
      insert.run(o.slug, hashPassword(defaultPasswordFor("ortom")), o.slug);
    }
  }
}

export function findUserByUsername(username: string): User | undefined {
  return db
    .prepare("SELECT id, username, role, majelis_slug FROM users WHERE username = ?")
    .get(username) as User | undefined;
}

export function findUserById(id: number): User | undefined {
  return db
    .prepare("SELECT id, username, role, majelis_slug FROM users WHERE id = ?")
    .get(id) as User | undefined;
}

export function updatePassword(userId: number, newHash: string) {
  db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(newHash, userId);
}

// ── CRUD pengguna (dipakai admin di /admin/pengguna) ──────
export function createUser(
  username: string,
  role: string,
  majelis_slug: string | null,
  password: string,
): User {
  const info = db
    .prepare(
      "INSERT INTO users (username, password_hash, role, majelis_slug) VALUES (?, ?, ?, ?)",
    )
    .run(username, hashPassword(password), role, majelis_slug);
  return findUserById(Number(info.lastInsertRowid)) as User;
}

export function updateUser(
  id: number,
  username: string,
  role: string,
  majelis_slug: string | null,
): User | undefined {
  db.prepare("UPDATE users SET username = ?, role = ?, majelis_slug = ? WHERE id = ?")
    .run(username, role, majelis_slug, id);
  return findUserById(id);
}

export function deleteUser(id: number): void {
  db.prepare("DELETE FROM sessions WHERE user_id = ?").run(id);
  db.prepare("DELETE FROM users WHERE id = ?").run(id);
}

export function createMedia(
  majelisSlug: string,
  type: string,
  filename: string,
  originalName: string | null,
  caption: string | null,
  event: string | null = null,
  status: MediaStatus = "pending",
): MediaRow {
  const info = db
    .prepare(
      "INSERT INTO media (majelis_slug, type, filename, original_name, caption, event, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
    .run(majelisSlug, type, filename, originalName, caption, event, status);
  return db
    .prepare("SELECT * FROM media WHERE id = ?")
    .get(info.lastInsertRowid) as MediaRow;
}

export function listMedia(majelisSlug?: string, status?: MediaStatus): MediaRow[] {
  if (majelisSlug) {
    if (status) {
      return db
        .prepare(
          "SELECT * FROM media WHERE majelis_slug = ? AND status = ? ORDER BY created_at DESC, id DESC",
        )
        .all(majelisSlug, status) as MediaRow[];
    }
    return db
      .prepare(
        "SELECT * FROM media WHERE majelis_slug = ? ORDER BY created_at DESC, id DESC",
      )
      .all(majelisSlug) as MediaRow[];
  }
  if (status) {
    return db
      .prepare(
        "SELECT * FROM media WHERE status = ? ORDER BY created_at DESC, id DESC",
      )
      .all(status) as MediaRow[];
  }
  return db
    .prepare("SELECT * FROM media ORDER BY created_at DESC, id DESC")
    .all() as MediaRow[];
}

export function getMedia(id: number): MediaRow | undefined {
  return db.prepare("SELECT * FROM media WHERE id = ?").get(id) as MediaRow | undefined;
}

export function deleteMedia(id: number) {
  db.prepare("DELETE FROM media WHERE id = ?").run(id);
}

// Konversi path relatif /uploads/... -> URL API /api/uploads/...
export function uploadUrl(rel: string): string {
  return "/api" + rel;
}

export function updateMediaCaption(id: number, caption: string | null) {
  db.prepare("UPDATE media SET caption = ? WHERE id = ?").run(caption, id);
}

// ── Verifikasi / approval dokumentasi ─────────────────────
export function updateMediaStatus(id: number, status: MediaStatus) {
  db.prepare("UPDATE media SET status = ? WHERE id = ?").run(status, id);
}

export function listMediaByEvent(
  unitSlug: string,
  event: string | null,
): MediaRow[] {
  return listMedia(unitSlug).filter(
    (r) => (r.event ?? null) === (event ?? null),
  );
}

// Set status seluruh file dalam satu kegiatan (unit + event).
export function updateMediaStatusByEvent(
  unitSlug: string,
  event: string | null,
  status: MediaStatus,
) {
  db.prepare(
    "UPDATE media SET status = ? WHERE majelis_slug = ? AND ((event IS NULL AND ? IS NULL) OR event = ?)",
  ).run(status, unitSlug, event, event);
}

// Hapus seluruh file (record + file di disk) dalam satu kegiatan.
export function deleteMediaByEvent(unitSlug: string, event: string | null) {
  for (const r of listMediaByEvent(unitSlug, event)) {
    const rel = r.filename.replace(/^\/uploads\//, "");
    const full = path.join(uploadsDir, rel);
    if (fs.existsSync(full)) fs.unlinkSync(full);
    deleteMedia(r.id);
  }
}

// Buat akun user untuk unit baru (username = slug). Password mengikuti kategori.
export function createMajelisUser(
  slug: string,
  kategori?: "majelis" | "lembaga" | "prm" | "ortom",
) {
  if (findUserByUsername(slug)) return;
  const k = kategori ?? (isLembagaSlug(slug) ? "lembaga" : "majelis");
  db.prepare(
    "INSERT INTO users (username, password_hash, role, majelis_slug) VALUES (?, ?, 'majelis', ?)",
  ).run(slug, hashPassword(defaultPasswordFor(k)), slug);
}

export function deleteMajelisUser(slug: string) {
  db.prepare("DELETE FROM users WHERE majelis_slug = ?").run(slug);
}

// Hapus semua media (file + record) milik satu majelis.
export function deleteMediaByMajelis(slug: string) {
  for (const r of listMedia(slug)) {
    const rel = r.filename.replace(/^\/uploads\//, "");
    const full = path.join(uploadsDir, rel);
    if (fs.existsSync(full)) fs.unlinkSync(full);
  }
  db.prepare("DELETE FROM media WHERE majelis_slug = ?").run(slug);
}

// ── Program Kerja ────────────────────────────────────────
export function listPrograms(majelisSlug: string): ProgramRow[] {
  return db
    .prepare(
      "SELECT * FROM program_kerja WHERE majelis_slug = ? ORDER BY sort ASC, id ASC",
    )
    .all(majelisSlug) as ProgramRow[];
}

export function getProgram(id: number): ProgramRow | undefined {
  return db
    .prepare("SELECT * FROM program_kerja WHERE id = ?")
    .get(id) as ProgramRow | undefined;
}

export function upsertProgram(row: {
  id?: number;
  majelis_slug: string;
  judul: string;
  deskripsi?: string;
  status?: string;
  tahun?: string;
  terealisasi?: number;
  tanggal_pelaksanaan?: string;
  sort?: number;
}): ProgramRow {
  const terealisasi = row.terealisasi ? 1 : 0;
  if (row.id) {
    db.prepare(
      "UPDATE program_kerja SET judul = ?, deskripsi = ?, status = ?, tahun = ?, terealisasi = ?, tanggal_pelaksanaan = ?, sort = ?, updated_at = datetime('now') WHERE id = ?",
    ).run(
      row.judul,
      row.deskripsi ?? "",
      row.status ?? "berjalan",
      row.tahun ?? "",
      terealisasi,
      row.tanggal_pelaksanaan ?? "",
      row.sort ?? 0,
      row.id,
    );
    return db
      .prepare("SELECT * FROM program_kerja WHERE id = ?")
      .get(row.id) as ProgramRow;
  }
  const info = db
    .prepare(
      "INSERT INTO program_kerja (majelis_slug, judul, deskripsi, status, tahun, terealisasi, tanggal_pelaksanaan, sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run(
      row.majelis_slug,
      row.judul,
      row.deskripsi ?? "",
      row.status ?? "berjalan",
      row.tahun ?? "",
      terealisasi,
      row.tanggal_pelaksanaan ?? "",
      row.sort ?? 0,
    );
  return db
    .prepare("SELECT * FROM program_kerja WHERE id = ?")
    .get(info.lastInsertRowid) as ProgramRow;
}

export function deleteProgram(id: number) {
  db.prepare("DELETE FROM program_kerja WHERE id = ?").run(id);
}

export function deleteProgramsByMajelis(slug: string) {
  db.prepare("DELETE FROM program_kerja WHERE majelis_slug = ?").run(slug);
}

// ── Susunan Pengurus ─────────────────────────────────────
export function listPengurus(unitSlug: string): PengurusRow[] {
  return db
    .prepare(
      `SELECT * FROM pengurus WHERE unit_slug = ?
       ORDER BY CASE
         WHEN lower(jabatan) LIKE 'ketua%' THEN 0
         WHEN lower(jabatan) LIKE 'wakil%' OR lower(jabatan) LIKE 'wk ketua%' THEN 1
         WHEN lower(jabatan) LIKE 'sekretaris%' THEN 2
         WHEN lower(jabatan) LIKE 'bendahara%' THEN 3
         WHEN lower(jabatan) LIKE 'seksi%' THEN 4
         WHEN lower(jabatan) LIKE 'pembina%' THEN 5
         WHEN lower(jabatan) LIKE 'anggota%' THEN 6
         ELSE 7
       END, sort ASC, id ASC`,
    )
    .all(unitSlug) as PengurusRow[];
}

export function getPengurus(id: number): PengurusRow | undefined {
  return db
    .prepare("SELECT * FROM pengurus WHERE id = ?")
    .get(id) as PengurusRow | undefined;
}

export function upsertPengurus(row: {
  id?: number;
  unit_slug: string;
  nama: string;
  jabatan?: string;
  sort?: number;
}): PengurusRow {
  if (row.id) {
    db.prepare(
      "UPDATE pengurus SET nama = ?, jabatan = ?, sort = ?, updated_at = datetime('now') WHERE id = ?",
    ).run(row.nama, row.jabatan ?? "anggota", row.sort ?? 0, row.id);
    return db
      .prepare("SELECT * FROM pengurus WHERE id = ?")
      .get(row.id) as PengurusRow;
  }
  const info = db
    .prepare(
      "INSERT INTO pengurus (unit_slug, nama, jabatan, sort) VALUES (?, ?, ?, ?)",
    )
    .run(row.unit_slug, row.nama, row.jabatan ?? "anggota", row.sort ?? 0);
  return db
    .prepare("SELECT * FROM pengurus WHERE id = ?")
    .get(info.lastInsertRowid) as PengurusRow;
}

export function deletePengurus(id: number) {
  db.prepare("DELETE FROM pengurus WHERE id = ?").run(id);
}

export function deletePengurusByUnit(slug: string) {
  db.prepare("DELETE FROM pengurus WHERE unit_slug = ?").run(slug);
}

// ── Infaq / Sedekah (saluran donasi) ─────────────────────
export type InfaqRow = {
  id: number;
  jenis: string;
  nama: string;
  metode: string;
  bank: string;
  no_rekening: string;
  atas_nama: string;
  no_wa: string;
  qris: string;
  catatan: string;
  urutan: number;
  aktif: number;
  created_at: string;
  updated_at: string;
};

// Daftar saluran donasi. aktifOnly=true hanya yang ditampilkan publik.
export function listInfaq(aktifOnly = false): InfaqRow[] {
  if (aktifOnly) {
    return db
      .prepare("SELECT * FROM infaq WHERE aktif = 1 ORDER BY urutan ASC, id ASC")
      .all() as InfaqRow[];
  }
  return db
    .prepare("SELECT * FROM infaq ORDER BY urutan ASC, id ASC")
    .all() as InfaqRow[];
}

export function getInfaq(id: number): InfaqRow | undefined {
  return db
    .prepare("SELECT * FROM infaq WHERE id = ?")
    .get(id) as InfaqRow | undefined;
}

export function upsertInfaq(row: {
  id?: number;
  jenis?: string;
  nama: string;
  metode?: string;
  bank?: string;
  no_rekening?: string;
  atas_nama?: string;
  no_wa?: string;
  qris?: string;
  catatan?: string;
  urutan?: number;
  aktif?: number;
}): InfaqRow {
  const aktif = row.aktif ? 1 : 0;
  if (row.id) {
    db.prepare(
      `UPDATE infaq SET jenis = ?, nama = ?, metode = ?, bank = ?, no_rekening = ?,
         atas_nama = ?, no_wa = ?, qris = ?, catatan = ?, urutan = ?, aktif = ?,
         updated_at = datetime('now') WHERE id = ?`,
    ).run(
      row.jenis ?? "Infaq",
      row.nama,
      row.metode ?? "transfer",
      row.bank ?? "",
      row.no_rekening ?? "",
      row.atas_nama ?? "",
      row.no_wa ?? "",
      row.qris ?? "",
      row.catatan ?? "",
      row.urutan ?? 0,
      aktif,
      row.id,
    );
    return db
      .prepare("SELECT * FROM infaq WHERE id = ?")
      .get(row.id) as InfaqRow;
  }
  const info = db
    .prepare(
      `INSERT INTO infaq (jenis, nama, metode, bank, no_rekening, atas_nama, no_wa, qris, catatan, urutan, aktif)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      row.jenis ?? "Infaq",
      row.nama,
      row.metode ?? "transfer",
      row.bank ?? "",
      row.no_rekening ?? "",
      row.atas_nama ?? "",
      row.no_wa ?? "",
      row.qris ?? "",
      row.catatan ?? "",
      row.urutan ?? 0,
      aktif,
    );
  return db
    .prepare("SELECT * FROM infaq WHERE id = ?")
    .get(info.lastInsertRowid) as InfaqRow;
}

// Hapus saluran donasi; bila ada gambar QRIS, file di disk ikut dihapus.
export function deleteInfaq(id: number) {
  const row = getInfaq(id);
  if (row?.qris) {
    const rel = row.qris.replace(/^\/api\/uploads\//, "");
    const full = path.join(uploadsDir, rel);
    if (fs.existsSync(full)) fs.unlinkSync(full);
  }
  db.prepare("DELETE FROM infaq WHERE id = ?").run(id);
}

// Seed saluran donasi awal (idempotent: hanya bila tabel masih kosong).
export function seedInfaq() {
  const c = (db.prepare("SELECT COUNT(*) AS c FROM infaq").get() as { c: number }).c;
  if (c > 0) return;
  const ins = db.prepare(
    `INSERT INTO infaq (jenis, nama, metode, bank, no_rekening, atas_nama, no_wa, qris, catatan, urutan, aktif)
     VALUES (?, ?, 'transfer', ?, ?, ?, ?, '', '', ?, 1)`,
  );
  const rows = [
    { jenis: "Infaq", nama: "LAZISMU Wedi Klaten", bank: "Bank Jateng", no_rekening: "3-077-08193-2", atas_nama: "LAZISMU Cabang Wedi", no_wa: "085643406238" },
    { jenis: "Infaq", nama: "Pak Frank — Bendahara Majelis Dikdasmen & PNF PCM Wedi", bank: "Mandiri", no_rekening: "1380022751080", atas_nama: "Frank Aligarh", no_wa: "085642190625" },
    { jenis: "Infaq", nama: "Bu Wiwik — KS SD Muhammadiyah Wedi", bank: "BRI", no_rekening: "340001015844537", atas_nama: "Wiwik Setiningsih", no_wa: "085228805239" },
    { jenis: "Infaq", nama: "Bu Eva — KS SMP Muhammadiyah 8 Wedi (ESMUPAN Plus Wedi)", bank: "Bank Muamalat", no_rekening: "5260016106", atas_nama: "KL Lazismu SMP Muhammadiyah 8 Wedi", no_wa: "085786432714" },
    { jenis: "Infaq", nama: "Bu Indah — KS MTs Muhammadiyah 10 Wedi", bank: "Bank Muamalat", no_rekening: "5260012091", atas_nama: "Indah Hayati", no_wa: "082136599806" },
    { jenis: "Infaq", nama: "Pak Widodo — KS SMK Muhammadiyah 1 Wedi", bank: "BNI", no_rekening: "442356410", atas_nama: "", no_wa: "085702131242" },
    { jenis: "Infaq", nama: "Pak Muh. Widodo — KS SMK Muhammadiyah 2 Wedi", bank: "BRI", no_rekening: "0035 0110 1120 504", atas_nama: "Muhammad Widodo", no_wa: "08562833019" },
  ];
  rows.forEach((r, i) => {
    ins.run(r.jenis, r.nama, r.bank, r.no_rekening, r.atas_nama, r.no_wa, i);
  });
}

// ── Ucapan / Pengumuman (Hari Besar, Milad, Tanwir, dll.) ─────
export type UcapanRow = {
  id: number;
  jenis: string;
  judul: string;
  subjudul: string;
  tema: string;
  keterangan: string;
  pesan: string;
  gambar: string;
  urutan: number;
  aktif: number;
  created_at: string;
  updated_at: string;
};

// Daftar ucapan. aktifOnly=true hanya yang ditampilkan publik.
export function listUcapan(aktifOnly = false): UcapanRow[] {
  if (aktifOnly) {
    return db
      .prepare("SELECT * FROM ucapan WHERE aktif = 1 ORDER BY urutan ASC, id ASC")
      .all() as UcapanRow[];
  }
  return db
    .prepare("SELECT * FROM ucapan ORDER BY urutan ASC, id ASC")
    .all() as UcapanRow[];
}

export function getUcapan(id: number): UcapanRow | undefined {
  return db
    .prepare("SELECT * FROM ucapan WHERE id = ?")
    .get(id) as UcapanRow | undefined;
}

export function upsertUcapan(row: {
  id?: number;
  jenis?: string;
  judul: string;
  subjudul?: string;
  tema?: string;
  keterangan?: string;
  pesan?: string;
  gambar?: string;
  urutan?: number;
  aktif?: number;
}): UcapanRow {
  const aktif = row.aktif ? 1 : 0;
  const jenis = row.jenis === "pengumuman" ? "pengumuman" : "ucapan";
  if (row.id) {
    db.prepare(
      `UPDATE ucapan SET jenis = ?, judul = ?, subjudul = ?, tema = ?, keterangan = ?, pesan = ?, gambar = ?, urutan = ?, aktif = ?, updated_at = datetime('now') WHERE id = ?`,
    ).run(
      jenis,
      row.judul,
      row.subjudul ?? "",
      row.tema ?? "",
      row.keterangan ?? "",
      row.pesan ?? "",
      row.gambar ?? "",
      row.urutan ?? 0,
      aktif,
      row.id,
    );
    return db
      .prepare("SELECT * FROM ucapan WHERE id = ?")
      .get(row.id) as UcapanRow;
  }
  const info = db
    .prepare(
      `INSERT INTO ucapan (jenis, judul, subjudul, tema, keterangan, pesan, gambar, urutan, aktif)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      jenis,
      row.judul,
      row.subjudul ?? "",
      row.tema ?? "",
      row.keterangan ?? "",
      row.pesan ?? "",
      row.gambar ?? "",
      row.urutan ?? 0,
      aktif,
    );
  return db
    .prepare("SELECT * FROM ucapan WHERE id = ?")
    .get(info.lastInsertRowid) as UcapanRow;
}

// Hapus ucapan; bila ada gambar, file di disk ikut dihapus.
export function deleteUcapan(id: number) {
  const row = getUcapan(id);
  if (row?.gambar) {
    const rel = row.gambar.replace(/^\/api\/uploads\//, "");
    const full = path.join(uploadsDir, rel);
    if (fs.existsSync(full)) fs.unlinkSync(full);
  }
  db.prepare("DELETE FROM ucapan WHERE id = ?").run(id);
}

// ── LAUTMU: permohonan layanan antar pasien/jenazah ──────
export type PermohonanRow = {
  id: number;
  nama_pemesan: string;
  no_hp: string;
  layanan: string;
  nama_pasien: string;
  alamat: string;
  infeksius: string;
  penyakit: string;
  kondisi: string;
  status_pengajuan: string;
  hari: string;
  tanggal: string;
  lokasi_jemput: string;
  tujuan: string;
  koordinat_jemput: string;
  koordinat_tujuan: string;
  jarak_km: string;
  antar_jemput: string;
  waktu_jemput: string;
  waktu_pulang: string;
  donasi: string;
  catatan: string;
  status: string;
  sopir: string;
  sopir_no: string;
  jadwal_tanggal: string;
  jadwal_waktu: string;
  status_jadwal: string;
  keterangan: string;
  created_at: string;
};

export function createPermohonan(row: {
  nama_pemesan: string;
  no_hp: string;
  layanan: string;
  nama_pasien: string;
  alamat: string;
  infeksius: string;
  penyakit: string;
  kondisi: string;
  status_pengajuan: string;
  hari: string;
  tanggal: string;
  lokasi_jemput: string;
  tujuan: string;
  koordinat_jemput?: string;
  koordinat_tujuan?: string;
  jarak_km?: string;
  antar_jemput: string;
  waktu_jemput: string;
  waktu_pulang?: string;
  donasi?: string;
  catatan?: string;
}): PermohonanRow {
  const info = db
    .prepare(
      `INSERT INTO permohonan (
         nama_pemesan, no_hp, layanan, nama_pasien, alamat, infeksius, penyakit,
         kondisi, status_pengajuan, hari, tanggal, lokasi_jemput, tujuan,
         koordinat_jemput, koordinat_tujuan, jarak_km,
         antar_jemput, waktu_jemput, waktu_pulang, donasi, catatan
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      row.nama_pemesan,
      row.no_hp,
      row.layanan,
      row.nama_pasien,
      row.alamat,
      row.infeksius,
      row.penyakit,
      row.kondisi,
      row.status_pengajuan,
      row.hari,
      row.tanggal,
      row.lokasi_jemput,
      row.tujuan,
      row.koordinat_jemput ?? "",
      row.koordinat_tujuan ?? "",
      row.jarak_km ?? "",
      row.antar_jemput,
      row.waktu_jemput,
      row.waktu_pulang ?? "",
      row.donasi ?? "",
      row.catatan ?? "",
    );
  return db
    .prepare("SELECT * FROM permohonan WHERE id = ?")
    .get(info.lastInsertRowid) as PermohonanRow;
}

export function listPermohonan(): PermohonanRow[] {
  return db
    .prepare("SELECT * FROM permohonan ORDER BY id DESC")
    .all() as PermohonanRow[];
}

// Jadwal publik LAUTMU: hanya yang disetujui + berstatus operasional "upcoming",
// tanpa data sensitif (nama pasien, no HP, nama/nomor sopir). Tanggal yang sudah
// lewat (belum ditandai selesai oleh admin) tidak ikut ditampilkan.
export type JadwalPublikRow = {
  id: number;
  layanan: string;
  jadwal_tanggal: string;
  jadwal_waktu: string;
  lokasi_jemput: string;
  tujuan: string;
};

export function listJadwalPublik(): JadwalPublikRow[] {
  const rows = db
    .prepare(
      `SELECT id, layanan, jadwal_tanggal, jadwal_waktu, lokasi_jemput, tujuan
       FROM permohonan
       WHERE status = 'disetujui' AND status_jadwal = 'upcoming' AND jadwal_tanggal <> ''
       ORDER BY jadwal_tanggal ASC, jadwal_waktu ASC, id ASC`,
    )
    .all() as JadwalPublikRow[];
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  const today = local.toISOString().slice(0, 10);
  return rows.filter((r) => r.jadwal_tanggal >= today);
}

export function deletePermohonan(id: number) {
  db.prepare("DELETE FROM permohonan WHERE id = ?").run(id);
}

const UPDATABLE_PERMOHONAN = [
  "nama_pemesan", "no_hp", "layanan", "nama_pasien", "alamat", "infeksius",
  "penyakit", "kondisi", "status_pengajuan", "hari", "tanggal", "lokasi_jemput",
  "koordinat_jemput", "tujuan", "koordinat_tujuan", "jarak_km", "antar_jemput",
  "waktu_jemput", "waktu_pulang", "donasi", "catatan", "status", "sopir",
  "sopir_no", "jadwal_tanggal", "jadwal_waktu", "status_jadwal", "keterangan",
];

export function updatePermohonan(
  id: number,
  patch: Record<string, string>,
): PermohonanRow | undefined {
  const entries = Object.entries(patch).filter(([k]) =>
    UPDATABLE_PERMOHONAN.includes(k),
  );
  if (!entries.length) {
    return db
      .prepare("SELECT * FROM permohonan WHERE id = ?")
      .get(id) as PermohonanRow | undefined;
  }
  const sets = entries.map(([k]) => `${k} = ?`).join(", ");
  const vals = entries.map(([, v]) => v);
  db.prepare(`UPDATE permohonan SET ${sets} WHERE id = ?`).run(...vals, id);
  return db
    .prepare("SELECT * FROM permohonan WHERE id = ?")
    .get(id) as PermohonanRow | undefined;
}

// ── Pengunjung / Traffic situs ──────────────────────────
export type VisitorConfig = {
  tampilkan_public: number;
};

export function getVisitorConfig(): VisitorConfig {
  const row = db
    .prepare("SELECT tampilkan_public FROM visitor_config WHERE id = 1")
    .get() as VisitorConfig | undefined;
  if (!row) {
    db.prepare(
      "INSERT OR IGNORE INTO visitor_config (id, tampilkan_public) VALUES (1, 1)",
    ).run();
    return { tampilkan_public: 1 };
  }
  return row;
}

export function setVisitorTampilPublic(on: boolean): void {
  db.prepare(
    `INSERT INTO visitor_config (id, tampilkan_public, updated_at) VALUES (1, ?, datetime('now'))
     ON CONFLICT(id) DO UPDATE SET tampilkan_public = excluded.tampilkan_public, updated_at = datetime('now')`,
  ).run(on ? 1 : 0);
}

function localDateString(d: Date): string {
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function recordVisit(path: string): void {
  db.prepare("INSERT INTO visits (path, date) VALUES (?, ?)").run(
    path || "/",
    localDateString(new Date()),
  );
}

export function getVisitorTotal(): number {
  return (db.prepare("SELECT COUNT(*) AS c FROM visits").get() as { c: number }).c;
}

export function getVisitorStats() {
  const now = new Date();
  const today = localDateString(now);
  const weekStart = localDateString(new Date(now.getTime() - 6 * 86400000));
  const monthStart = localDateString(new Date(now.getTime() - 29 * 86400000));
  const dayStart = localDateString(new Date(now.getTime() - 13 * 86400000));

  const count = (sql: string, ...args: string[]) =>
    (db.prepare(sql).get(...args) as { c: number }).c;

  const dayRows = db
    .prepare("SELECT date, COUNT(*) AS c FROM visits WHERE date >= ? GROUP BY date")
    .all(dayStart) as { date: string; c: number }[];
  const dayMap = new Map(dayRows.map((r) => [r.date, r.c]));
  const days: { date: string; count: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = localDateString(new Date(now.getTime() - i * 86400000));
    days.push({ date: d, count: dayMap.get(d) ?? 0 });
  }

  const topPages = (
    db
      .prepare(
        "SELECT path, COUNT(*) AS count FROM visits GROUP BY path ORDER BY count DESC, path ASC LIMIT 10",
      )
      .all() as { path: string; count: number }[]
  ).map((r) => ({ path: r.path, count: r.count }));

  return {
    total: count("SELECT COUNT(*) AS c FROM visits"),
    today: count("SELECT COUNT(*) AS c FROM visits WHERE date = ?", today),
    week: count("SELECT COUNT(*) AS c FROM visits WHERE date >= ?", weekStart),
    month: count("SELECT COUNT(*) AS c FROM visits WHERE date >= ?", monthStart),
    days,
    topPages,
  };
}

export function resetVisits(): void {
  db.prepare("DELETE FROM visits").run();
}

// ── LAUTMU: galeri dokumentasi (bukti aksi) ──────────
export type DokumentasiRow = {
  id: number;
  judul: string;
  keterangan: string;
  tanggal: string;
  gambar: string[];
  urutan: number;
  created_at: string;
};

type DokumentasiRaw = {
  id: number;
  judul: string;
  keterangan: string;
  tanggal: string;
  gambar: string;
  urutan: number;
  created_at: string;
};

// `gambar` disimpan sebagai JSON array of path. Nilai lama (path tunggal)
// tetap terbaca sebagai array berisi satu elemen.
function parseGambar(raw: string): string[] {
  if (!raw) return [];
  const trimmed = raw.trim();
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed.filter((x): x is string => typeof x === "string");
      }
    } catch {
      // bukan JSON valid — fallthrough ke path tunggal
    }
  }
  return [trimmed];
}

function rowToDokumentasi(r: DokumentasiRaw): DokumentasiRow {
  return {
    id: r.id,
    judul: r.judul,
    keterangan: r.keterangan,
    tanggal: r.tanggal,
    gambar: parseGambar(r.gambar),
    urutan: r.urutan,
    created_at: r.created_at,
  };
}

export function listDokumentasi(): DokumentasiRow[] {
  const rows = db
    .prepare("SELECT * FROM lautmu_dokumentasi ORDER BY urutan ASC, id DESC")
    .all() as DokumentasiRaw[];
  return rows.map(rowToDokumentasi);
}

export function getDokumentasi(id: number): DokumentasiRow | undefined {
  const r = db
    .prepare("SELECT * FROM lautmu_dokumentasi WHERE id = ?")
    .get(id) as DokumentasiRaw | undefined;
  return r ? rowToDokumentasi(r) : undefined;
}

export function upsertDokumentasi(row: {
  id?: number;
  judul: string;
  keterangan?: string;
  tanggal?: string;
  gambar?: string[];
  urutan?: number;
}): DokumentasiRow {
  const gambarJson = JSON.stringify(row.gambar ?? []);
  if (row.id) {
    db.prepare(
      `UPDATE lautmu_dokumentasi SET judul = ?, keterangan = ?, tanggal = ?, gambar = ?, urutan = ? WHERE id = ?`,
    ).run(
      row.judul,
      row.keterangan ?? "",
      row.tanggal ?? "",
      gambarJson,
      row.urutan ?? 0,
      row.id,
    );
    return getDokumentasi(row.id) as DokumentasiRow;
  }
  const info = db
    .prepare(
      `INSERT INTO lautmu_dokumentasi (judul, keterangan, tanggal, gambar, urutan) VALUES (?, ?, ?, ?, ?)`,
    )
    .run(
      row.judul,
      row.keterangan ?? "",
      row.tanggal ?? "",
      gambarJson,
      row.urutan ?? 0,
    );
  return getDokumentasi(Number(info.lastInsertRowid)) as DokumentasiRow;
}

export function deleteDokumentasi(id: number): void {
  const row = getDokumentasi(id);
  if (row?.gambar?.length) {
    for (const g of row.gambar) {
      const rel = g.replace(/^\/api\/uploads\//, "");
      const full = path.join(uploadsDir, rel);
      if (fs.existsSync(full)) fs.unlinkSync(full);
    }
  }
  db.prepare("DELETE FROM lautmu_dokumentasi WHERE id = ?").run(id);
}

// ── LAUTMU: konten halaman publik (editable via admin) ──────
// Tiap section disimpan sebagai satu baris JSON; kalau belum pernah diedit,
// `mergeKonten` memakai DEFAULT_KONTEN dari lib/lautmu-konten.ts.

export function getLautmuKonten(): LautmuKonten {
  const rows = db
    .prepare("SELECT section, data FROM lautmu_konten")
    .all() as { section: string; data: string }[];
  const stored: Record<string, unknown> = {};
  for (const r of rows) {
    try {
      stored[r.section] = JSON.parse(r.data);
    } catch {
      // baris korup → abaikan, pakai default
    }
  }
  return mergeKonten(stored);
}

export function upsertLautmuKonten(section: string, data: unknown): void {
  db.prepare(
    `INSERT INTO lautmu_konten (section, data, updated_at) VALUES (?, ?, datetime('now'))
     ON CONFLICT(section) DO UPDATE SET data = excluded.data, updated_at = datetime('now')`,
  ).run(section, JSON.stringify(data));
}

// Hapus override → kembali ke nilai bawaan.
export function deleteLautmuKonten(section: string): void {
  db.prepare("DELETE FROM lautmu_konten WHERE section = ?").run(section);
}

export function resetLautmuKonten(): void {
  db.prepare("DELETE FROM lautmu_konten").run();
}

// ── Pengaturan situs (key-value) ─────────────────────────
export function getSetting(key: string): string {
  const row = db
    .prepare("SELECT value FROM pengaturan WHERE key = ?")
    .get(key) as { value: string } | undefined;
  return row?.value ?? "";
}

export function setSetting(key: string, value: string): void {
  db.prepare(
    `INSERT INTO pengaturan (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
  ).run(key, value);
}

export { DEFAULT_KONTEN };
export type { LautmuSectionKey };

seedInfaq();
