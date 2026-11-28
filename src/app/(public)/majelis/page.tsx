import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/page-banner";
import Reveal from "@/components/reveal";
import { getMajelisList } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Majelis & Lembaga",
  description:
    "Daftar majelis dan lembaga Pimpinan Cabang Muhammadiyah Kecamatan Wedi beserta tugas dan programnya.",
};

export default function MajelisPage() {
  const majelis = getMajelisList();

  return (
    <>
      <PageBanner
        eyebrow="Majelis & Lembaga"
        title="Majelis PCM Wedi"
        subtitle="Majelis dan lembaga yang menggerakkan amal usaha persyarikatan."
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {majelis.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 3) * 80}>
                <Link
                  href={`/majelis/${m.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-brand-mint bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand/20 hover:shadow-lg hover:shadow-brand/10"
                >
                  <span className="inline-block w-fit rounded-full bg-brand-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
                    {m.singkatan}
                  </span>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-brand-deeper transition-colors group-hover:text-brand">
                    {m.nama}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600">
                    {m.deskripsi}
                  </p>
                  <span className="mt-auto pt-4 text-sm font-semibold text-brand">
                    Selengkapnya →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
