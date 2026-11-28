import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { listMedia, uploadUrl } from "@/lib/db";
import { getUnitList, getUnitCategory, getPosts } from "@/lib/site-data";
import { postBodyHtml, parseKhutbah, khutbahSectionHtml } from "@/lib/post-html";
import DocumentationReview, {
  type ReviewGroup,
} from "@/components/admin/documentation-review";
import PostsReview, {
  type ReviewPost,
} from "@/components/admin/posts-review";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role === "lautmu") redirect("/admin/lautmu");
  if (user.role === "pimpinan") redirect("/admin/pimpinan");
  if (user.role !== "admin") redirect(`/admin/lembaga/${user.majelis_slug}`);

  const media = listMedia();

  const pending = media.filter((m) => m.status === "pending").length;
  const approved = media.filter((m) => m.status === "approved").length;
  const rejected = media.filter((m) => m.status === "rejected").length;
  const totalUnits = getUnitList().length;
  const unitsSubmitted = new Set(media.map((m) => m.majelis_slug)).size;

  // Kelompokkan dokumentasi per (unit, kegiatan) untuk statistik & verifikasi.
  const groupMap = new Map<string, ReviewGroup>();
  for (const m of media) {
    const key = `${m.majelis_slug}::${m.event ?? ""}`;
    let g = groupMap.get(key);
    if (!g) {
      const info = getUnitList().find((u) => u.slug === m.majelis_slug);
      g = {
        key,
        unit_slug: m.majelis_slug,
        unit:
          info?.nama ??
          (m.majelis_slug === "umum" ? "Umum (PCM Wedi)" : m.majelis_slug),
        category:
          m.majelis_slug === "umum"
            ? "umum"
            : (getUnitCategory(m.majelis_slug) as string),
        event: m.event,
        total: 0,
        pending: 0,
        approved: 0,
        rejected: 0,
        created_at: m.created_at,
        files: [],
      };
      groupMap.set(key, g);
    }
    g.total += 1;
    if (m.status === "pending") g.pending += 1;
    else if (m.status === "approved") g.approved += 1;
    else g.rejected += 1;
    if (m.created_at > g.created_at) g.created_at = m.created_at;
    g.files.push({
      id: m.id,
      type: m.type,
      url: uploadUrl(m.filename),
      name: m.original_name ?? m.filename.split("/").pop() ?? m.filename,
      caption: m.caption,
      status: m.status,
    });
  }
  const groups = [...groupMap.values()].sort((a, b) =>
    b.created_at.localeCompare(a.created_at),
  );

  // Postingan (berita/artikel/khutbah) — antrian review + statistik per jenis.
  const allPosts = getPosts();
  const reviewPosts: ReviewPost[] = allPosts.map((p) => {
    const bodyHtml =
      p.type === "khutbah" || p.type === "kultum"
        ? parseKhutbah(p.isi)
            .map((b) => khutbahSectionHtml(b.isi))
            .join("<hr class='my-3 border-brand-mint' />")
        : postBodyHtml(p.isi);
    return {
      id: p.id,
      type: p.type,
      judul: p.judul,
      tanggal: p.tanggal,
      kategori: p.kategori,
      pengirim: p.pengirim,
      status: p.status as ReviewPost["status"],
      ringkasan: p.ringkasan,
      bodyHtml,
    };
  });

  const postTypes = ["berita", "artikel", "khutbah", "kultum"] as const;
  const postStats = postTypes.map((t) => {
    const rows = allPosts.filter((p) => p.type === t);
    return {
      type: t,
      label: t === "berita" ? "Berita" : t === "artikel" ? "Artikel" : t === "khutbah" ? "Khutbah" : "Kultum",
      pending: rows.filter((r) => r.status === "pending").length,
      approved: rows.filter((r) => r.status === "approved").length,
      rejected: rows.filter((r) => r.status === "rejected").length,
      total: rows.length,
    };
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">
          Dashboard Admin
        </h1>
        <p className="text-sm text-zinc-500">
          Verifikasi dokumentasi yang dikirim majelis, lembaga, PRM, dan ortom.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Menunggu Verifikasi", value: pending, cls: "text-amber-600" },
          { label: "Disetujui & Tayang", value: approved, cls: "text-green-600" },
          { label: "Ditolak", value: rejected, cls: "text-red-600" },
          { label: "Total File", value: media.length, cls: "text-brand" },
          { label: "Unit Pengirim", value: unitsSubmitted, cls: "text-brand" },
          { label: "Total Unit", value: totalUnits, cls: "text-brand" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-brand-mint bg-white p-6 shadow-sm"
          >
            <span className={`block text-3xl font-extrabold ${s.cls}`}>
              {s.value}
            </span>
            <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-bold text-brand-deeper">
          Verifikasi Dokumentasi
        </h2>
        <p className="mb-4 text-sm text-zinc-500">
          Dokumentasi yang disetujui akan tampil di galeri website; yang ditolak
          tidak ditampilkan. Anda juga bisa menghapusnya permanen.
        </p>
        <DocumentationReview groups={groups} />
      </div>

      <div>
        <h2 className="text-lg font-bold text-brand-deeper">
          Verifikasi Berita / Artikel / Khutbah
        </h2>
        <p className="mb-4 text-sm text-zinc-500">
          Postingan kiriman majelis, lembaga, PRM, dan ortom. Periksa isinya
          dulu, lalu setujui untuk menayangkan atau tolak.
        </p>
        <div className="mb-4 grid gap-4 sm:grid-cols-3">
          {postStats.map((s) => (
            <div
              key={s.type}
              className="rounded-2xl border border-brand-mint bg-white p-4 shadow-sm"
            >
              <p className="text-sm font-bold text-brand-deeper">{s.label}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                <span className="font-semibold text-amber-600">
                  Menunggu: {s.pending}
                </span>
                <span className="font-semibold text-green-600">
                  Disetujui: {s.approved}
                </span>
                <span className="font-semibold text-red-600">
                  Ditolak: {s.rejected}
                </span>
                <span className="text-zinc-400">Total: {s.total}</span>
              </div>
            </div>
          ))}
        </div>
        <PostsReview posts={reviewPosts} />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/lembaga"
          className="rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
        >
          Kelola Dokumentasi Lembaga
        </Link>
        <Link
          href="/admin/galeri"
          className="rounded-xl border border-brand-mint bg-white px-5 py-3 text-sm font-bold text-brand-deeper transition-colors hover:bg-brand-mist"
        >
          Kelola Galeri
        </Link>
        <Link
          href="/admin/pengguna"
          className="rounded-xl border border-brand-mint bg-white px-5 py-3 text-sm font-bold text-brand-deeper transition-colors hover:bg-brand-mist"
        >
          Kelola Pengguna
        </Link>
      </div>
    </div>
  );
}
