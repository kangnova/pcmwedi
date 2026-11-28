import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { db, seedUsers, type User } from "@/lib/db";
import { verifyPassword } from "@/lib/password";

// Jalankan seed akun saat modul auth dimuat (idempotent)
seedUsers();

export const SESSION_COOKIE = "pcm_session";
const SESSION_DAYS = 7;

export function createSession(userId: number): string {
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(
    Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000,
  ).toISOString();
  db.prepare(
    "INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)",
  ).run(token, userId, expiresAt);
  return token;
}

export function destroySession(token: string) {
  db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
}

export async function getSessionToken(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value;
}

// Ambil user yang sedang login (null jika tidak ada/tidak valid/kadaluarsa)
export async function getUser(): Promise<User | null> {
  const token = await getSessionToken();
  if (!token) return null;
  const session = db
    .prepare("SELECT user_id, expires_at FROM sessions WHERE token = ?")
    .get(token) as { user_id: number; expires_at: string } | undefined;
  if (!session) return null;
  if (new Date(session.expires_at) < new Date()) return null;
  const user = db
    .prepare("SELECT id, username, role, majelis_slug FROM users WHERE id = ?")
    .get(session.user_id) as User | undefined;
  return user ?? null;
}

// Hak kelola halaman LAUTMU (admin atau petugas kategori "lautmu").
export function canManageLautmu(user: User | null): boolean {
  return !!user && (user.role === "admin" || user.role === "lautmu");
}

// Hak akses dashboard Pimpinan (admin atau role "pimpinan").
export function canAccessPimpinan(user: User | null): boolean {
  return !!user && (user.role === "admin" || user.role === "pimpinan");
}

// Hak kelola ucapan/pengumuman (admin atau role "pimpinan").
export function canPublishUcapan(user: User | null): boolean {
  return !!user && (user.role === "admin" || user.role === "pimpinan");
}

export function verifyLogin(username: string, password: string): User | null {
  const user = db
    .prepare(
      "SELECT id, username, role, majelis_slug, password_hash FROM users WHERE username = ?",
    )
    .get(username) as (User & { password_hash: string }) | undefined;
  if (!user) return null;
  if (!verifyPassword(password, user.password_hash)) return null;
  return {
    id: user.id,
    username: user.username,
    role: user.role,
    majelis_slug: user.majelis_slug,
  };
}
