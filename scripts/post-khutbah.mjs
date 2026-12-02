// Tempel 4 khutbah Desember 2026 ke DB lewat API /api/posts (sebagai admin).
// Jalankan setelah `npm run build` + `pm2 restart pcmwedi`, dari folder repo:
//   node scripts/post-khutbah.mjs
// Idempotent: kalau slug sudah ada, postingan itu DIUPDATE, bukan diduplikasi.

import { DatabaseSync } from "node:sqlite";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import posts from "./khutbah-desember-2026.mjs";

const BASE = process.env.BASE ?? "http://localhost:3011";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const db = new DatabaseSync(path.join(root, "data", "pcmwedi.db"));

// 1) Pastikan tema (kategori) khutbah tersedia supaya muncul di dropdown admin.
for (const p of posts) {
  const ada = db
    .prepare("SELECT id FROM categories WHERE type = 'khutbah' AND name = ?")
    .get(p.kategori);
  if (!ada) {
    db.prepare("INSERT INTO categories (type, name, sort) VALUES ('khutbah', ?, 100)").run(
      p.kategori,
    );
    console.log("kategori baru:", p.kategori);
  }
}

// 2) Sesi admin sementara (cookie Secure tidak bisa dipakai via curl/browser http).
const admin = db.prepare("SELECT id, username FROM users WHERE role = 'admin' ORDER BY id LIMIT 1").get();
if (!admin) throw new Error("Akun admin tidak ditemukan.");
const token = randomBytes(32).toString("hex");
const expiresAt = new Date(Date.now() + 3600 * 1000).toISOString(); // wajib berakhiran Z
db.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)").run(
  token,
  admin.id,
  expiresAt,
);

let gagal = 0;
try {
  for (const p of posts) {
    const existing = db
      .prepare("SELECT id, publish_at FROM posts WHERE type = 'khutbah' AND slug = ?")
      .get(p.slug);
    const res = await fetch(`${BASE}/api/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: `pcm_session=${token}` },
      body: JSON.stringify({ ...p, id: existing?.id }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      gagal += 1;
      console.error("GAGAL", p.slug, res.status, data?.error ?? "");
      continue;
    }
    const row = db
      .prepare("SELECT id, slug, judul, tanggal, status, publish_at FROM posts WHERE id = ?")
      .get(data.data.id);
    console.log(
      `${existing ? "diperbarui" : "dibuat"} #${row.id} ${row.slug} | ${row.tanggal} | tayang ${row.publish_at} | ${row.status}`,
    );
  }
} finally {
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
  db.close();
}

process.exitCode = gagal ? 1 : 0;
