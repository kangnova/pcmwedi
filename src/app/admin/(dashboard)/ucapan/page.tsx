import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { listUcapan } from "@/lib/db";
import UcapanManager, { type UcapanItem } from "@/components/admin/ucapan-manager";

export const dynamic = "force-dynamic";

export default async function UcapanAdminPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");

  const items: UcapanItem[] = listUcapan().map((r) => ({
    id: r.id,
    jenis: r.jenis,
    judul: r.judul,
    subjudul: r.subjudul,
    tema: r.tema,
    keterangan: r.keterangan,
    pesan: r.pesan,
    gambar: r.gambar,
    urutan: r.urutan,
    aktif: r.aktif,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            Ucapan &amp; Pengumuman
          </h1>
          <p className="text-sm text-zinc-500">
            Pasang ucapan selamat/sukses (Hari Besar, Milad, Tanwir, dll.) yang
            tampil di beranda. Bisa lebih dari satu sekaligus.
          </p>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-brand-mint bg-white px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-mist"
        >
          Lihat Beranda →
        </Link>
      </div>

      <UcapanManager items={items} />
    </div>
  );
}
