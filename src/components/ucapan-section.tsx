import { listUcapan } from "@/lib/db";
import Reveal from "@/components/reveal";
import { uploadVariant } from "@/lib/img";

// Bagian "Ucapan & Pengumuman" pada beranda. Konten dipisah jadi dua kelompok
// berdasarkan jenis-nya, dan judul kelompok hanya tampil bila kelompok itu ada:
//   - ada ucapan saja      -> "Pengumuman" tidak tampil
//   - ada pengumuman saja  -> "Ucapan" tidak tampil
//   - keduanya ada         -> keduanya tampil
//   - tidak ada sama sekali -> seluruh bagian tidak dirender.
function Card({ u }: { u: { id: number; judul: string; subjudul: string; tema: string; keterangan: string; pesan: string; gambar: string } }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-brand-mint bg-white shadow-sm">
      {u.gambar && (
        <div className="bg-brand-mist/60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={uploadVariant(u.gambar, 960)}
            alt={u.judul}
            className="mx-auto max-h-[480px] w-full object-contain"
          />
        </div>
      )}
      <div className="p-6 md:p-9">
        {u.tema && (
          <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-xs font-bold uppercase tracking-wide text-accent">
            {u.tema}
          </span>
        )}
        <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-brand-deeper md:text-3xl">
          {u.judul}
        </h3>
        {u.subjudul && (
          <p className="mt-2 text-base font-semibold text-brand md:text-lg">
            {u.subjudul}
          </p>
        )}
        {u.keterangan && (
          <p className="mt-2 text-sm font-medium text-zinc-500">
            {u.keterangan}
          </p>
        )}
        {u.pesan && (
          <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-600 md:text-base">
            {u.pesan}
          </p>
        )}
      </div>
    </article>
  );
}

function Group({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title: string;
  items: ReturnType<typeof listUcapan>;
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <Reveal className="text-center">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">
          {eyebrow}
        </span>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
          {title}
        </h2>
      </Reveal>
      <div className="mt-10 space-y-8">
        {items.map((u) => (
          <Reveal key={u.id}>
            <Card u={u} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function UcapanSection() {
  const items = listUcapan(true);
  if (items.length === 0) return null;

  const ucapan = items.filter((u) => u.jenis !== "pengumuman");
  const pengumuman = items.filter((u) => u.jenis === "pengumuman");

  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-6xl space-y-16 px-6">
        <Group
          eyebrow="Ucapan"
          title="Ucapan Selamat & Sukses"
          items={ucapan}
        />
        <Group
          eyebrow="Pengumuman"
          title="Pengumuman"
          items={pengumuman}
        />
      </div>
    </section>
  );
}
