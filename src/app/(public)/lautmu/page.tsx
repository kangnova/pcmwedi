import type { Metadata } from "next";
import Reveal from "@/components/reveal";
import LautmuForm from "@/components/lautmu-form";
import LautmuGallery from "@/components/lautmu-gallery";
import { CALL_CENTER, EMERGENCY_PHONE, WA_PESAN_UMUM, waLink } from "@/lib/lautmu";
import { listJadwalPublik, listDokumentasi, getLautmuKonten } from "@/lib/db";
import { uploadVariant } from "@/lib/img";

export const metadata: Metadata = {
  title: "LAUTMU 1912 — Layanan Umat Muhammadiyah Wedi",
  description:
    "Layanan antar jemput pasien, pasien dhuafa, dan jenazah untuk warga Kecamatan Wedi dan sekitarnya. Di bawah naungan PCM Wedi Klaten.",
};

// Jadwal harus selalu segar (bukan hasil build) — paksa render dinamis.
export const dynamic = "force-dynamic";

const HARI_NAMA = [
  "Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu",
];

function formatJadwalTanggal(iso: string): string {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return `${HARI_NAMA[date.getDay()]}, ${d}/${m}/${y}`;
}

// Link tel: normalisasi nomor (hapus tanda hubung/spasi, pastikan awalan 62).
function telHref(no: string): string {
  return `tel:+62${no.replace(/^0/, "").replace(/[^0-9]/g, "")}`;
}

export default function LautmuPage() {
  const jadwal = listJadwalPublik();
  const dokumentasi = listDokumentasi();
  const konten = getLautmuKonten();

  const { hero, layanan, tentang, armada, brosur, galeri, permohonan, syarat, kontak, dukung } =
    konten;
  const emergencyNo = kontak.emergency_no || EMERGENCY_PHONE;
  const callCenter = kontak.callcenter_no || CALL_CENTER;

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-lautmu-deeper via-lautmu-dark to-lautmu text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
          <Reveal>
            {hero.logo && (
              <span className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-lg ring-4 ring-white/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={hero.logo}
                  alt="Logo LAUTMU 1912 Wedi"
                  className="h-full w-full object-contain"
                />
              </span>
            )}
            {hero.eyebrow && (
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.3em] text-white/80">
                {hero.eyebrow}
              </p>
            )}
            <h1 className="mt-3 text-5xl font-extrabold tracking-tight md:text-7xl">
              {hero.title}
            </h1>
            {hero.subtitle && (
              <p className="mt-1 text-sm font-semibold uppercase tracking-[0.25em] text-lautmu-soft">
                {hero.subtitle}
              </p>
            )}
            {hero.desc && (
              <p className="mx-auto mt-4 max-w-2xl text-white/85 md:text-xl">
                {hero.desc}
              </p>
            )}
          </Reveal>

          <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#form"
              className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-lautmu shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-lautmu-mist"
            >
              {hero.btn1}
            </a>
            <a
              href={telHref(emergencyNo)}
              className="rounded-full bg-lautmu-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-red-700"
            >
              {hero.btn2} — {emergencyNo}
            </a>
          </Reveal>

          {hero.footnote && (
            <p className="mt-6 text-xs text-white/60">{hero.footnote}</p>
          )}
        </div>
      </section>

      {/* ===== JADWAL / AGENDA ===== */}
      <section id="jadwal" className="bg-lautmu-mist py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu">
              Agenda Layanan
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lautmu-navy md:text-4xl">
              Jadwal Antar Jemput
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-600">
              Jadwal layanan LAUTMU Wedi yang akan datang.
            </p>
          </Reveal>

          {jadwal.length === 0 ? (
            <Reveal className="mt-10">
              <div className="rounded-3xl border border-dashed border-lautmu-soft bg-white p-10 text-center">
                <p className="text-3xl">🚑</p>
                <p className="mt-3 text-sm font-semibold text-zinc-500">
                  Belum ada jadwal layanan mendatang.
                </p>
              </div>
            </Reveal>
          ) : (
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {jadwal.map((j) => (
                <Reveal key={j.id}>
                  <div className="h-full rounded-2xl border border-lautmu-soft bg-white p-6 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex rounded-full bg-lautmu px-3 py-1 text-xs font-bold text-white">
                        {j.layanan}
                      </span>
                      <span className="text-xs font-semibold text-lautmu">
                        📅 {formatJadwalTanggal(j.jadwal_tanggal)} · {j.jadwal_waktu} WIB
                      </span>
                    </div>
                    <div className="mt-4 space-y-1 text-sm text-zinc-600">
                      <p>
                        <span className="font-semibold text-lautmu-navy">
                          📍 Jemput:
                        </span>{" "}
                        {j.lokasi_jemput}
                      </p>
                      <p>
                        <span className="font-semibold text-lautmu-navy">
                          🏁 Tujuan:
                        </span>{" "}
                        {j.tujuan}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== MELAYANI / LAYANAN KAMI ===== */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu">
              {layanan.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lautmu-navy md:text-4xl">
              {layanan.title}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {layanan.items.map((x) => (
              <Reveal key={x.t}>
                <div className="h-full rounded-2xl border border-lautmu-soft bg-lautmu-mist p-8 shadow-sm">
                  <span className="text-3xl">{x.icon}</span>
                  <h3 className="mt-3 text-xl font-extrabold text-lautmu-navy">
                    {x.t}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {x.d}
                  </p>
                  {x.nomor && (
                    <a
                      href={telHref(x.nomor)}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-lautmu-red transition-colors hover:bg-red-100"
                    >
                      ☎ {x.nomor} (Driver)
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TENTANG ===== */}
      <section className="bg-lautmu-mist py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu">
              {tentang.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lautmu-navy md:text-4xl">
              {tentang.title}
            </h2>
          </Reveal>
          <Reveal className="mt-8 space-y-4 text-zinc-600 md:text-lg">
            {tentang.paragraf.split("\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
          {tentang.items.length > 0 && (
            <Reveal className="mt-8 grid gap-4 sm:grid-cols-3">
              {tentang.items.map((a) => (
                <div
                  key={a.nama}
                  className="rounded-2xl border border-lautmu-soft bg-white p-6 text-center shadow-sm"
                >
                  <p className="text-lg font-bold text-lautmu">{a.nama}</p>
                  <p className="mt-2 text-sm text-zinc-600">{a.ket}</p>
                </div>
              ))}
            </Reveal>
          )}
        </div>
      </section>

      {/* ===== ARMADA / DOKUMENTASI ARMADA ===== */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu">
              {armada.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lautmu-navy md:text-4xl">
              {armada.title}
            </h2>
          </Reveal>
          {armada.items.length > 0 && (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {armada.items.map((f) => (
                <Reveal key={f.src}>
                  <a href={f.src} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={uploadVariant(f.src, 960)}
                      alt={f.alt}
                      className="aspect-[4/3] w-full rounded-2xl object-cover shadow-sm transition-transform hover:scale-[1.02]"
                    />
                  </a>
                </Reveal>
              ))}
            </div>
          )}

          {/* Brosur */}
          {brosur.gambar && (
            <Reveal className="mt-14">
              <div className="grid items-center gap-8 rounded-3xl border border-lautmu-soft bg-lautmu-mist p-8 shadow-sm md:grid-cols-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu">
                    {brosur.eyebrow}
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold text-lautmu-navy">
                    {brosur.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {brosur.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={brosur.gambar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-lautmu px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-lautmu/25 transition-all hover:-translate-y-0.5 hover:bg-lautmu-600"
                    >
                      Lihat Ukuran Penuh
                    </a>
                    <a
                      href={brosur.gambar}
                      download
                      className="rounded-full border border-lautmu/30 px-5 py-2.5 text-sm font-semibold text-lautmu hover:bg-white"
                    >
                      Unduh Brosur
                    </a>
                  </div>
                </div>
                <a
                  href={brosur.gambar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-zinc-200 shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={uploadVariant(brosur.gambar, 960)}
                    alt="Brosur LAUTMU Wedi"
                    className="mx-auto h-auto max-h-[420px] w-auto object-contain"
                  />
                </a>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ===== GALERI DOKUMENTASI (BUKTI AKSI) ===== */}
      <LautmuGallery
        doks={dokumentasi}
        eyebrow={galeri.eyebrow}
        desc={galeri.desc}
      />

      {/* ===== FORM PERMOHONAN ===== */}
      <section id="form" className="bg-lautmu-mist py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu">
              {permohonan.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lautmu-navy md:text-4xl">
              {permohonan.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-600">
              {permohonan.desc}
            </p>
            <p className="mx-auto mt-4 max-w-xl rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-lautmu-red">
              🚨 Kondisi darurat? Langsung hubungi Driver {emergencyNo}
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <div className="rounded-3xl border border-lautmu-soft bg-white p-6 shadow-sm md:p-10">
              <LautmuForm
                operatorWa={permohonan.operator_wa}
                callCenter={callCenter}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== SYARAT & KETENTUAN ===== */}
      <section className="bg-lautmu-navy py-20 text-white md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu-soft">
              {syarat.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              {syarat.title}
            </h2>
          </Reveal>

          {syarat.warning && (
            <Reveal className="mt-8 rounded-2xl border border-lautmu-red/50 bg-lautmu-red/10 p-6 text-center">
              <p className="text-base font-bold text-white md:text-lg">
                {syarat.warning}
              </p>
            </Reveal>
          )}

          <Reveal className="mt-8 space-y-4">
            {syarat.items.map((s, i) => (
              <div key={i} className="flex gap-4 rounded-2xl bg-white/5 p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-lautmu-navy">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-white/80">{s}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== KONTAK / CALL CENTER ===== */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu">
              {kontak.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lautmu-navy md:text-4xl">
              {kontak.title}
            </h2>
          </Reveal>

          <Reveal className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border-2 border-red-200 bg-red-50 p-8 text-center">
              <p className="text-sm font-bold text-lautmu-red">{kontak.emergency_label}</p>
              <a
                href={telHref(emergencyNo)}
                className="mt-2 block text-2xl font-extrabold tracking-tight text-lautmu-red md:text-3xl"
              >
                {emergencyNo}
              </a>
            </div>
            <div className="rounded-3xl border border-lautmu-soft bg-lautmu-mist p-8 text-center shadow-sm">
              <p className="text-sm font-semibold text-zinc-500">{kontak.callcenter_label}</p>
              <a
                href={waLink(callCenter, WA_PESAN_UMUM)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-2xl font-extrabold tracking-tight text-lautmu transition-colors hover:text-lautmu-600 md:text-3xl"
              >
                {callCenter}
              </a>
            </div>
          </Reveal>

          {kontak.items.length > 0 && (
            <Reveal className="mt-8">
              <div className="grid gap-4 sm:grid-cols-3">
                {kontak.items.map((k) => (
                  <a
                    key={k.nama}
                    href={waLink(k.no, WA_PESAN_UMUM)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl border border-lautmu-soft bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-lautmu"
                  >
                    <p className="text-base font-bold text-lautmu-navy">
                      {k.nama}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-lautmu">{k.no}</p>
                  </a>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ===== INFAK / QRIS ===== */}
      <section className="bg-lautmu-mist py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu">
              {dukung.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lautmu-navy md:text-4xl">
              {dukung.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-600">{dukung.desc}</p>
          </Reveal>

          {dukung.qris && (
            <Reveal className="mt-8 flex flex-col items-center">
              <div className="rounded-3xl border border-lautmu-soft bg-white p-6 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={uploadVariant(dukung.qris, 640)}
                  alt="QRIS Infak & Donasi LAUTMU Wedi"
                  className="mx-auto h-auto w-64 rounded-xl object-contain"
                />
                <p className="mt-4 text-center text-sm font-bold text-lautmu-navy">
                  {dukung.caption}
                </p>
                <p className="mt-1 text-center text-xs text-zinc-500">
                  {dukung.caption2}
                </p>
              </div>
              <a
                href={dukung.qris}
                download
                className="mt-5 rounded-full border border-lautmu/30 px-6 py-3 text-sm font-semibold text-lautmu transition-colors hover:bg-white"
              >
                Unduh Gambar QRIS
              </a>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
