import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/page-banner";
import Reveal from "@/components/reveal";
import { getPrmList } from "@/lib/site-data";
import { listMedia, uploadUrl } from "@/lib/db";
import { uploadVariant } from "@/lib/img";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pimpinan Ranting Muhammadiyah",
  description:
    "Daftar Pimpinan Ranting Muhammadiyah (PRM) di Kecamatan Wedi, Kabupaten Klaten.",
};

export default function PrmPage() {
  const prm = getPrmList();

  // Foto sampul + jumlah dokumentasi per PRM (hanya yang sudah disetujui admin).
  const doc = new Map<string, { cover: string; count: number }>();
  for (const p of prm) {
    const media = listMedia(p.slug, "approved");
    const photo = media.find((m) => m.type === "photo");
    if (photo) {
      doc.set(p.slug, {
        cover: uploadUrl(photo.filename),
        count: media.length,
      });
    }
  }

  return (
    <>
      <PageBanner
        eyebrow="Pimpinan Ranting"
        title="PRM se-Kecamatan Wedi"
        subtitle="Pimpinan Ranting Muhammadiyah yang tersebar di desa-desa Kecamatan Wedi."
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {prm.map((p, i) => {
              const d = doc.get(p.slug);
              return (
                <Reveal key={p.slug} delay={(i % 3) * 80}>
                  <Link
                    href={`/prm/${p.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-mint bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-brand/20 hover:shadow-lg hover:shadow-brand/10"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-brand-mist">
                      {d ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={uploadVariant(d.cover, 640)}
                          alt={p.nama}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <span className="text-5xl">🕌</span>
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand backdrop-blur">
                        PRM
                      </span>
                      {d && d.count > 0 && (
                        <span className="absolute right-3 top-3 rounded-full bg-brand-deeper/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                          📷 {d.count}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-bold leading-snug text-brand-deeper transition-colors group-hover:text-brand">
                        {p.nama}
                      </h3>
                      {p.alamat && (
                        <p className="mt-1.5 text-xs font-semibold text-zinc-400">
                          📍 {p.alamat}
                        </p>
                      )}
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-600">
                        {p.deskripsi}
                      </p>
                      <span className="mt-auto pt-4 text-sm font-semibold text-brand">
                        Lihat Profil &amp; Dokumentasi →
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
