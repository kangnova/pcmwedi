import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { getUnitList, getCategories, listPostsByUnit } from "@/lib/site-data";
import { listMedia, uploadUrl } from "@/lib/db";
import UploadForm from "@/components/admin/upload-form";
import MediaManager, { type MediaItem } from "@/components/admin/media-manager";
import LogoUpdater from "@/components/admin/logo-updater";
import PostSubmitForm from "@/components/admin/post-submit-form";

export const dynamic = "force-dynamic";

export default async function LembagaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getUser();
  if (!user) redirect("/admin/login");

  const lembaga = getUnitList().find((m) => m.slug === slug);
  if (!lembaga) notFound();

  // Majelis user hanya boleh mengakses lembaganya sendiri
  if (user.role !== "admin" && user.majelis_slug !== slug) {
    redirect("/admin");
  }

  const media: MediaItem[] = listMedia(slug).map((m) => ({
    id: m.id,
    type: m.type,
    url: uploadUrl(m.filename),
    caption: m.caption,
    event: m.event,
    status: m.status,
    created_at: m.created_at,
  }));

  const majelisList = getUnitList().map((m) => ({ slug: m.slug, nama: m.nama }));
  const categories = {
    berita: getCategories("berita").map((c) => c.name),
    artikel: getCategories("artikel").map((c) => c.name),
    khutbah: getCategories("khutbah").map((c) => c.name),
    kultum: [],
  };
  const myPosts = listPostsByUnit(slug);
  const publicHref =
    lembaga.type === "prm"
      ? `/prm/${lembaga.slug}`
      : lembaga.type === "ortom"
        ? `/ortom/${lembaga.slug}`
        : `/majelis/${lembaga.slug}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            {lembaga.nama}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-zinc-500">
            {lembaga.deskripsi}
          </p>
        </div>
        <Link
          href={publicHref}
          className="rounded-lg border border-brand-mint bg-white px-3 py-2 text-xs font-semibold text-brand hover:bg-brand-mist"
        >
          Lihat halaman publik →
        </Link>
        <Link
          href={`/admin/lembaga/${lembaga.slug}/kamera`}
          className="rounded-lg bg-accent px-3 py-2 text-xs font-bold text-white hover:bg-accent-600"
        >
          📷 Ambil dari Kamera
        </Link>
        <Link
          href={`/admin/lembaga/${lembaga.slug}/pengurus`}
          className="rounded-lg border border-brand bg-white px-3 py-2 text-xs font-bold text-brand hover:bg-brand-mist"
        >
          👥 Pengurus
        </Link>
        {lembaga.type === "majelis" && (
          <Link
            href={`/admin/lembaga/${lembaga.slug}/tugas-program`}
            className="rounded-lg border border-brand bg-white px-3 py-2 text-xs font-bold text-brand hover:bg-brand-mist"
          >
            📝 Tugas & Program
          </Link>
        )}
        <Link
          href={`/admin/lembaga/${lembaga.slug}/program`}
          className="rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white hover:bg-brand-dark"
        >
          📋 Program Kerja
        </Link>
      </div>

      {user.role === "admin" && lembaga.type === "ortom" && (
        <LogoUpdater slug={lembaga.slug} currentLogo={lembaga.logo} />
      )}

      <UploadForm
        isAdmin={user.role === "admin"}
        majelisList={majelisList}
        ownSlug={user.majelis_slug}
      />

      <div>
        <h2 className="mb-3 text-lg font-bold text-brand-deeper">
          ✍️ Kirim Berita / Artikel / Khutbah / Kultum
        </h2>
        <PostSubmitForm categories={categories} />
      </div>

      {myPosts.length > 0 && (
        <div>
          <h2 className="mb-3 text-lg font-bold text-brand-deeper">
            Kiriman Saya ({myPosts.length})
          </h2>
          <div className="space-y-2">
            {myPosts.map((p) => {
              const statusLabel =
                p.status === "approved"
                  ? "Disetujui"
                  : p.status === "rejected"
                    ? "Ditolak"
                    : "Menunggu review";
              const statusCls =
                p.status === "approved"
                  ? "bg-green-50 text-green-700 ring-green-200"
                  : p.status === "rejected"
                    ? "bg-red-50 text-red-600 ring-red-200"
                    : "bg-amber-50 text-amber-700 ring-amber-200";
              const typeLabel =
                p.type === "berita"
                  ? "Berita"
                  : p.type === "artikel"
                    ? "Artikel"
                    : p.type === "khutbah"
                      ? "Khutbah"
                      : "Kultum";
              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-brand-deeper">
                      {p.judul}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {typeLabel} · {p.tanggal}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${statusCls}`}
                  >
                    {statusLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        ℹ️ Dokumentasi yang diunggah akan diperiksa dan diverifikasi oleh admin
        PCM Wedi terlebih dahulu. Hanya yang <b>disetujui</b> yang tampil di galeri
        website. Status setiap file tertera di bawah.
      </div>

      <div>
        <h2 className="mb-3 text-lg font-bold text-brand-deeper">
          Dokumentasi ({media.length})
        </h2>
        <MediaManager items={media} />
      </div>
    </div>
  );
}
