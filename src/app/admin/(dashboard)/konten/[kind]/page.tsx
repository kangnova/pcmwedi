import { notFound, redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { getContent } from "@/lib/site-data";
import { CONTENT_KINDS } from "@/lib/content-config";
import ContentEditor, { type ContentRow } from "@/components/admin/content-editor";

export const dynamic = "force-dynamic";

function toRows(kind: string): ContentRow[] {
  return getContent(kind).map((r) => ({
    id: r.id,
    title: r.title,
    body: r.body,
    meta: r.meta,
    sort: r.sort,
  }));
}

export default async function KontenEditorPage({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = await params;
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");

  const def = CONTENT_KINDS[kind];
  if (!def) notFound();

  // Halaman "Hero Section" digabung dengan pengelola gambar slide-nya
  if (kind === "hero") {
    const slideDef = CONTENT_KINDS.heroslide;
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            Hero Section
          </h1>
          <p className="text-sm text-zinc-500">
            Atur teks, tombol, transparansi, dan gambar slide di bagian atas
            beranda. Perubahan langsung tampil di halaman publik.
          </p>
        </div>

        <ContentEditor kind="hero" def={def} items={toRows("hero")} />

        <div className="border-t border-zinc-200 pt-6">
          <h2 className="text-lg font-bold text-brand-deeper">
            Gambar Slide Hero
          </h2>
          <p className="mb-4 text-sm text-zinc-500">
            Upload / tambah gambar yang tampil sebagai latar hero. Boleh
            JPG/PNG/SVG.
          </p>
          <ContentEditor
            kind="heroslide"
            def={slideDef}
            items={toRows("heroslide")}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">
          {def.label}
        </h1>
        <p className="text-sm text-zinc-500">
          Kelola konten {def.label.toLowerCase()}. Perubahan langsung tampil di
          halaman publik.
        </p>
      </div>
      <ContentEditor kind={kind} def={def} items={toRows(kind)} />
    </div>
  );
}
