import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/page-banner";
import Reveal from "@/components/reveal";
import { getOrtomList } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Organisasi Otonom",
  description:
    "Organisasi otonom (Ortom) Muhammadiyah di bawah Pimpinan Cabang Muhammadiyah Kecamatan Wedi.",
};

export default function OrtomPage() {
  const ortom = getOrtomList();

  return (
    <>
      <PageBanner
        eyebrow="Organisasi Otonom"
        title="Ortom Muhammadiyah"
        subtitle="Organisasi otonom yang menjadi sayap gerakan persyarikatan di Kecamatan Wedi."
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ortom.map((o, i) => (
              <Reveal key={o.slug} delay={(i % 3) * 80}>
                <Link
                  href={`/ortom/${o.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-brand-mint bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-brand/20 hover:shadow-lg hover:shadow-brand/10"
                >
                  {o.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={o.logo}
                      alt={o.nama}
                      className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <span className="flex h-16 w-16 items-center justify-center rounded-xl bg-brand-mint text-lg font-bold text-brand">
                      {o.singkatan}
                    </span>
                  )}
                  <h3 className="mt-4 text-lg font-bold leading-snug text-brand-deeper transition-colors group-hover:text-brand">
                    {o.nama}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600">
                    {o.deskripsi}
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
