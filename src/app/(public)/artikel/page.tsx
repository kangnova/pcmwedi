import type { Metadata } from "next";
import PageBanner from "@/components/page-banner";
import PaginatedPosts, { type CardItem } from "@/components/paginated-posts";
import Sidebar, { type TerpopulerItem } from "@/components/sidebar";
import { getPosts } from "@/lib/site-data";
import { coverMode } from "@/lib/cover";
import { formatTanggal } from "@/lib/tanggal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Artikel",
  description:
    "Kumpulan artikel dan tulisan keislaman dari Pimpinan Cabang Muhammadiyah Kecamatan Wedi.",
};

export default function ArtikelPage() {
  const rows = getPosts("artikel", "approved");

  const items: CardItem[] = rows.map((p) => ({
    href: `/artikel/${p.slug}`,
    tag: p.kategori,
    title: p.judul,
    meta: formatTanggal(p.tanggal),
    excerpt: p.ringkasan,
    gambar: p.gambar,
    hasFile: Boolean(p.file),
    coverMode: coverMode(p.gambar),
    pengirim: p.pengirim ?? undefined,
  }));

  const terpopuler: TerpopulerItem[] = [...rows]
    .sort((a, b) => b.populer - a.populer)
    .slice(0, 5)
    .map((p) => ({ href: `/artikel/${p.slug}`, title: p.judul, meta: formatTanggal(p.tanggal) }));

  return (
    <>
      <PageBanner
        eyebrow="Artikel"
        title="Artikel"
        subtitle="Tulisan dan pemikiran seputar dakwah, pendidikan, dan keislaman."
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <PaginatedPosts items={items} />
            </div>
            <Sidebar terpopuler={terpopuler} />
          </div>
        </div>
      </section>
    </>
  );
}
