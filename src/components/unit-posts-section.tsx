import { listPostsByUnit } from "@/lib/site-data";
import { KULTUM_AKTIF } from "@/lib/kultum-flag";
import UnitPostsTabs from "@/components/unit-posts-tabs";

// Section postingan (berita/artikel/khutbah/kultum) milik satu unit,
// dipisah per jenis lewat tab. Hanya menampilkan kiriman yang SUDAH disetujui.
export default function UnitPostsSection({ slug }: { slug: string }) {
  const posts = listPostsByUnit(slug).filter((p) => p.status === "approved");
  if (posts.length === 0) return null;

  // Map ke objek literal (bukan baris node:sqlite null-prototype) untuk client.
  const plain = posts.map((p) => ({
    id: p.id,
    type: p.type,
    slug: p.slug,
    judul: p.judul,
    tanggal: p.tanggal,
    ringkasan: p.ringkasan,
  }));

  return (
    <div className="mt-10">
      <h2 className="text-lg font-bold text-brand-deeper">
        Kabar &amp; Khazanah
      </h2>
      <div className="mt-4">
        <UnitPostsTabs posts={plain} kultumActive={KULTUM_AKTIF} />
      </div>
    </div>
  );
}
