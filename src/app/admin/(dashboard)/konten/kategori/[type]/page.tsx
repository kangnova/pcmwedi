import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { getCategories } from "@/lib/site-data";
import CategoryManager from "@/components/admin/category-manager";

export const dynamic = "force-dynamic";

const TYPES = ["berita", "artikel", "khutbah", "kultum"];
const LABELS: Record<string, string> = {
  berita: "Berita",
  artikel: "Artikel",
  khutbah: "Khutbah Jum'at",
  kultum: "Kultum Ramadhan",
};

export default async function KategoriPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");
  if (!TYPES.includes(type)) notFound();

  const categories = getCategories(type).map((c) => ({ id: c.id, name: c.name }));

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 text-sm">
          <Link href="/admin/konten" className="font-semibold text-brand hover:underline">
            ← Kembali ke Kelola Konten
          </Link>
        </div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">
          Kelola Kategori {LABELS[type]}
        </h1>
        <p className="text-sm text-zinc-500">
          Atur daftar kategori yang muncul sebagai pilihan pada form {LABELS[type].toLowerCase()}.
        </p>
      </div>
      <CategoryManager type={type} label={LABELS[type]} categories={categories} />
    </div>
  );
}
