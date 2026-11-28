import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser, canAccessPimpinan } from "@/lib/auth";
import {
  listPermohonan,
  listMedia,
  listInfaq,
  listUcapan,
  getSetting,
  getVisitorStats,
} from "@/lib/db";
import { getPosts, getUnitList } from "@/lib/site-data";
import { summaryOperasional } from "@/lib/rekap";
import PimpinanDashboard from "@/components/admin/pimpinan-dashboard";

export const dynamic = "force-dynamic";

export default async function PimpinanPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (!canAccessPimpinan(user)) redirect("/admin");

  const isAdmin = user.role === "admin";

  // Permohonan LAUTMU — ringkasan + yang menunggu.
  const permohonan = listPermohonan();
  const sum = summaryOperasional(permohonan);
  const pendingPermohonan = permohonan
    .filter((r) => r.status === "pending")
    .map((r) => ({
      id: r.id,
      layanan: r.layanan,
      nama_pasien: r.nama_pasien,
      tanggal: r.tanggal,
    }));

  // Dokumentasi yang menunggu verifikasi.
  const unitMap = new Map(getUnitList().map((u) => [u.slug, u.nama]));
  const pendingDok = listMedia(undefined, "pending").map((m) => ({
    id: m.id,
    unit: unitMap.get(m.majelis_slug) ?? m.majelis_slug,
    event: m.event,
  }));

  // Postingan (berita/artikel/khutbah) yang menunggu verifikasi.
  const pendingPosts = getPosts()
    .filter((p) => p.status === "pending")
    .map((p) => ({
      id: p.id,
      type: p.type,
      judul: p.judul,
      pengirim: p.pengirim,
    }));

  // Saluran infak + pengumuman (hanya lihat).
  const infaq = listInfaq(true).map((i) => ({
    id: i.id,
    jenis: i.jenis,
    nama: i.nama,
    bank: i.bank,
    no_rekening: i.no_rekening,
    atas_nama: i.atas_nama,
  }));
  const ucapan = listUcapan().map((u) => ({
    id: u.id,
    jenis: u.jenis,
    judul: u.judul,
    keterangan: u.keterangan,
    pesan: u.pesan,
    gambar: u.gambar,
    aktif: u.aktif,
  }));

  const stats = getVisitorStats();

  const data = {
    sum,
    pendingPermohonan,
    pendingDok,
    pendingPosts,
    infaq,
    ucapan,
    visitors: { total: stats.total, today: stats.today },
    petugasWa: getSetting("petugas_wa") || "0855-2481-8545",
    isAdmin,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            Dashboard Pimpinan
          </h1>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-brand-mint bg-white px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-mist"
        >
          Lihat Situs Publik →
        </Link>
      </div>

      <PimpinanDashboard data={data} />
    </div>
  );
}
