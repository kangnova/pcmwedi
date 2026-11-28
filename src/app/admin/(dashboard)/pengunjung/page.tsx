import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { getVisitorConfig, getVisitorStats } from "@/lib/db";
import VisitorManager from "@/components/admin/visitor-manager";

export const dynamic = "force-dynamic";

export default async function PengunjungPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");

  const stats = getVisitorStats();
  const config = getVisitorConfig();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">
          Pengunjung & Traffic
        </h1>
        <p className="text-sm text-zinc-500">
          Jumlah kunjungan ke website, tren harian, dan halaman terpopuler.
          Data tercatat otomatis setiap halaman publik dibuka. Gunakan tombol di
          bawah untuk menampilkan atau menyembunyikan penghitung di footer
          publik.
        </p>
      </div>

      <VisitorManager
        stats={stats}
        tampilkanPublic={!!config.tampilkan_public}
      />
    </div>
  );
}
