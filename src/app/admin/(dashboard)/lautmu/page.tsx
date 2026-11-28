import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser, canManageLautmu } from "@/lib/auth";
import { listPermohonan, listDokumentasi, getLautmuKonten } from "@/lib/db";
import LautmuManager, {
  type PermohonanItem,
} from "@/components/admin/lautmu-manager";

export const dynamic = "force-dynamic";

export default async function LautmuAdminPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (!canManageLautmu(user)) redirect("/admin");

  const items: PermohonanItem[] = listPermohonan().map((r) => ({
    id: r.id,
    nama_pemesan: r.nama_pemesan,
    no_hp: r.no_hp,
    layanan: r.layanan,
    nama_pasien: r.nama_pasien,
    alamat: r.alamat,
    infeksius: r.infeksius,
    penyakit: r.penyakit,
    kondisi: r.kondisi,
    status_pengajuan: r.status_pengajuan,
    hari: r.hari,
    tanggal: r.tanggal,
    lokasi_jemput: r.lokasi_jemput,
    koordinat_jemput: r.koordinat_jemput,
    tujuan: r.tujuan,
    koordinat_tujuan: r.koordinat_tujuan,
    jarak_km: r.jarak_km,
    antar_jemput: r.antar_jemput,
    waktu_jemput: r.waktu_jemput,
    waktu_pulang: r.waktu_pulang,
    donasi: r.donasi,
    catatan: r.catatan,
    status: r.status,
    sopir: r.sopir,
    sopir_no: r.sopir_no,
    jadwal_tanggal: r.jadwal_tanggal,
    jadwal_waktu: r.jadwal_waktu,
    status_jadwal: r.status_jadwal,
    keterangan: r.keterangan,
    created_at: r.created_at,
  }));

  const doks = listDokumentasi();
  const konten = getLautmuKonten();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            Permohonan LAUTMU
          </h1>
          <p className="text-sm text-zinc-500">
            Permohonan layanan antar pasien/jenazah yang masuk dari halaman
            publik. Permohonan juga terkirim ke WhatsApp operator. Isi halaman
            publik bisa diatur di tab &quot;Konten Halaman&quot;.
          </p>
        </div>
        <Link
          href="/lautmu"
          className="rounded-lg border border-brand-mint bg-white px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-mist"
        >
          Lihat Halaman Publik →
        </Link>
      </div>

      <LautmuManager items={items} doks={doks} konten={konten} />
    </div>
  );
}
