import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { getUnitList } from "@/lib/site-data";
import TugasProgramManager from "@/components/admin/tugas-program-manager";

export const dynamic = "force-dynamic";

export default async function TugasProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin" && user.majelis_slug !== slug) redirect("/admin");

  const lembaga = getUnitList().find((m) => m.slug === slug);
  // Tugas Pokok & Program hanya ada pada unit majelis/lembaga
  if (!lembaga || lembaga.type !== "majelis") notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            Tugas Pokok & Program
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

      <TugasProgramManager
        slug={slug}
        tugas={lembaga.tugas}
        program={lembaga.program}
      />
    </div>
  );
}
