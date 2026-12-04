// src/lib/site-data.ts
// Tabel konten situs (hero, pilar, struktur, agenda, kontak, profil, dll)
// dan tabel postingan (berita, artikel, khutbah). Diseed dari data awal.

import { db, listMedia, uploadUrl, type MediaRow } from "@/lib/db";
import { berita, artikel, khutbah, majelis, prm, ortom } from "@/lib/content";
import { kultum } from "@/lib/content-kultum";
import { type Album } from "@/lib/album";

// Parse kolom meta (JSON string) menjadi objek polos.
export function parseMeta(meta: string): Record<string, unknown> {
  try {
    const v = JSON.parse(meta || "{}");
    return v && typeof v === "object" ? (v as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

// ── Skema ────────────────────────────────────────────────
db.exec(`
  CREATE TABLE IF NOT EXISTS content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    slug TEXT,
    title TEXT NOT NULL DEFAULT '',
    body TEXT NOT NULL DEFAULT '',
    meta TEXT NOT NULL DEFAULT '{}',
    sort INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_content_kind ON content(kind);

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    slug TEXT NOT NULL,
    judul TEXT NOT NULL DEFAULT '',
    tanggal TEXT NOT NULL DEFAULT '',
    kategori TEXT NOT NULL DEFAULT '',
    penulis TEXT,
    penulis_jabatan TEXT,
    gambar TEXT NOT NULL DEFAULT '',
    ringkasan TEXT NOT NULL DEFAULT '',
    isi TEXT NOT NULL DEFAULT '[]',
    populer INTEGER NOT NULL DEFAULT 0,
    file TEXT,
    sort INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS idx_posts_type ON posts(type);

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL,
    name TEXT NOT NULL,
    sort INTEGER NOT NULL DEFAULT 0
  );
  CREATE INDEX IF NOT EXISTS idx_categories_type ON categories(type);
`);

// Migrasi: tambah kolom 'file' (lampiran PDF) jika belum ada
const postCols = db.prepare("PRAGMA table_info(posts)").all() as { name: string }[];
if (!postCols.some((c) => c.name === "file")) {
  db.exec("ALTER TABLE posts ADD COLUMN file TEXT");
}

// Migrasi: jabatan/institusi penulis (mis. "Dosen FAI UM Klaten, Wakil Ketua
// Majelis Tabligh PDM Sukoharjo") supaya pembaca tahu siapa penulisnya.
if (!postCols.some((c) => c.name === "penulis_jabatan")) {
  db.exec("ALTER TABLE posts ADD COLUMN penulis_jabatan TEXT");
}

// Migrasi: verifikasi postingan kiriman unit (status) + identitas pengirim.
// Postingan lama (seed/admin) dianggap sudah disetujui.
if (!postCols.some((c) => c.name === "status")) {
  db.exec("ALTER TABLE posts ADD COLUMN status TEXT NOT NULL DEFAULT 'approved'");
}
if (!postCols.some((c) => c.name === "unit_slug")) {
  db.exec("ALTER TABLE posts ADD COLUMN unit_slug TEXT");
}
if (!postCols.some((c) => c.name === "pengirim")) {
  db.exec("ALTER TABLE posts ADD COLUMN pengirim TEXT");
}

// Migrasi: statistik pengunjung / share / salin tautan per postingan.
if (!postCols.some((c) => c.name === "views")) {
  db.exec("ALTER TABLE posts ADD COLUMN views INTEGER NOT NULL DEFAULT 0");
}
if (!postCols.some((c) => c.name === "shares")) {
  db.exec("ALTER TABLE posts ADD COLUMN shares INTEGER NOT NULL DEFAULT 0");
}
if (!postCols.some((c) => c.name === "copies")) {
  db.exec("ALTER TABLE posts ADD COLUMN copies INTEGER NOT NULL DEFAULT 0");
}

// Migrasi: jumlah "suka" (like) per postingan.
if (!postCols.some((c) => c.name === "likes")) {
  db.exec("ALTER TABLE posts ADD COLUMN likes INTEGER NOT NULL DEFAULT 0");
}

// Migrasi: jadwal tayang (publish_at ISO "YYYY-MM-DD", kosong = tayang langsung).
if (!postCols.some((c) => c.name === "publish_at")) {
  db.exec("ALTER TABLE posts ADD COLUMN publish_at TEXT NOT NULL DEFAULT ''");
}

// Waktu sekarang menurut zona WIB (server bisa UTC), format "YYYY-MM-DDTHH:MM".
// Dipakai untuk menyembunyikan postingan yang dijadwalkan tayang di masa depan.
function sekarangWIB(): string {
  return new Date()
    .toLocaleString("sv-SE", { timeZone: "Asia/Jakarta" })
    .replace(" ", "T")
    .slice(0, 16);
}

// ── Tipe ────────────────────────────────────────────────
export type ContentRow = {
  id: number;
  kind: string;
  slug: string | null;
  title: string;
  body: string;
  meta: string;
  sort: number;
};

export type PostRow = {
  id: number;
  type: string;
  slug: string;
  judul: string;
  tanggal: string;
  kategori: string;
  penulis: string | null;
  penulis_jabatan: string | null;
  gambar: string;
  ringkasan: string;
  isi: string;
  populer: number;
  file: string | null;
  status: string;
  unit_slug: string | null;
  pengirim: string | null;
  views: number;
  shares: number;
  copies: number;
  likes: number;
  sort: number;
  publish_at: string;
};

// ── Helper konten ───────────────────────────────────────
export function getContent(kind: string): ContentRow[] {
  return db
    .prepare("SELECT * FROM content WHERE kind = ? ORDER BY sort ASC, id ASC")
    .all(kind) as ContentRow[];
}

export function upsertContent(row: {
  id?: number;
  kind: string;
  slug?: string | null;
  title: string;
  body?: string;
  meta?: Record<string, unknown>;
  sort?: number;
}): ContentRow {
  if (row.id) {
    db.prepare(
      "UPDATE content SET title = ?, body = ?, meta = ?, sort = ?, updated_at = datetime('now') WHERE id = ?",
    ).run(
      row.title,
      row.body ?? "",
      JSON.stringify(row.meta ?? {}),
      row.sort ?? 0,
      row.id,
    );
    return db.prepare("SELECT * FROM content WHERE id = ?").get(row.id) as ContentRow;
  }
  const info = db
    .prepare(
      "INSERT INTO content (kind, slug, title, body, meta, sort) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .run(
      row.kind,
      row.slug ?? null,
      row.title,
      row.body ?? "",
      JSON.stringify(row.meta ?? {}),
      row.sort ?? 0,
    );
  return db
    .prepare("SELECT * FROM content WHERE id = ?")
    .get(info.lastInsertRowid) as ContentRow;
}

export function deleteContent(id: number) {
  db.prepare("DELETE FROM content WHERE id = ?").run(id);
}

export function getContentById(id: number): ContentRow | undefined {
  return db.prepare("SELECT * FROM content WHERE id = ?").get(id) as ContentRow | undefined;
}

// ── Helper postingan ────────────────────────────────────
// Hanya untuk publik: sembunyikan postingan yang dijadwalkan tayang di masa depan
// (publish_at kosong = tayang langsung). Nilai boleh tanggal saja "YYYY-MM-DD"
// (tayang mulai 00:00 hari itu) atau tanggal+jam "YYYY-MM-DDTHH:MM" (jam WIB).
const JADWAL_TAYANG =
  "(publish_at = '' OR replace(substr(publish_at, 1, 16), ' ', 'T') <= ?)";

export function getPosts(type?: string, status?: string): PostRow[] {
  if (type && status) {
    return db
      .prepare(
        `SELECT * FROM posts WHERE type = ? AND status = ? AND ${JADWAL_TAYANG} ORDER BY sort ASC, id DESC`,
      )
      .all(type, status, sekarangWIB()) as PostRow[];
  }
  if (type) {
    return db
      .prepare("SELECT * FROM posts WHERE type = ? ORDER BY sort ASC, id DESC")
      .all(type) as PostRow[];
  }
  if (status) {
    return db
      .prepare(
        `SELECT * FROM posts WHERE status = ? AND ${JADWAL_TAYANG} ORDER BY type, sort ASC, id DESC`,
      )
      .all(status, sekarangWIB()) as PostRow[];
  }
  return db.prepare("SELECT * FROM posts ORDER BY type, sort ASC").all() as PostRow[];
}

export function getPostBySlug(
  type: string,
  slug: string,
  status?: string,
): PostRow | undefined {
  if (status) {
    return db
      .prepare(
        `SELECT * FROM posts WHERE type = ? AND slug = ? AND status = ? AND ${JADWAL_TAYANG}`,
      )
      .get(type, slug, status, sekarangWIB()) as PostRow | undefined;
  }
  return db
    .prepare("SELECT * FROM posts WHERE type = ? AND slug = ?")
    .get(type, slug) as PostRow | undefined;
}

export function upsertPost(row: {
  id?: number;
  type: string;
  slug: string;
  judul: string;
  tanggal?: string;
  kategori?: string;
  penulis?: string | null;
  penulis_jabatan?: string | null;
  gambar?: string;
  ringkasan?: string;
  isi?: unknown;
  populer?: number;
  sort?: number;
  file?: string | null;
  status?: string;
  unit_slug?: string | null;
  pengirim?: string | null;
  publish_at?: string;
}): PostRow {
  const isiValue = typeof row.isi === "string" ? row.isi : JSON.stringify(row.isi ?? []);
  if (row.id) {
    const existing = db
      .prepare("SELECT * FROM posts WHERE id = ?")
      .get(row.id) as PostRow | undefined;
    const status = row.status ?? existing?.status ?? "approved";
    const unitSlug = row.unit_slug !== undefined ? row.unit_slug : (existing?.unit_slug ?? null);
    const pengirim = row.pengirim !== undefined ? row.pengirim : (existing?.pengirim ?? null);
    const jabatan =
      row.penulis_jabatan !== undefined ? row.penulis_jabatan : (existing?.penulis_jabatan ?? null);
    const publishAt = row.publish_at !== undefined ? row.publish_at : (existing?.publish_at ?? "");
    db.prepare(
      "UPDATE posts SET judul = ?, tanggal = ?, kategori = ?, penulis = ?, penulis_jabatan = ?, gambar = ?, ringkasan = ?, isi = ?, populer = ?, file = ?, status = ?, unit_slug = ?, pengirim = ?, publish_at = ?, updated_at = datetime('now') WHERE id = ?",
    ).run(
      row.judul,
      row.tanggal ?? "",
      row.kategori ?? "",
      row.penulis ?? null,
      jabatan,
      row.gambar ?? "",
      row.ringkasan ?? "",
      isiValue,
      row.populer ?? 0,
      row.file ?? null,
      status,
      unitSlug,
      pengirim,
      publishAt,
      row.id,
    );
    return db.prepare("SELECT * FROM posts WHERE id = ?").get(row.id) as PostRow;
  }
  const info = db
    .prepare(
      "INSERT INTO posts (type, slug, judul, tanggal, kategori, penulis, penulis_jabatan, gambar, ringkasan, isi, populer, sort, file, status, unit_slug, pengirim, publish_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    )
    .run(
      row.type,
      row.slug,
      row.judul,
      row.tanggal ?? "",
      row.kategori ?? "",
      row.penulis ?? null,
      row.penulis_jabatan ?? null,
      row.gambar ?? "",
      row.ringkasan ?? "",
      isiValue,
      row.populer ?? 0,
      row.sort ?? 0,
      row.file ?? null,
      row.status ?? "approved",
      row.unit_slug ?? null,
      row.pengirim ?? null,
      row.publish_at ?? "",
    );
  return db
    .prepare("SELECT * FROM posts WHERE id = ?")
    .get(info.lastInsertRowid) as PostRow;
}

export function deletePost(id: number) {
  db.prepare("DELETE FROM posts WHERE id = ?").run(id);
}

// Set status verifikasi sebuah postingan (approve/reject dari admin).
export function updatePostStatus(id: number, status: string) {
  db.prepare(
    "UPDATE posts SET status = ?, updated_at = datetime('now') WHERE id = ?",
  ).run(status, id);
}

// Daftar postingan kiriman sebuah unit (untuk ditampilkan di dashboard unit).
export function listPostsByUnit(unitSlug: string): PostRow[] {
  return db
    .prepare("SELECT * FROM posts WHERE unit_slug = ? ORDER BY id DESC")
    .all(unitSlug) as PostRow[];
}

// Tambah statistik pengunjung / share / salin tautan / suka pada sebuah postingan.
// Nama kolom di-whitelist agar tidak bisa diinjeksi.
export function incrementPostStat(
  id: number,
  action: "view" | "share" | "copy" | "like",
): void {
  const col =
    action === "view"
      ? "views"
      : action === "share"
        ? "shares"
        : action === "copy"
          ? "copies"
          : "likes";
  db.prepare(`UPDATE posts SET ${col} = ${col} + 1 WHERE id = ?`).run(id);
}

// Reset statistik pengunjung/share/salin tautan/suka: satu postingan (id) atau semua.
export function resetPostStats(id?: number): void {
  if (id) {
    db.prepare(
      "UPDATE posts SET views = 0, shares = 0, copies = 0, likes = 0 WHERE id = ?",
    ).run(id);
  } else {
    db.prepare("UPDATE posts SET views = 0, shares = 0, copies = 0, likes = 0").run();
  }
}

// ── Kategori postingan (berita/artikel/khutbah) ──────────
// Dipakai sebagai pilihan dinamis pada field "Kategori"/"Tema" di form postingan.
export type CategoryRow = {
  id: number;
  type: string;
  name: string;
  sort: number;
};

export function getCategories(type: string): CategoryRow[] {
  return db
    .prepare("SELECT * FROM categories WHERE type = ? ORDER BY sort ASC, id ASC")
    .all(type) as CategoryRow[];
}

export function addCategory(type: string, name: string): CategoryRow {
  const existing = db
    .prepare("SELECT * FROM categories WHERE type = ? AND lower(name) = lower(?)")
    .get(type, name) as CategoryRow | undefined;
  if (existing) return existing;
  const maxSort = (
    db
      .prepare("SELECT COALESCE(MAX(sort), -1) AS m FROM categories WHERE type = ?")
      .get(type) as { m: number }
  ).m;
  const info = db
    .prepare("INSERT INTO categories (type, name, sort) VALUES (?, ?, ?)")
    .run(type, name, maxSort + 1);
  return db
    .prepare("SELECT * FROM categories WHERE id = ?")
    .get(info.lastInsertRowid) as CategoryRow;
}

export function deleteCategory(id: number) {
  db.prepare("DELETE FROM categories WHERE id = ?").run(id);
}

// ── Majelis & Lembaga (dari tabel content, kind='majelis') ──
export type MajelisItem = {
  id: number;
  slug: string;
  nama: string;
  singkatan: string;
  deskripsi: string;
  tugas: string[];
  program: string[];
};

export function getMajelisList(): MajelisItem[] {
  return getContent("majelis").map((r) => {
    const m = parseMeta(r.meta);
    return {
      id: r.id,
      slug: r.slug ?? "",
      nama: r.title,
      singkatan: typeof m.singkatan === "string" ? m.singkatan : "",
      deskripsi: r.body,
      tugas: Array.isArray(m.tugas) ? (m.tugas as string[]) : [],
      program: Array.isArray(m.program) ? (m.program as string[]) : [],
    };
  });
}

export type PrmItem = {
  id: number;
  slug: string;
  nama: string;
  alamat: string;
  ketua: string;
  deskripsi: string;
};

export function getPrmList(): PrmItem[] {
  return getContent("prm").map((r) => {
    const m = parseMeta(r.meta);
    return {
      id: r.id,
      slug: r.slug ?? "",
      nama: r.title,
      alamat: typeof m.alamat === "string" ? m.alamat : "",
      ketua: typeof m.ketua === "string" ? m.ketua : "",
      deskripsi: r.body,
    };
  });
}

export type OrtomItem = {
  id: number;
  slug: string;
  nama: string;
  singkatan: string;
  deskripsi: string;
  logo: string;
};

export function getOrtomList(): OrtomItem[] {
  return getContent("ortom").map((r) => {
    const m = parseMeta(r.meta);
    return {
      id: r.id,
      slug: r.slug ?? "",
      nama: r.title,
      singkatan: typeof m.singkatan === "string" ? m.singkatan : "",
      deskripsi: r.body,
      logo: typeof m.logo === "string" ? m.logo : "",
    };
  });
}

export type UnitItem =
  | ({ type: "majelis" } & MajelisItem)
  | ({ type: "prm" } & PrmItem)
  | ({ type: "ortom" } & OrtomItem);

// Gabungan majelis + prm + ortom (untuk pencarian unit di halaman admin)
export function getUnitList(): UnitItem[] {
  return [
    ...getMajelisList().map((m) => ({ ...m, type: "majelis" as const })),
    ...getPrmList().map((p) => ({ ...p, type: "prm" as const })),
    ...getOrtomList().map((o) => ({ ...o, type: "ortom" as const })),
  ];
}

// ── Kategori unit (majelis | lembaga | prm | ortom) ──────
// Dalam data "majelis" bercampur antara Majelis dan Lembaga.
// Lembaga = slug berawalan "lembaga-" ATAU "lazismu" (singkatan Lembaga Amil Zakat).
export type UnitCategory = "majelis" | "lembaga" | "prm" | "ortom";

const LEMBAGA_EXTRA_SLUGS = new Set(["lazismu"]);

export function getUnitCategory(
  slug: string | null | undefined,
): UnitCategory | "unknown" {
  if (!slug) return "unknown";
  // Sumber kebenaran: daftar konten (prm / ortom / majelis) yang aktif.
  if (getPrmList().some((p) => p.slug === slug)) return "prm";
  if (getOrtomList().some((o) => o.slug === slug)) return "ortom";
  const maj = getMajelisList().find((m) => m.slug === slug);
  if (maj) {
    return maj.slug.startsWith("lembaga-") || LEMBAGA_EXTRA_SLUGS.has(maj.slug)
      ? "lembaga"
      : "majelis";
  }
  // Fallback untuk slug user yang sudah tidak ada di daftar konten (orphan).
  if (slug.startsWith("prm-")) return "prm";
  if (slug.startsWith("majelis-")) return "majelis";
  if (slug.startsWith("lembaga-") || LEMBAGA_EXTRA_SLUGS.has(slug)) return "lembaga";
  return "unknown";
}

export function getUnitName(slug: string | null | undefined): string {
  if (!slug) return "";
  return getUnitList().find((u) => u.slug === slug)?.nama ?? slug;
}

// Bangun album galeri dari media terupload, dikelompokkan per event/kegiatan.
function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

export function buildAlbums(unitSlug?: string): Album[] {
  // Hanya dokumentasi yang sudah diverifikasi (approved) yang tampil publik.
  // `unitSlug` opsional: kalau diisi, album dibatasi ke unit itu saja
  // (dipakai halaman detail prm/majelis/ortom).
  const media = listMedia(unitSlug, "approved");
  const majelisMap = new Map(getUnitList().map((m) => [m.slug, m]));
  const groups = new Map<
    string,
    { majelisSlug: string; tag: string; event: string | null; rows: MediaRow[] }
  >();
  for (const m of media) {
    const lembaga = majelisMap.get(m.majelis_slug);
    const tag = lembaga?.nama ?? "PCM Wedi";
    const key = `${m.majelis_slug}::${m.event ?? ""}`;
    const g = groups.get(key) ?? {
      majelisSlug: m.majelis_slug,
      tag,
      event: m.event ?? null,
      rows: [],
    };
    g.rows.push(m);
    groups.set(key, g);
  }
  const result: Album[] = [];
  for (const g of groups.values()) {
    const title = g.event ?? g.tag;
    result.push({
      slug: `${g.majelisSlug}--${slugify(g.event ?? "umum")}`,
      title,
      tag: g.tag,
      photos: g.rows.map((r) => ({
        src: uploadUrl(r.filename),
        alt: r.caption ?? title,
        type: (r.type === "video" ? "video" : "photo") as "photo" | "video",
      })),
    });
  }
  return result;
}

// ── Seed ────────────────────────────────────────────────
function seedKind(kind: string, items: { title: string; body?: string; meta?: Record<string, unknown>; slug?: string | null }[]) {
  const c = (db.prepare("SELECT COUNT(*) AS c FROM content WHERE kind = ?").get(kind) as { c: number }).c;
  if (c > 0) return;
  const ins = db.prepare(
    "INSERT INTO content (kind, slug, title, body, meta, sort) VALUES (?, ?, ?, ?, ?, ?)",
  );
  items.forEach((it, i) => {
    ins.run(kind, it.slug ?? null, it.title, it.body ?? "", JSON.stringify(it.meta ?? {}), i);
  });
}

function seedPosts(type: string, posts: { slug: string; judul: string; tanggal: string; kategori: string; penulis?: string; gambar: string; ringkasan: string; isi: unknown; populer: number }[]) {
  const c = (db.prepare("SELECT COUNT(*) AS c FROM posts WHERE type = ?").get(type) as { c: number }).c;
  if (c > 0) return;
  const ins = db.prepare(
    "INSERT INTO posts (type, slug, judul, tanggal, kategori, penulis, gambar, ringkasan, isi, populer, sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
  );
  posts.forEach((p, i) => {
    ins.run(type, p.slug, p.judul, p.tanggal, p.kategori, p.penulis ?? null, p.gambar, p.ringkasan, JSON.stringify(p.isi), p.populer, i);
  });
}

// Seed kategori dari nilai 'kategori' yang sudah ada di tabel posts (per jenis).
// Idempotent per jenis: skip jika tabel kategori jenis itu sudah terisi.
function seedCategories() {
  const ins = db.prepare("INSERT INTO categories (type, name, sort) VALUES (?, ?, ?)");
  for (const type of ["berita", "artikel", "khutbah", "kultum"]) {
    const c = (db.prepare("SELECT COUNT(*) AS c FROM categories WHERE type = ?").get(type) as { c: number }).c;
    if (c > 0) continue;
    const rows = db
      .prepare("SELECT DISTINCT kategori FROM posts WHERE type = ? AND kategori <> '' ORDER BY kategori ASC")
      .all(type) as { kategori: string }[];
    rows.forEach((r, i) => ins.run(type, r.kategori, i));
  }
}

export function seedSite() {
  // hero (singleton)
  seedKind("hero", [
    {
      title: "Amar Ma'ruf,",
      body: "PCM Wedi hadir sebagai gerakan dakwah pencerahan — menyeru kebaikan, mencegah kemungkaran, dan membangun umat melalui pendidikan, sosial, dan keagamaan di Kecamatan Wedi, Kabupaten Klaten.",
      meta: {
        eyebrow: "Pimpinan Cabang Muhammadiyah · Kecamatan Wedi",
        accent: "Nahi Munkar",
        btn1Label: "Kenali Kami",
        btn1Href: "#tentang",
        btn2Label: "Lihat Agenda",
        btn2Href: "#agenda",
        chips: "Pendidikan,Kesehatan,Sosial,Dakwah",
      },
      slug: "hero",
    },
  ]);

  // kontak (singleton)
  seedKind("kontak", [
    {
      title: "Mari Bersama Menebar Kebaikan",
      body: "Ingin bersilaturahmi, berkolaborasi, atau mengenal lebih dekat gerakan dakwah PCM Wedi? Jangan ragu untuk menghubungi kami.",
      meta: {
        alamat: "Kecamatan Wedi, Kabupaten Klaten, Jawa Tengah",
        email: "kontak@pcmwedi.web.id",
      },
      slug: "kontak",
    },
  ]);

  // pilar dakwah
  seedKind("pilar", [
    { title: "Dakwah & Tabligh", body: "Menyemai amar ma'ruf nahi munkar melalui pengajian, kajian, dan pembinaan jamaah di seluruh ranting." },
    { title: "Pendidikan", body: "Mengelola dan membina amal usaha pendidikan dari tingkat PAUD, TK, hingga sekolah dasar Muhammadiyah." },
    { title: "Kesehatan", body: "Pelayanan kesehatan umat melalui klinik, khitanan massal, dan gerakan hidup sehat di masyarakat." },
    { title: "Kesejahteraan Sosial", body: "Pemberdayaan ekonomi, santunan kaum dhuafa, dan penanggulangan bencana bagi warga sekitar." },
  ]);

  // struktur pengurus
  seedKind("struktur", [
    { title: "Ketua", body: "—" },
    { title: "Sekretaris", body: "—" },
    { title: "Bendahara", body: "—" },
    { title: "Majelis Tabligh", body: "—" },
    { title: "Majelis Dikdasmen", body: "—" },
    { title: "Majelis Kesejahteraan Sosial", body: "—" },
  ]);

  // agenda
  seedKind("agenda", [
    { title: "Pengajian rutin warga Muhammadiyah", meta: { hari: "Ahad", waktu: "Setiap Ahad pagi" } },
    { title: "Tabligh akbar & kajian umum", meta: { hari: "Jumat", waktu: "Setiap Jumat sore" } },
    { title: "Rapat pleno pengurus PCM", meta: { hari: "Bulanan", waktu: "Awal bulan" } },
  ]);

  // profil: sejarah — SEMENTARA konteks umum (sejarah riil PCM Wedi belum tersedia).
  seedKind("sejarah", [
    { title: "Muhammadiyah dalam Jenjang Organisasi", body: "Muhammadiyah adalah gerakan Islam, dakwah amar ma'ruf nahi munkar, yang didirikan oleh K.H. Ahmad Dahlan di Yogyakarta pada 18 November 1912. Secara organisasi, kepemimpinan Muhammadiyah berjenjang dari Pimpinan Pusat, Pimpinan Wilayah (provinsi), Pimpinan Daerah (kabupaten/kota), hingga Pimpinan Cabang (kecamatan) dan Pimpinan Ranting (desa/kelurahan).", meta: { tahun: "Struktur" } },
    { title: "PCM Wedi sebagai Pimpinan Cabang", body: "Pimpinan Cabang Muhammadiyah (PCM) Wedi adalah pimpinan Muhammadiyah di tingkat Kecamatan Wedi, Kabupaten Klaten, Jawa Tengah. PCM bertugas membina dan mengoordinasikan gerakan Muhammadiyah di wilayah kecamatan, mencakup Pimpinan Ranting (PRM), majelis, lembaga, dan organisasi otonom (ortom) yang ada di bawahnya.", meta: { tahun: "Peran" } },
    { title: "Amal Usaha dan Layanan Umat", body: "Muhammadiyah dikenal melalui amal usahanya di bidang pendidikan, kesehatan, sosial, dan ekonomi. Di tingkat cabang, PCM Wedi juga menaungi dan mengembangkan amal usaha serta layanan umat yang ada di wilayahnya, seperti sekolah, layanan kesehatan, panti asuhan, dan gerakan sosial kemasyarakatan.", meta: { tahun: "Gerakan" } },
    { title: "Dakwah Pencerahan untuk Umat", body: "Sesuai khittah Muhammadiyah, PCM Wedi mengemban misi dakwah pencerahan: menyeru kepada kebaikan (amar ma'ruf), mencegah kemungkaran (nahi munkar), dan mewujudkan masyarakat Islam yang sebenar-benarnya melalui pendidikan, kesehatan, dan kesejahteraan sosial bagi masyarakat Kecamatan Wedi dan sekitarnya.", meta: { tahun: "Arah" } },
  ]);

  // profil: visi misi
  seedKind("visimisi", [
    { title: "Visi", body: "Terwujudnya masyarakat Islam yang sebenar-benarnya di Kecamatan Wedi melalui dakwah pencerahan yang membumi." },
    { title: "Misi", body: "Menghidupkan amal usaha pendidikan, sosial, dan keagamaan yang bermanfaat bagi umat dan masyarakat sekitar." },
  ]);

  // profil: identitas
  seedKind("identitas", [
    { title: "Nama Lengkap", body: "Pimpinan Cabang Muhammadiyah Kecamatan Wedi" },
    { title: "Wilayah", body: "Kecamatan Wedi, Kabupaten Klaten, Jawa Tengah" },
    { title: "Periode Kepengurusan", body: "—" },
    { title: "Alamat Sekretariat", body: "—" },
    { title: "Email", body: "kontak@pcmwedi.web.id" },
    { title: "Badan Hukum", body: "—" },
  ]);

  // profil: dokumen
  seedKind("dokumen", [
    { title: "SK Pendirian", meta: { kategori: "Administrasi & Legal", file: "/dokumen/sk-pendirian.pdf" } },
    { title: "SK Pengurus", meta: { kategori: "Administrasi & Legal", file: "/dokumen/sk-pengurus.pdf" } },
    { title: "AD/ART", meta: { kategori: "Administrasi & Legal", file: "/dokumen/ad-art.pdf" } },
    { title: "Laporan Kegiatan", meta: { kategori: "Kegiatan & Laporan", file: "/dokumen/laporan-kegiatan.pdf" } },
    { title: "Proposal", meta: { kategori: "Kegiatan & Laporan", file: "/dokumen/proposal.pdf" } },
  ]);

  // majelis & lembaga
  seedKind("majelis", majelis.map((m) => ({
    slug: m.slug,
    title: m.nama,
    body: m.deskripsi,
    meta: { singkatan: m.singkatan, tugas: m.tugas, program: m.program },
  })));

  // ayat carousel
  seedKind("ayat", [
    {
      title: "Q.S. Āli 'Imrān · 110",
      body: "Kamu adalah umat terbaik yang dilahirkan untuk manusia, menyuruh kepada yang makruf dan mencegah dari yang mungkar, serta beriman kepada Allah.",
      meta: { arab: "كُنْتُمْ خَيْرَ أُمَّةٍ أُخْرِجَتْ لِلنَّاسِ تَأْمُرُونَ بِالْمَعْرُوفِ وَتَنْهَوْنَ عَنِ الْمُنْكَرِ وَتُؤْمِنُونَ بِاللَّهِ" },
    },
    {
      title: "Q.S. Al-'Asr · 1-3",
      body: "Demi masa. Sungguh, manusia berada dalam kerugian, kecuali orang-orang yang beriman dan mengerjakan kebajikan serta saling menasihati untuk kebenaran dan saling menasihati untuk kesabaran.",
      meta: { arab: "وَالْعَصْرِ إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ" },
    },
    {
      title: "Q.S. An-Nahl · 125",
      body: "Serulah (manusia) kepada jalan Tuhanmu dengan hikmah dan pengajaran yang baik, dan berdebatlah dengan mereka dengan cara yang baik.",
      meta: { arab: "ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ وَجَادِلْهُمْ بِالَّتِي هِيَ أَحْسَنُ" },
    },
  ]);

  // prm (ranting)
  seedKind("prm", prm.map((p) => ({
    slug: p.slug,
    title: p.nama,
    body: p.deskripsi,
    meta: { alamat: p.alamat, ketua: p.ketua },
  })));

  // ortom (organisasi otonom)
  seedKind("ortom", ortom.map((o) => ({
    slug: o.slug,
    title: o.nama,
    body: o.deskripsi,
    meta: { singkatan: o.singkatan, logo: o.logo },
  })));

  // slide gambar hero (beranda) — contoh gambar transparan
  seedKind("heroslide", [
    { title: "Bintang Rub el-Hizb", meta: { gambar: "/heroslide/hero-slide-1.svg" } },
    { title: "Bulan Sabit", meta: { gambar: "/heroslide/hero-slide-2.svg" } },
    { title: "Ornamen Geometris", meta: { gambar: "/heroslide/hero-slide-3.svg" } },
  ]);

  // postingan
  seedPosts("berita", berita.map((b) => ({ slug: b.slug, judul: b.judul, tanggal: b.tanggal, kategori: b.kategori, gambar: b.gambar, ringkasan: b.ringkasan, isi: b.isi, populer: b.populer })));
  seedPosts("artikel", artikel.map((a) => ({ slug: a.slug, judul: a.judul, tanggal: a.tanggal, kategori: a.kategori, gambar: a.gambar, ringkasan: a.ringkasan, isi: a.isi, populer: a.populer })));
  seedPosts("khutbah", khutbah.map((k) => ({ slug: k.slug, judul: k.judul, tanggal: k.tanggal, kategori: k.tema, penulis: k.penulis, gambar: k.gambar, ringkasan: k.ringkasan, isi: k.bagian, populer: k.populer })));
  seedPosts("kultum", kultum.map((k) => ({ slug: k.slug, judul: k.judul, tanggal: k.tanggal, kategori: k.kategori, penulis: k.penulis, gambar: k.gambar, ringkasan: k.ringkasan, isi: k.bagian, populer: k.populer })));

  // kategori postingan (dari nilai kategori/tema yang baru di-seed di atas)
  seedCategories();
}

// Jalankan seed saat modul ini dimuat (idempotent)
seedSite();
