import type { Metadata } from "next";
import PageBanner from "@/components/page-banner";
import PaginatedPosts, { type CardItem } from "@/components/paginated-posts";
import Sidebar, { type TerpopulerItem } from "@/components/sidebar";
import { getPosts } from "@/lib/site-data";
import { coverMode } from "@/lib/cover";
import { formatTanggal } from "@/lib/tanggal";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Khutbah Jum'at",
  description:
    "Kumpulan teks khutbah Jum'at dari Pimpinan Cabang Muhammadiyah Kecamatan Wedi.",
};

export default function KhutbahPage() {
  const rows = getPosts("khutbah", "approved");

  const items: CardItem[] = rows.map((p) => ({
    href: `/khutbah/${p.slug}`,
    tag: p.kategori,
    title: p.judul,
    meta: formatTanggal(p.tanggal),
    excerpt: p.ringkasan,
    gambar: p.gambar,
    coverMode: coverMode(p.gambar),
    author: p.penulis ?? undefined,
    authorJabatan: p.penulis_jabatan ?? undefined,
    pengirim: p.pengirim ?? undefined,
  }));

  const terpopuler: TerpopulerItem[] = [...rows]
    .sort((a, b) => b.populer - a.populer)
    .slice(0, 5)
    .map((p) => ({ href: `/khutbah/${p.slug}`, title: p.judul, meta: formatTanggal(p.tanggal) }));

  return (
    <>
      <PageBanner
        eyebrow="Khutbah Jum'at"
        title="Khutbah Jum'at"
        subtitle="Kumpulan teks khutbah Jum'at untuk para khatib dan jamaah."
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
