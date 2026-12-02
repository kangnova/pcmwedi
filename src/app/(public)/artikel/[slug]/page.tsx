import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/site-data";
import { postBodyHtml } from "@/lib/post-html";
import { coverMode } from "@/lib/cover";
import { formatTanggal } from "@/lib/tanggal";
import PostStats from "@/components/post-stats";
import ArticleJsonLd from "@/components/article-jsonld";
import { uploadVariant } from "@/lib/img";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug("artikel", slug, "approved");
  if (!post) return { title: "Tidak ditemukan" };
  const ogImage = `/api/og-image/artikel/${slug}`;
  return {
    title: post.judul,
    description: post.ringkasan,
    openGraph: {
      title: post.judul,
      description: post.ringkasan,
      type: "article",
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.judul }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.judul,
      description: post.ringkasan,
      images: [ogImage],
    },
    alternates: { canonical: `/artikel/${slug}` },
  };
}

export default async function ArtikelDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug("artikel", slug, "approved");
  if (!post) notFound();
  const mode = coverMode(post.gambar);

  return (
    <>
      <ArticleJsonLd post={post} type="artikel" />
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            {post.kategori} · {formatTanggal(post.tanggal)}
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
            {post.judul}
          </h1>
          {post.pengirim && (
            <p className="mt-3 text-sm text-white/75">
              Dikirim oleh: {post.pengirim}
            </p>
          )}
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <article className="mx-auto max-w-3xl px-6">
          {post.gambar ? (
            mode === "cover" ? (
              <img
                src={uploadVariant(post.gambar, 1280)}
                alt={post.judul}
                className="aspect-[16/10] w-full rounded-2xl object-cover shadow-lg"
              />
            ) : (
              <div className="relative flex justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-deeper via-brand-dark to-brand py-8">
                <div className="absolute inset-0 pattern-stars-light opacity-70" />
                <img
                  src={uploadVariant(post.gambar, 1280)}
                  alt={post.judul}
                  className="relative h-36 w-auto max-w-[75%] object-contain drop-shadow-lg"
                />
              </div>
            )
          ) : null}
          <p className="mt-8 text-lg font-semibold leading-relaxed text-brand-deeper">
            {post.ringkasan}
          </p>
          <div
            className="article-body mt-6"
            dangerouslySetInnerHTML={{ __html: postBodyHtml(post.isi) }}
          />

          {post.file ? (
            <div className="mt-10 rounded-2xl border border-brand-mint bg-white p-6 shadow-sm">
              <p className="text-sm font-bold text-brand-deeper">
                Unduh Lampiran
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                Makalah / artikel lengkap tersedia dalam format PDF.
              </p>
              <a
                href={post.file}
                download
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
              >
                ⬇ Unduh PDF
              </a>
            </div>
          ) : null}

          <div className="mt-10 border-t border-brand-mint pt-6">
            <PostStats
              id={post.id}
              title={post.judul}
              views={post.views}
              shares={post.shares}
              copies={post.copies}
              likes={post.likes}
            />
            <div className="mt-5">
              <Link
                href="/artikel"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
              >
                ← Kembali ke Artikel
              </Link>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
