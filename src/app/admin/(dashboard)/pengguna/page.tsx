import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { getUnitCategory, getUnitName, getUnitList } from "@/lib/site-data";
import type { UserKategori } from "@/lib/user-categories";
import { defaultPasswordMap } from "@/lib/user-passwords";
import UsersManager from "@/components/admin/users-manager";

export const dynamic = "force-dynamic";

export default async function PenggunaPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");

  const rows = db
    .prepare("SELECT id, username, role, majelis_slug FROM users ORDER BY role, username")
    .all() as { id: number; username: string; role: string; majelis_slug: string | null }[];
  // node:sqlite mengembalikan objek ber-null-prototype — salin ke objek polos
  // agar bisa diteruskan ke komponen client (React menolak null prototype).
  const users = rows.map((u) => {
    const kategori: UserKategori =
      u.role === "admin"
        ? "admin"
        : u.role === "lautmu"
          ? "lautmu"
          : u.role === "pimpinan"
            ? "pimpinan"
            : getUnitCategory(u.majelis_slug);
    return {
      id: u.id,
      username: u.username,
      role: u.role,
      majelis_slug: u.majelis_slug,
      kategori,
      nama:
        u.role === "admin" || u.role === "lautmu" || u.role === "pimpinan"
          ? ""
          : getUnitName(u.majelis_slug),
    };
  });

  // Daftar unit untuk dropdown saat menambah/mengubah akun unit.
  const units = getUnitList().map((u) => ({
    slug: u.slug,
    nama: u.nama,
    kategori: getUnitCategory(u.slug) as
      | "majelis"
      | "lembaga"
      | "prm"
      | "ortom",
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">Pengguna</h1>
        <p className="text-sm text-zinc-500">
          Tambah, ubah, hapus, dan reset password akun admin, lautmu, majelis,
          lembaga, PRM, dan ortom.
        </p>
      </div>
      <UsersManager users={users} units={units} defaults={defaultPasswordMap()} />
    </div>
  );
}
