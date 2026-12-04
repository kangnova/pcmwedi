import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts, getPostBySlug } from "@/lib/site-data";
import { parseKhutbah, khutbahSectionHtml } from "@/lib/post-html";
import { formatTanggal } from "@/lib/tanggal";
import PostStats from "@/components/post-stats";
import ArticleJsonLd from "@/components/article-jsonld";
import { KULTUM_AKTIF } from "@/lib/kultum-flag";
import { uploadVariant } from "@/lib/img";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const k = getPostBySlug("kultum", slug, "approved");
  if (!k) return { title: "Tidak ditemukan" };
  const ogImage = `/api/og-image/kultum/${slug}`;
  return {
    title: k.judul,
    description: k.ringkasan,
    openGraph: {
      title: k.judul,
      description: k.ringkasan,
      type: "article",
      images: [{ url: ogImage, width: 1200, height: 630, alt: k.judul }],
    },
    twitter: {
      card: "summary_large_image",
      title: k.judul,
      description: k.ringkasan,
      images: [ogImage],
    },
    alternates: { canonical: `/kultum/${slug}` },
  };
}

export default async function KultumDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!KULTUM_AKTIF) notFound();
  const k = getPostBySlug("kultum", slug, "approved");
  if (!k) notFound();

  const bagian = parseKhutbah(k.isi);

  const all = getPosts("kultum", "approved")
    .slice()
    .sort((a, b) => (a.tanggal < b.tanggal ? -1 : a.tanggal > b.tanggal ? 1 : 0));
  const idx = all.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;

  return (
    <>
      <ArticleJsonLd post={k} type="kultum" />
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            Kultum Ramadhan · {formatTanggal(k.tanggal)}
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            {k.judul}
          </h1>
          <div className="mt-5 flex flex-col items-center gap-1 text-sm text-white/75">
            <span>{formatTanggal(k.tanggal)}</span>
            {k.penulis && <span>Oleh: {k.penulis}</span>}
            {k.penulis_jabatan && (
              <span className="mx-auto max-w-md text-xs leading-relaxed text-accent/90">
                {k.penulis_jabatan}
              </span>
            )}
            {k.pengirim && <span>Dikirim oleh: {k.pengirim}</span>}
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <article className="mx-auto max-w-3xl px-6">
          <img
            src={uploadVariant(k.gambar, 1280)}
            alt={k.judul}
            className="aspect-[16/10] w-full rounded-2xl object-cover shadow-lg"
          />

          <span className="mt-8 inline-block rounded-full bg-brand-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
            {k.kategori}
          </span>
          <p className="mt-4 text-lg font-semibold leading-relaxed text-brand-deeper">
            {k.ringkasan}
          </p>

          <div className="mt-10 space-y-12">
            {bagian.map((b) => (
              <div key={b.judul}>
                <h2 className="flex items-center gap-3 text-xl font-extrabold text-brand-deeper">
                  <span className="h-8 w-1.5 rounded-full bg-accent" />
                  {b.judul}
                </h2>
                <div
                  className="khutbah-body mt-5"
                  dir="auto"
                  dangerouslySetInnerHTML={{ __html: khutbahSectionHtml(b.isi) }}
                />
              </div>
            ))}
          </div>

          <nav className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-brand-mint pt-6">
            {prev ? (
              <Link
                href={`/kultum/${prev.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                ← {formatTanggal(prev.tanggal)}
              </Link>
            ) : (
              <span />
            )}
            <Link
              href="/kultum"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
            >
              Jadwal Lengkap
            </Link>
            {next ? (
              <Link
                href={`/kultum/${next.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                {formatTanggal(next.tanggal)} →
              </Link>
            ) : (
              <span />
            )}
          </nav>

          <div className="mt-8 border-t border-brand-mint pt-6">
            <PostStats
              id={k.id}
              title={k.judul}
              views={k.views}
              shares={k.shares}
              copies={k.copies}
              likes={k.likes}
            />
          </div>
        </article>
      </section>
    </>
  );
}
