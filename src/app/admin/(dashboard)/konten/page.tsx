import { redirect } from "next/navigation";
import Link from "next/link";
import { getUser } from "@/lib/auth";
import { CONTENT_KINDS } from "@/lib/content-config";

export const dynamic = "force-dynamic";

// Jenis konten yang termasuk bagian "Profil" (halaman publik /profil).
const PROFIL_KINDS = ["sejarah", "visimisi", "identitas", "dokumen", "struktur", "pilar"];

const POST_TYPES = [
  { type: "berita", label: "Berita", kategoriLabel: "Kelola Kategori Berita" },
  { type: "artikel", label: "Artikel", kategoriLabel: "Kelola Kategori Artikel" },
  { type: "khutbah", label: "Khutbah Jum'at", kategoriLabel: "Kelola Kategori Khutbah" },
  { type: "kultum", label: "Kultum Ramadhan", kategoriLabel: "Kelola Kategori Kultum" },
];

function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-brand-deeper">{title}</h2>
      <p className="text-sm text-zinc-500">{desc}</p>
    </div>
  );
}

function LinkCard({
  href,
  title,
  subtitle,
}: {
  href: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-2xl border border-brand-mint bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="block text-sm font-bold text-brand-deeper">{title}</span>
      {subtitle && (
        <span className="mt-0.5 block text-xs text-zinc-500">{subtitle}</span>
      )}
    </Link>
  );
}

export default async function KontenIndexPage() {
  const user = await getUser();
  if (!user) redirect("/admin/login");
  if (user.role !== "admin") redirect("/admin");

  const profilDefs = PROFIL_KINDS.map((k) => ({ key: k, def: CONTENT_KINDS[k] })).filter(
    (x) => x.def,
  );
  const otherDefs = Object.entries(CONTENT_KINDS).filter(
    ([k, v]) => !v.hidden && !PROFIL_KINDS.includes(k),
  );

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-extrabold text-brand-deeper">Kelola Konten</h1>
        <p className="text-sm text-zinc-500">
          Konten dikelompokkan menjadi Profil, Berita, Artikel, dan Khutbah.
          Kategori setiap postingan dikelola secara dinamis.
        </p>
      </div>

      <section className="space-y-3">
        <SectionHeader
          title="Profil"
          desc="Halaman publik /profil: sejarah, visi misi, identitas, dokumen, struktur pengurus, dan pilar dakwah."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {profilDefs.map(({ key, def }) => (
            <LinkCard key={key} href={`/admin/konten/${key}`} title={def.label} />
          ))}
        </div>
      </section>

      {POST_TYPES.map((p) => (
        <section key={p.type} className="space-y-3">
          <SectionHeader
            title={p.label}
            desc={`Kelola postingan dan kategori ${p.label.toLowerCase()}.`}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <LinkCard
              href={`/admin/posts/${p.type}`}
              title={`Kelola ${p.label}`}
              subtitle="Tambah, edit, hapus postingan"
            />
            <LinkCard
              href={`/admin/konten/kategori/${p.type}`}
              title={p.kategoriLabel}
              subtitle="Atur pilihan kategori di form"
            />
          </div>
        </section>
      ))}

      <section className="space-y-3">
        <SectionHeader
          title="Bagian Halaman Lainnya"
          desc="Bagian lain yang tampil di beranda dan halaman publik."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {otherDefs.map(([key, v]) => (
            <LinkCard key={key} href={`/admin/konten/${key}`} title={v.label} />
          ))}
        </div>
      </section>
    </div>
  );
}
