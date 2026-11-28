import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPrmList, buildAlbums } from "@/lib/site-data";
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
  const p = getPrmList().find((x) => x.slug === slug);
  if (!p) return { title: "Tidak ditemukan" };
  return {
    title: p.nama,
    description: p.deskripsi,
    alternates: { canonical: `/prm/${slug}` },
  };
}

export default async function PrmDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getPrmList().find((x) => x.slug === slug);
  if (!p) notFound();
  const programs = listPrograms(slug);
  const pengurus = listPengurus(slug);
  const albums = buildAlbums(slug);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            Pimpinan Ranting Muhammadiyah
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            {p.nama}
          </h1>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-lg font-semibold leading-relaxed text-brand-deeper">
            {p.deskripsi}
          </p>

          {p.alamat && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Alamat
                </span>
                <p className="mt-1 text-sm font-semibold text-brand-deeper">
                  {p.alamat}
                </p>
              </div>
            </div>
          )}

          <div className="mt-10">
            <PengurusSection pengurus={pengurus} />
          </div>

          <div className="mt-10">
            <ProgramKerjaSection programs={programs} />
          </div>

          <UnitPostsSection slug={slug} />

          <div className="mt-10 border-t border-brand-mint pt-6">
            <Link
              href="/prm"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
            >
              ← Kembali ke PRM
            </Link>
          </div>
        </div>
      </section>

      {albums.length > 0 && <Gallery albums={albums} />}
    </>
  );
}
