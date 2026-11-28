import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrtomList, buildAlbums } from "@/lib/site-data";
import { listPrograms, listPengurus } from "@/lib/db";
import PengurusSection from "@/components/pengurus-section";
import ProgramKerjaSection from "@/components/program-kerja-section";
import Gallery from "@/components/gallery";
import UnitPostsSection from "@/components/unit-posts-section";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const o = getOrtomList().find((x) => x.slug === slug);
  if (!o) return { title: "Tidak ditemukan" };
  return {
    title: o.nama,
    description: o.deskripsi,
    alternates: { canonical: `/ortom/${slug}` },
  };
}

export default async function OrtomDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const o = getOrtomList().find((x) => x.slug === slug);
  if (!o) notFound();
  const programs = listPrograms(slug);
  const pengurus = listPengurus(slug);
  const albums = buildAlbums(slug);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          {o.logo && (
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={o.logo}
                alt={o.nama}
                className="h-full w-full object-contain"
              />
            </div>
          )}
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            Organisasi Otonom Muhammadiyah
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            {o.nama}
          </h1>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-lg font-semibold leading-relaxed text-brand-deeper">
            {o.deskripsi}
          </p>

          <div className="mt-10">
            <PengurusSection pengurus={pengurus} />
          </div>

          <div className="mt-10">
            <ProgramKerjaSection programs={programs} />
          </div>

          <UnitPostsSection slug={slug} />

          <div className="mt-10 border-t border-brand-mint pt-6">
            <Link
              href="/ortom"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
            >
              ← Kembali ke Ortom
            </Link>
          </div>
        </div>
      </section>

      {albums.length > 0 && <Gallery albums={albums} />}
    </>
  );
}
