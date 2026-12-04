import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { getPosts, getCategories } from "@/lib/site-data";
import PostsEditor, { type PostItem } from "@/components/admin/posts-editor";

export const dynamic = "force-dynamic";

const TYPES = ["berita", "artikel", "khutbah", "kultum"];
const LABELS: Record<string, string> = {
  berita: "Berita",
  artikel: "Artikel",
  khutbah: "Khutbah Jum'at",
  kultum: "Kultum Ramadhan",
};

export default async function PostsEditorPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");
  if (!TYPES.includes(type)) notFound();

  const posts: PostItem[] = getPosts(type).map((p) => ({
    id: p.id,
    judul: p.judul,
    tanggal: p.tanggal,
    kategori: p.kategori,
    penulis: p.penulis,
    penulis_jabatan: p.penulis_jabatan,
    gambar: p.gambar,
    ringkasan: p.ringkasan,
    isi: p.isi,
    populer: p.populer,
    file: p.file,
    publish_at: p.publish_at,
  }));

  const categories = getCategories(type).map((c) => c.name);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">
          Kelola {LABELS[type]}
        </h1>
        <p className="text-sm text-zinc-500">
          Tambah, edit, atau hapus postingan. Perubahan langsung tampil di
          halaman publik.
        </p>
      </div>
      <PostsEditor type={type} posts={posts} categories={categories} />
    </div>
  );
}
