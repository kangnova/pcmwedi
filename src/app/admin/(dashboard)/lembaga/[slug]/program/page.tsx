import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { getUnitList } from "@/lib/site-data";
import { listPrograms } from "@/lib/db";
import ProgramManager, {
  type ProgramItem,
} from "@/components/admin/program-manager";

export const dynamic = "force-dynamic";

export default async function ProgramPage({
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

  const programs: ProgramItem[] = listPrograms(slug).map((p) => ({
    id: p.id,
    judul: p.judul,
    deskripsi: p.deskripsi,
    tahun: p.tahun,
    terealisasi: p.terealisasi,
    tanggal_pelaksanaan: p.tanggal_pelaksanaan,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            Program Kerja
          </h1>
          <p className="text-sm text-zinc-500">{lembaga.nama}</p>
        </div>
        <Link
          href={`/admin/lembaga/${slug}`}
          className="rounded-lg border border-brand-mint bg-white px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-mist"
        >
          ← Kembali
        </Link>
      </div>

      <ProgramManager majelisSlug={slug} programs={programs} />
    </div>
  );
}
