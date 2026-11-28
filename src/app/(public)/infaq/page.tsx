import type { Metadata } from "next";
import Reveal from "@/components/reveal";
import ShareButtons from "@/components/share-buttons";
import InfaqCard, { type InfaqCardData } from "@/components/infaq-card";
import { listInfaq } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Infaq & Sedekah",
  description:
    "Salurkan infaq dan sedekah Bapak/Ibu untuk memajukan pendidikan Muhammadiyah — ngurip-urip sekolah dan madrasah milik PCM Wedi, Klaten.",
};

export default function InfaqPage() {
  const rows = listInfaq(true);

  // Kelompokkan per jenis (Infaq / Shodaqoh / Zakat / ...), jaga urutan tampil.
  const ordered: { jenis: string; items: InfaqCardData[] }[] = [];
  const seen = new Map<string, InfaqCardData[]>();
  for (const r of rows) {
    const jenis = r.jenis.trim() || "Infaq";
    if (!seen.has(jenis)) {
      const arr: InfaqCardData[] = [];
      seen.set(jenis, arr);
      ordered.push({ jenis, items: arr });
    }
    seen.get(jenis)!.push({
      id: r.id,
      nama: r.nama,
      metode: r.metode,
      bank: r.bank,
      no_rekening: r.no_rekening,
      atas_nama: r.atas_nama,
      no_wa: r.no_wa,
      qris: r.qris,
      catatan: r.catatan,
    });
  }

  return (
    <>
      {/* ===== BANNER ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            Infaq / Sedekah Berkemajuan
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            Memajukan Pendidikan Muhammadiyah
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-white/80 md:text-lg">
            Ngurip-urip sekolah &amp; madrasah milik PCM Wedi. Infaq dan sedekah
            Bapak-bapak, Ibu-ibu, Mas-mas, Mbak-mbak, dan Adik-adik semua dapat
            disalurkan melalui saluran berikut.
          </p>
        </div>
      </section>

      {/* ===== SALURAN DONASI ===== */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
              Saluran Donasi
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
              Salurkan Infaq Anda
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-zinc-600">
              Pilih salah satu saluran di bawah ini. Setelah transfer, kirim
              konfirmasi ke nomor WhatsApp yang tertera agar donasi tercatat.
            </p>
          </Reveal>

          {ordered.length === 0 ? (
            <Reveal className="mt-12">
              <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-400">
                Saluran donasi sedang disiapkan. Silakan hubungi sekretariat
                PCM Wedi untuk informasi lebih lanjut.
              </p>
            </Reveal>
          ) : (
            ordered.map((g) => (
              <div key={g.jenis} className="mt-14">
                <Reveal>
                  <h3 className="flex items-center gap-3 text-lg font-bold text-brand-deeper">
                    <span className="h-6 w-1.5 rounded-full bg-accent" />
                    {g.jenis}
                  </h3>
                </Reveal>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((item) => (
                    <Reveal key={item.id}>
                      <InfaqCard item={item} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))
          )}

          {/* ===== BAGIKAN ===== */}
          <Reveal className="mt-16 rounded-2xl border border-brand-mint bg-white p-8 text-center shadow-sm">
            <h3 className="text-lg font-bold text-brand-deeper">
              Ajak Sesama untuk Ikut Berdonasi
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-600">
              Bagikan halaman ini ke grup WhatsApp, status, atau media sosial
              agar semakin banyak yang tergerak membantu pendidikan
              Muhammadiyah di Wedi.
            </p>
            <div className="mt-5 flex justify-center">
              <ShareButtons title="Infaq & Sedekah — Memajukan Pendidikan Muhammadiyah PCM Wedi" />
            </div>
          </Reveal>

          <Reveal className="mt-10 text-center">
            <p className="text-sm text-zinc-500">
              Matur nuwun 🙏 · Jazakumullahu khairan katsira
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Majelis Dikdasmen &amp; PNF — PCM Wedi
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
