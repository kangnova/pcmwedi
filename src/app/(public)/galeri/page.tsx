import type { Metadata } from "next";
import { buildAlbums } from "@/lib/site-data";
import Gallery from "@/components/gallery";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Galeri Kegiatan",
  description:
    "Dokumentasi kegiatan PCM Wedi dan seluruh majelis serta lembaganya.",
};

export default function GaleriPage() {
  const albums = buildAlbums();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            Dokumentasi Kegiatan
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            Galeri Kegiatan
          </h1>
          <p className="mt-4 text-white/80">
            Album dokumentasi PCM Wedi dan seluruh majelis serta lembaganya.
          </p>
        </div>
      </section>

      <Gallery albums={albums} />
    </>
  );
}
