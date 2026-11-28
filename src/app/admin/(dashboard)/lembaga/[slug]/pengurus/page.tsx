import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { getUnitList } from "@/lib/site-data";
import { listPengurus } from "@/lib/db";
import { getPengurusTemplate } from "@/lib/pengurus-template";
import PengurusManager, {
  type PengurusItem,
} from "@/components/admin/pengurus-manager";

export const dynamic = "force-dynamic";

export default async function PengurusPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin" && user.majelis_slug !== slug) redirect("/admin");

  const lembaga = getUnitList().find((m) => m.slug === slug);
  if (!lembaga) notFound();

  const pengurus: PengurusItem[] = listPengurus(slug).map((p) => ({
    id: p.id,
    nama: p.nama,
    jabatan: p.jabatan,
  }));

  const templateJabatan = getPengurusTemplate(slug).map((r) => r.jabatan);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            Susunan Pengurus
          </h1>
          <p className="text-sm text-zinc-500">{lembaga.nama}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`/api/pengurus/template?unit=${slug}`}
            className="rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            ⬇ Template Excel
          </a>
          <Link
            href={`/admin/lembaga/${slug}`}
            className="rounded-lg border border-brand-mint bg-white px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-mist"
          >
            ← Kembali
          </Link>
        </div>
      </div>

      <PengurusManager
        unitSlug={slug}
        pengurus={pengurus}
        templateJabatan={templateJabatan}
      />
    </div>
  );
}
