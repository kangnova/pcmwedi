import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { listMedia, uploadUrl } from "@/lib/db";
import { getMajelisList } from "@/lib/site-data";
import GalleryManager, { type GalleryItem } from "@/components/admin/gallery-manager";
import GalleryUpload from "@/components/admin/gallery-upload";

export const dynamic = "force-dynamic";

export default async function GaleriPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");

  const majelisMap = new Map(getMajelisList().map((m) => [m.slug, m.nama]));

  const items: GalleryItem[] = listMedia().map((m) => ({
    id: m.id,
    majelis_slug: m.majelis_slug,
    majelis: majelisMap.get(m.majelis_slug) ?? "PCM Wedi",
    type: m.type,
    url: uploadUrl(m.filename),
    caption: m.caption,
    event: m.event,
    status: m.status,
    created_at: m.created_at,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">
          Kelola Galeri
        </h1>
        <p className="text-sm text-zinc-500">
          Buat album baru, unggah foto/video, edit keterangan, atau hapus.
          Album bisa milik majelis/lembaga maupun umum tingkat PCM Wedi.
        </p>
      </div>

      <GalleryUpload />

      <GalleryManager items={items} />
    </div>
  );
}
