import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { getPosts } from "@/lib/site-data";
import StatsManager, {
  type StatItem,
  type StatTotals,
} from "@/components/admin/stats-manager";

export const dynamic = "force-dynamic";

const TYPE_LABEL: Record<string, string> = {
  berita: "Berita",
  artikel: "Artikel",
  khutbah: "Khutbah",
};

export default async function StatistikPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");

  const posts = getPosts();
  const total: StatTotals = { views: 0, shares: 0, copies: 0, likes: 0 };
  for (const p of posts) {
    total.views += p.views ?? 0;
    total.shares += p.shares ?? 0;
    total.copies += p.copies ?? 0;
    total.likes += p.likes ?? 0;
  }

  const items: StatItem[] = [...posts]
    .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
    .map((p) => ({
      id: p.id,
      type: TYPE_LABEL[p.type] ?? p.type,
      judul: p.judul,
      pengirim: p.pengirim,
      status: p.status,
      views: p.views ?? 0,
      shares: p.shares ?? 0,
      copies: p.copies ?? 0,
      likes: p.likes ?? 0,
    }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">
          Statistik Konten
        </h1>
        <p className="text-sm text-zinc-500">
          Jumlah pengunjung, dibagikan, dan salin tautan untuk setiap berita,
          artikel, dan khutbah. Diurutkan dari yang paling banyak dikunjungi.
        </p>
      </div>

      <StatsManager items={items} total={total} />
    </div>
  );
}
