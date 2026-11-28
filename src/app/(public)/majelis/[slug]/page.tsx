import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMajelisList, buildAlbums } from "@/lib/site-data";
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
  const m = getMajelisList().find((x) => x.slug === slug);
  if (!m) return { title: "Tidak ditemukan" };
  return {
    title: m.nama,
    description: m.deskripsi,
    alternates: { canonical: `/majelis/${slug}` },
  };
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default async function MajelisDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const m = getMajelisList().find((x) => x.slug === slug);
  if (!m) notFound();
  const programs = listPrograms(slug);
  const pengurus = listPengurus(slug);
  const albums = buildAlbums(slug);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            Majelis & Lembaga
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            {m.nama}
          </h1>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-lg font-semibold leading-relaxed text-brand-deeper">
            {m.deskripsi}
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-brand-mint bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-brand-deeper">Tugas Pokok</h2>
              <ul className="mt-4 space-y-3">
                {m.tugas.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-zinc-700">
                    <CheckIcon />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-brand-mint bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-brand-deeper">Program</h2>
              <ul className="mt-4 space-y-3">
                {m.program.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-zinc-700">
                    <CheckIcon />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <PengurusSection pengurus={pengurus} />
          </div>

          <div className="mt-10">
            <ProgramKerjaSection programs={programs} />
          </div>

          <UnitPostsSection slug={slug} />

          <div className="mt-10 border-t border-brand-mint pt-6">
            <Link
              href="/majelis"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
            >
              ← Kembali ke Majelis
            </Link>
          </div>
        </div>
      </section>

      {albums.length > 0 && <Gallery albums={albums} />}
    </>
  );
}
