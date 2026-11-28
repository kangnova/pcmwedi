import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { getUnitList } from "@/lib/site-data";
import LogoutButton from "@/components/admin/logout-button";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getUser();
  if (!user) redirect("/admin/login");

  const myUnit = getUnitList().find((m) => m.slug === user.majelis_slug);

  const navLinks = [
    { href: "/admin", label: "Dashboard" },
    ...(user.role === "admin"
      ? [
          { href: "/admin/lembaga", label: "Lembaga" },
          { href: "/admin/galeri", label: "Galeri" },
          { href: "/admin/konten", label: "Konten" },
          { href: "/admin/infaq", label: "Infaq" },
          { href: "/admin/ucapan", label: "Ucapan" },
          { href: "/admin/lautmu", label: "Lautmu" },
          { href: "/admin/statistik", label: "Statistik" },
          { href: "/admin/pengunjung", label: "Pengunjung" },
          { href: "/admin/pengguna", label: "Pengguna" },
          { href: "/admin/pimpinan", label: "Pimpinan" },
        ]
      : []),
    ...(user.role === "lautmu"
      ? [{ href: "/admin/lautmu", label: "Lautmu" }]
      : []),
    ...(user.role === "pimpinan"
      ? [{ href: "/admin/pimpinan", label: "Pimpinan" }]
      : []),
    ...(user.majelis_slug
      ? [
          { href: `/admin/lembaga/${user.majelis_slug}`, label: "Lembaga Saya" },
          ...(myUnit?.type === "majelis"
            ? [
                {
                  href: `/admin/lembaga/${user.majelis_slug}/tugas-program`,
                  label: "Tugas & Program",
                },
              ]
            : []),
          { href: `/admin/lembaga/${user.majelis_slug}/pengurus`, label: "Pengurus" },
          { href: `/admin/lembaga/${user.majelis_slug}/program`, label: "Program Kerja" },
        ]
      : []),
    { href: "/admin/akun", label: "Akun" },
  ];

  const lembagaNama = myUnit?.nama;

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-deeper text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/admin" className="text-base font-extrabold">
              PCM Wedi Admin
            </Link>
            <nav className="flex flex-wrap gap-1">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-sm font-semibold text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right leading-tight">
              <p className="text-sm font-semibold">{user.username}</p>
              <p className="text-xs text-white/60">
                {user.role === "admin"
                  ? "Admin"
                  : user.role === "lautmu"
                    ? "Lautmu"
                    : user.role === "pimpinan"
                      ? "Pimpinan"
                      : (lembagaNama ?? user.role)}
              </p>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 md:py-8">{children}</main>
    </div>
  );
}
