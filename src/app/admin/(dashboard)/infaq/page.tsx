import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { listInfaq } from "@/lib/db";
import InfaqManager, { type InfaqItem } from "@/components/admin/infaq-manager";

export const dynamic = "force-dynamic";

export default async function InfaqAdminPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");

  const items: InfaqItem[] = listInfaq().map((r) => ({
    id: r.id,
    jenis: r.jenis,
    nama: r.nama,
    metode: r.metode,
    bank: r.bank,
    no_rekening: r.no_rekening,
    atas_nama: r.atas_nama,
    no_wa: r.no_wa,
    qris: r.qris,
    catatan: r.catatan,
    urutan: r.urutan,
    aktif: r.aktif,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            Infaq / Sedekah
          </h1>
          <p className="text-sm text-zinc-500">
            Kelola saluran donasi (rekening bank &amp; QRIS) yang tampil di
            halaman publik.
          </p>
        </div>
        <Link
          href="/infaq"
          className="rounded-lg border border-brand-mint bg-white px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-mist"
        >
          Lihat Halaman Publik →
        </Link>
      </div>

      <InfaqManager items={items} />
    </div>
  );
}
