import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import {
  db,
  findUserById,
  findUserByUsername,
  createUser,
  updateUser,
  deleteUser,
  updatePassword,
} from "@/lib/db";
import { getUnitCategory } from "@/lib/site-data";
import { hashPassword } from "@/lib/password";
import { defaultPasswordFor } from "@/lib/user-passwords";
import type { UserKategori } from "@/lib/user-categories";

async function requireAdmin() {
  const user = await getUser();
  return user && user.role === "admin" ? user : null;
}

const VALID_KATEGORI: UserKategori[] = [
  "admin",
  "lautmu",
  "pimpinan",
  "majelis",
  "lembaga",
  "prm",
  "ortom",
];

// Kategori → role + majelis_slug. Kategori unit butuh unit_slug; null = belum valid.
function resolveRoleSlug(
  kategori: string,
  unitSlug: unknown,
): { role: string; majelis_slug: string | null } | null {
  if (kategori === "admin") return { role: "admin", majelis_slug: null };
  if (kategori === "lautmu") return { role: "lautmu", majelis_slug: null };
  if (kategori === "pimpinan") return { role: "pimpinan", majelis_slug: null };
  if (typeof unitSlug !== "string" || !unitSlug.trim()) return null;
  return { role: "majelis", majelis_slug: unitSlug.trim() };
}

// Kategori akun dari user (untuk hitung password default).
function kategoriOf(role: string, majelis_slug: string | null): UserKategori {
  if (role === "admin") return "admin";
  if (role === "lautmu") return "lautmu";
  if (role === "pimpinan") return "pimpinan";
  const c = getUnitCategory(majelis_slug);
  return c === "unknown" ? "unknown" : c;
}

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const users = db
    .prepare("SELECT id, username, role, majelis_slug FROM users ORDER BY role, username")
    .all();
  return NextResponse.json({ ok: true, data: users });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const action = body?.action as string;

  if (action === "create") {
    const username = (body?.username ?? "").trim();
    const kategori = body?.kategori as UserKategori;
    if (!username) {
      return NextResponse.json(
        { ok: false, error: "Username wajib diisi." },
        { status: 400 },
      );
    }
    if (!VALID_KATEGORI.includes(kategori)) {
      return NextResponse.json(
        { ok: false, error: "Kategori tidak valid." },
        { status: 400 },
      );
    }
    if (findUserByUsername(username)) {
      return NextResponse.json(
        { ok: false, error: "Username sudah dipakai." },
        { status: 400 },
      );
    }
    const resolved = resolveRoleSlug(kategori, body?.unit_slug);
    if (!resolved) {
      return NextResponse.json(
        { ok: false, error: "Pilih unit untuk kategori ini." },
        { status: 400 },
      );
    }
    const password = defaultPasswordFor(kategori);
    createUser(username, resolved.role, resolved.majelis_slug, password);
    return NextResponse.json({ ok: true, password });
  }

  if (action === "update") {
    const id = Number(body?.id);
    const username = (body?.username ?? "").trim();
    const kategori = body?.kategori as UserKategori;
    if (!id || !username) {
      return NextResponse.json(
        { ok: false, error: "Username wajib diisi." },
        { status: 400 },
      );
    }
    if (!VALID_KATEGORI.includes(kategori)) {
      return NextResponse.json(
        { ok: false, error: "Kategori tidak valid." },
        { status: 400 },
      );
    }
    const target = findUserById(id);
    if (!target) {
      return NextResponse.json(
        { ok: false, error: "Pengguna tidak ditemukan." },
        { status: 404 },
      );
    }
    if (id === admin.id) {
      return NextResponse.json(
        { ok: false, error: "Gunakan menu Akun untuk mengubah akun sendiri." },
        { status: 400 },
      );
    }
    const existing = findUserByUsername(username);
    if (existing && existing.id !== id) {
      return NextResponse.json(
        { ok: false, error: "Username sudah dipakai." },
        { status: 400 },
      );
    }
    const resolved = resolveRoleSlug(kategori, body?.unit_slug);
    if (!resolved) {
      return NextResponse.json(
        { ok: false, error: "Pilih unit untuk kategori ini." },
        { status: 400 },
      );
    }
    updateUser(id, username, resolved.role, resolved.majelis_slug);
    return NextResponse.json({ ok: true });
  }

  if (action === "reset") {
    const id = Number(body?.id);
    if (!id) {
      return NextResponse.json(
        { ok: false, error: "ID pengguna tidak valid." },
        { status: 400 },
      );
    }
    const target = findUserById(id);
    if (!target) {
      return NextResponse.json(
        { ok: false, error: "Pengguna tidak ditemukan." },
        { status: 404 },
      );
    }
    const kategori = kategoriOf(target.role, target.majelis_slug);
    const password = defaultPasswordFor(kategori);
    if (!password) {
      return NextResponse.json(
        { ok: false, error: "Kategori pengguna tidak dikenal." },
        { status: 400 },
      );
    }
    updatePassword(id, hashPassword(password));
    return NextResponse.json({ ok: true, password, kategori });
  }

  return NextResponse.json(
    { ok: false, error: "Aksi tidak dikenal." },
    { status: 400 },
  );
}

export async function DELETE(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }
  const id = Number(new URL(req.url).searchParams.get("id"));
  if (!id) return NextResponse.json({ ok: true });
  if (id === admin.id) {
    return NextResponse.json(
      { ok: false, error: "Tidak bisa menghapus akun sendiri." },
      { status: 400 },
    );
  }
  if (!findUserById(id)) {
    return NextResponse.json(
      { ok: false, error: "Pengguna tidak ditemukan." },
      { status: 404 },
    );
  }
  deleteUser(id);
  return NextResponse.json({ ok: true });
}
