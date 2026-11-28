import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/page-banner";
import { getPosts } from "@/lib/site-data";
import { parseKhutbah } from "@/lib/post-html";
import { formatTanggal } from "@/lib/tanggal";
import { KULTUM_AKTIF } from "@/lib/kultum-flag";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kultum Ramadhan 1448 H",
  description:
    "Jadwal dan naskah kultum tarawih & bakda subuh selama bulan Ramadhan 1448 H dari PCM Muhammadiyah Wedi.",
};

const P_TARAWIH = "Kultum Tarawih — ";
const P_SUBUH = "Kultum Bakda Subuh — ";

function tema(judul: string, prefix: string): string {
  return judul.startsWith(prefix) ? judul.slice(prefix.length).trim() : judul;
}

export default function KultumPage() {
  if (!KULTUM_AKTIF) notFound();
  const rows = getPosts("kultum", "approved")
    .slice()
    .sort((a, b) => (a.tanggal < b.tanggal ? -1 : a.tanggal > b.tanggal ? 1 : 0));

  const days = rows.map((p) => {
    const bagian = parseKhutbah(p.isi);
    return {
      slug: p.slug,
      tanggal: p.tanggal,
      kategori: p.kategori,
      tarawih: tema(bagian[0]?.judul ?? "", P_TARAWIH),
      subuh: tema(bagian[1]?.judul ?? "", P_SUBUH),
    };
  });

  return (
    <>
      <PageBanner
        eyebrow="Ramadhan 1448 H · 2027"
        title="Kultum Ramadhan"
        subtitle="Jadwal dan naskah kultum tarawih & bakda subuh selama bulan Ramadhan."
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className="mb-6 text-sm text-zinc-600">
            Klik tema untuk membaca naskah lengkapnya. Setiap hari berisi dua
            kultum: setelah shalat Tarawih dan setelah shalat Subuh.
          </p>

          {days.length === 0 ? (
            <p className="rounded-2xl border border-brand-mint bg-white p-6 text-center text-sm text-zinc-500">
              Jadwal kultum akan segera tersedia.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-brand-mint bg-white shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brand-mint bg-brand-mist text-left text-xs uppercase tracking-wider text-brand-deeper">
                    <th className="px-4 py-3">Tanggal</th>
                    <th className="px-4 py-3">Kultum Tarawih</th>
                    <th className="px-4 py-3">Kultum Bakda Subuh</th>
                  </tr>
                </thead>
                <tbody>
                  {days.map((d) => (
                    <tr key={d.slug} className="border-b border-zinc-100 last:border-0">
                      <td className="whitespace-nowrap px-4 py-3 align-top">
                        <span className="block font-bold text-brand-deeper">
                          {formatTanggal(d.tanggal)}
                        </span>
                        <span className="block text-xs text-zinc-400">{d.kategori}</span>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <Link
                          href={`/kultum/${d.slug}`}
                          className="font-semibold text-brand hover:text-brand-dark hover:underline"
                        >
                          {d.tarawih || "—"}
                        </Link>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <Link
                          href={`/kultum/${d.slug}`}
                          className="font-semibold text-brand hover:text-brand-dark hover:underline"
                        >
                          {d.subuh || "—"}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
