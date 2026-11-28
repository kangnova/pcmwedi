import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { getContent, parseMeta } from "@/lib/site-data";
import { db } from "@/lib/db";
import LembagaManager, { type LembagaUnit } from "@/components/admin/lembaga-manager";

export const dynamic = "force-dynamic";

export default async function LembagaListPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");

  // total file dokumentasi per unit
  const counts = db
    .prepare("SELECT majelis_slug, COUNT(*) AS c FROM media GROUP BY majelis_slug")
    .all() as { majelis_slug: string; c: number }[];
  const countMap = new Map(counts.map((r) => [r.majelis_slug, r.c]));

  // jumlah event/kategori dokumentasi per unit (NULL/'' dianggap satu "umum")
  const events = db
    .prepare(
      "SELECT majelis_slug, COUNT(DISTINCT COALESCE(NULLIF(event,''),'umum')) AS c FROM media GROUP BY majelis_slug",
    )
    .all() as { majelis_slug: string; c: number }[];
  const eventMap = new Map(events.map((r) => [r.majelis_slug, r.c]));

  // jumlah kiriman postingan per unit per tipe
  const postRows = db
    .prepare(
      "SELECT unit_slug, type, COUNT(*) AS c FROM posts WHERE unit_slug IS NOT NULL GROUP BY unit_slug, type",
    )
    .all() as { unit_slug: string; type: string; c: number }[];
  const postMap = new Map<
    string,
    { berita: number; artikel: number; khutbah: number; kultum: number }
  >();
  for (const r of postRows) {
    const cur = postMap.get(r.unit_slug) ?? {
      berita: 0,
      artikel: 0,
      khutbah: 0,
      kultum: 0,
    };
    if (r.type === "berita") cur.berita = r.c;
    else if (r.type === "artikel") cur.artikel = r.c;
    else if (r.type === "khutbah") cur.khutbah = r.c;
    else if (r.type === "kultum") cur.kultum = r.c;
    postMap.set(r.unit_slug, cur);
  }

  const units: LembagaUnit[] = (["majelis", "prm", "ortom"] as const).flatMap(
    (type) =>
      getContent(type).map((r) => {
        const slug = r.slug ?? "";
        return {
          id: r.id,
          type,
          slug,
          nama: r.title,
          deskripsi: r.body,
          sort: r.sort,
          count: countMap.get(slug) ?? 0,
          eventCount: eventMap.get(slug) ?? 0,
          posts: postMap.get(slug) ?? {
            berita: 0,
            artikel: 0,
            khutbah: 0,
            kultum: 0,
          },
          meta: parseMeta(r.meta),
        };
      }),
  );

  return <LembagaManager units={units} />;
}
