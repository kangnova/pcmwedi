import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMajelisList } from "@/lib/site-data";
import { listPrograms, listPengurus, listMedia, uploadUrl } from "@/lib/db";
import { formatTanggal } from "@/lib/format";
import Reveal from "@/components/reveal";
import LazismuGallery, { type LazismuPhoto } from "@/components/lazismu-gallery";
import LazismuPilarCarousel from "@/components/lazismu-pilar-carousel";

export const dynamic = "force-dynamic";

const SLUG = "lazismu";

// QRIS Lazismu: tampil otomatis bila file ada di public/lazismu/qris.{png,jpg,jpeg,webp}
const QRIS_DIR = path.join(process.cwd(), "public", "lazismu");
const QRIS_EXTS = ["png", "jpg", "jpeg", "webp"];
function findQris(): string | null {
  for (const ext of QRIS_EXTS) {
    if (fs.existsSync(path.join(QRIS_DIR, `qris.${ext}`))) {
      return `/lazismu/qris.${ext}`;
    }
  }
  return null;
}

export async function generateMetadata(): Promise<Metadata> {
  const m = getMajelisList().find((x) => x.slug === SLUG);
  if (!m) return { title: "Tidak ditemukan" };
  return {
    title: "Lazismu Wedi — Lembaga Amil Zakat, Infaq & Shadaqah",
    description:
      "Menghimpun dan menyalurkan zakat, infaq, dan sedekah secara amanah, transparan, dan profesional untuk kebaikan & kemanusiaan di Kecamatan Wedi dan sekitarnya. Memberi untuk negeri.",
    alternates: { canonical: "/majelis/lazismu" },
  };
}

const PILAR = [
  { icon: "📚", nama: "Pilar Pendidikan", desc: "Beasiswa & bantuan pendidikan bagi pelajar kurang mampu." },
  { icon: "🏥", nama: "Pilar Kesehatan", desc: "Layanan kesehatan & santunan bagi warga yang sakit." },
  { icon: "🌱", nama: "Pilar Ekonomi", desc: "Pemberdayaan ekonomi & modal usaha mustahik." },
  { icon: "🕌", nama: "Pilar Dakwah", desc: "Dukungan dakwah & penguatan syiar persyarikatan." },
  { icon: "🤝", nama: "Pilar Sosial Kemanusiaan", desc: "Bantuan bencana, bedah rumah & aksi kemanusiaan." },
];

function roleOf(jabatan: string): "ketua" | "sekretaris" | "bendahara" | "lainnya" {
  const j = jabatan.toLowerCase();
  if (/wakil|wk ketua|wkl/.test(j)) return "lainnya";
  if (j.startsWith("ketua")) return "ketua";
  if (j.startsWith("sekretaris")) return "sekretaris";
  if (j.startsWith("bendahara")) return "bendahara";
  return "lainnya";
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-4 w-4 shrink-0 text-lazismu"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mx-auto h-8 w-8 text-lazismu"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-3.9 3.6-6 8-6s8 2.1 8 6" />
    </svg>
  );
}

function CeklisBox({ done }: { done: boolean }) {
  return (
    <span
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
        done ? "border-emerald-500 bg-emerald-500" : "border-zinc-300 bg-white"
      }`}
    >
      {done && (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )}
    </span>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.6-1.6h1.7V4.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.4V14h2.7v8h3.4Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M17.7 3H21l-7.3 8.3L22.2 21h-6.8l-5.3-6.4L4 21H.7l7.8-8.9L2 3h7l4.8 5.9L17.7 3Zm-1.2 16h1.9L7.6 4.9H5.6L16.5 19Z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.6A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.5 12 31 31 0 0 0 23 7.2ZM9.8 15.3V8.7l6 3.3-6 3.3Z" />
    </svg>
  );
}

export default function LazismuPage() {
  const m = getMajelisList().find((x) => x.slug === SLUG);
  if (!m) notFound();

  const pengurus = listPengurus(SLUG);
  const programs = listPrograms(SLUG);

  const inti = (["ketua", "sekretaris", "bendahara"] as const)
    .map((role) => pengurus.find((p) => roleOf(p.jabatan) === role))
    .filter((p) => Boolean(p));
  const intiIds = new Set(inti.map((p) => p!.id));
  const lainnya = pengurus.filter((p) => !intiIds.has(p.id));

  const qrisSrc = findQris();
  const docs: LazismuPhoto[] = listMedia(SLUG, "approved").map((r) => ({
    src: uploadUrl(r.filename),
    alt: r.caption ?? "Dokumentasi Kegiatan Lazismu",
    type: (r.type === "video" ? "video" : "photo") as "photo" | "video",
  }));

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-lazismu-deeper via-lazismu-dark to-lazismu text-white">
        <div className="absolute inset-0 pattern-stars-light opacity-70" />
        <div className="relative mx-auto max-w-4xl px-6 py-16 text-center md:py-24">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-lazismu-gold">
            Lembaga Amil Zakat · Infaq · Shadaqah
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            Lazismu Wedi
          </h1>
          <p className="mt-3 text-xl font-bold text-white/90 md:text-2xl">
            Memberi untuk Negeri
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-white/80 md:text-lg">
            Menghimpun dan menyalurkan zakat, infaq, dan sedekah secara amanah,
            transparan, dan profesional untuk kebaikan &amp; kemanusiaan di
            Kecamatan Wedi dan sekitarnya.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#donasi"
              className="rounded-full bg-white px-6 py-3 text-sm font-bold text-lazismu-dark transition-colors hover:bg-lazismu-gold"
            >
              Salurkan ZIS
            </a>
            <a
              href="#program"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Program Kami
            </a>
          </div>
        </div>
      </section>

      {/* ===== TENTANG ===== */}
      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lazismu">
              Tentang Kami
            </span>
            <p className="mt-4 text-lg font-semibold leading-relaxed text-lazismu-deeper">
              {m.deskripsi}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              Lazismu Wedi adalah ujung tombak Lazismu di tingkat kecamatan —
              menghimpun amanah zakat, infaq, dan sedekah dari masyarakat Wedi
              dan sekitarnya, lalu menyalurkannya tepat sasaran untuk mengangkat
              mustahik menuju kemandirian.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== PILAR PROGRAM (CAROUSEL) ===== */}
      <section id="program" className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lazismu">
              Pilar Program
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lazismu-deeper md:text-4xl">
              Lima Pilar Layanan Lazismu
            </h2>
          </Reveal>
          <div className="mx-auto mt-10 max-w-3xl">
            <LazismuPilarCarousel pilars={PILAR} />
          </div>
        </div>
      </section>

      {/* ===== TUGAS & PROGRAM ===== */}
      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-lazismu-soft bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-lazismu-deeper">Tugas Pokok</h2>
              <ul className="mt-4 space-y-3">
                {m.tugas.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed text-zinc-700">
                    <CheckIcon />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-lazismu-soft bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-lazismu-deeper">Program Kami</h2>
              <ul className="mt-4 space-y-3">
                {m.program.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-zinc-700">
                    <CheckIcon />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PENGURUS ===== */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <h2 className="text-lg font-bold text-lazismu-deeper">Susunan Pengurus</h2>
          </Reveal>
          {pengurus.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-500">
              Belum ada susunan pengurus yang dipublikasikan.
            </p>
          ) : (
            <>
              {inti.length > 0 && (
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {inti.map((p) => (
                    <div
                      key={p!.id}
                      className="rounded-2xl border border-lazismu-soft bg-white p-5 text-center shadow-sm"
                    >
                      <UserIcon />
                      <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-lazismu">
                        {p!.jabatan}
                      </p>
                      <p className="mt-1 font-bold text-lazismu-deeper">{p!.nama}</p>
                    </div>
                  ))}
                </div>
              )}
              {lainnya.length > 0 && (
                <div className="mt-4 rounded-2xl border border-lazismu-soft bg-white p-5 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-lazismu">
                    Pengurus Lainnya
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {lainnya.map((p) => (
                      <li key={p.id} className="flex gap-3 text-sm leading-relaxed text-zinc-700">
                        <CheckIcon />
                        <span>
                          <span className="mr-1.5 inline-flex rounded-full bg-lazismu-mist px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-lazismu">
                            {p.jabatan}
                          </span>
                          {p.nama}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ===== PROGRAM KERJA ===== */}
      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <h2 className="text-lg font-bold text-lazismu-deeper">Program Kerja</h2>
          </Reveal>
          {programs.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-500">
              Belum ada program kerja yang dipublikasikan.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {programs.map((p) => {
                const tgl = formatTanggal(p.tanggal_pelaksanaan);
                const done = !!p.terealisasi;
                return (
                  <div
                    key={p.id}
                    className="flex gap-3 rounded-2xl border border-lazismu-soft bg-white p-5 shadow-sm"
                  >
                    <CeklisBox done={done} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-lazismu-deeper">{p.judul}</h3>
                        {p.tahun && (
                          <span className="text-xs font-semibold text-zinc-400">{p.tahun}</span>
                        )}
                      </div>
                      {p.deskripsi && (
                        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                          {p.deskripsi}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            done ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {done ? "Terealisasi" : "Belum terealisasi"}
                        </span>
                        {tgl && (
                          <span className="inline-flex items-center gap-1 font-semibold text-zinc-500">
                            <span aria-hidden>📅</span> {tgl}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ===== DOKUMENTASI KEGIATAN ===== */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lazismu">
              Dokumentasi
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lazismu-deeper md:text-4xl">
              Dokumentasi Kegiatan Lazismu
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-zinc-600">
              Bukti nyata penyaluran zakat, infaq, dan sedekah kepada mustahik
              di Wedi dan sekitarnya.
            </p>
          </Reveal>
          {docs.length === 0 ? (
            <Reveal className="mt-10">
              <div className="mx-auto max-w-2xl rounded-2xl border-2 border-dashed border-lazismu/30 bg-lazismu-mist p-10 text-center">
                <p className="text-base font-semibold text-lazismu-deeper">
                  Belum ada dokumentasi kegiatan.
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  Foto &amp; video kegiatan Lazismu akan tampil di sini setelah
                  diunggah dan diverifikasi.
                </p>
              </div>
            </Reveal>
          ) : (
            <Reveal className="mt-10">
              <LazismuGallery photos={docs} />
            </Reveal>
          )}
        </div>
      </section>

      {/* ===== MASIH BINGUNG ===== */}
      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lazismu">
              Butuh Bantuan?
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lazismu-deeper md:text-4xl">
              Masih Bingung Untuk Berzakat?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-zinc-600">
              Untuk membantu kamu, maka terlebih dahulu klik tombol di bawah ini.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="flex h-full flex-col rounded-2xl border border-lazismu-soft bg-white p-6 text-center shadow-sm">
              <div className="text-4xl" aria-hidden>💬</div>
              <h3 className="mt-4 text-lg font-bold text-lazismu-deeper">Konsultasi</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                Sampaikan pertanyaan kamu kepada tim Layanan kami
              </p>
              <a
                href="#"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-lazismu px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-lazismu-dark"
              >
                Selengkapnya
              </a>
            </div>
            <div className="flex h-full flex-col rounded-2xl border border-lazismu-soft bg-white p-6 text-center shadow-sm">
              <div className="text-4xl" aria-hidden>🧮</div>
              <h3 className="mt-4 text-lg font-bold text-lazismu-deeper">Kalkulator Zakat</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                Hitung dan tunaikan zakat kamu
              </p>
              <a
                href="#"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-lazismu px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-lazismu-dark"
              >
                Selengkapnya
              </a>
            </div>
            <div className="flex h-full flex-col rounded-2xl border border-lazismu-soft bg-white p-6 text-center shadow-sm">
              <div className="text-4xl" aria-hidden>💝</div>
              <h3 className="mt-4 text-lg font-bold text-lazismu-deeper">Laman Donasi</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">
                Beragam pilihan donasi zakat, infak dan sedekah dengan tema yang
                menarik
              </p>
              <a
                href="#"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-lazismu px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-lazismu-dark"
              >
                Selengkapnya
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SALURAN ZIS ===== */}
      <section id="donasi" className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-lazismu">
              Saluran ZIS
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-lazismu-deeper md:text-4xl">
              Salurkan Zakat, Infaq &amp; Sedekah
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-zinc-600">
              Scan QRIS di bawah ini melalui aplikasi mobile banking atau
              e-wallet untuk menyalurkan ZIS Anda.
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <div className="mx-auto max-w-sm">
              {qrisSrc ? (
                <div className="rounded-2xl border border-lazismu-soft bg-white p-6 text-center shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrisSrc}
                    alt="QRIS Lazismu Wedi"
                    className="mx-auto h-auto w-full max-w-[280px] object-contain"
                  />
                  <p className="mt-4 text-sm text-zinc-500">
                    Scan QRIS untuk menyalurkan zakat, infaq, dan sedekah.
                  </p>
                </div>
              ) : (
                <div className="flex aspect-square flex-col items-center justify-center rounded-2xl border-2 border-dashed border-lazismu/40 bg-lazismu-mist p-8 text-center">
                  <span className="text-4xl" aria-hidden>
                    📱
                  </span>
                  <p className="mt-3 text-sm font-semibold text-lazismu-deeper">
                    QRIS Lazismu Wedi
                  </p>
                  <p className="mt-2 text-xs text-zinc-500">
                    Gambar QRIS akan segera ditampilkan di sini.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="bg-gradient-to-br from-lazismu-deeper via-lazismu-dark to-lazismu py-14 text-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="text-2xl font-extrabold md:text-3xl">
              Ajak Sesama untuk Ikut Berbagi
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/80">
              Jazakumullahu khairan katsira atas amanah Bapak/Ibu. Semoga
              menjadi keberkahan untuk Wedi dan sekitarnya.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href="#donasi"
                className="rounded-full bg-white px-6 py-3 text-sm font-bold text-lazismu-dark transition-colors hover:bg-lazismu-gold"
              >
                Salurkan ZIS Sekarang
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== MEDIA SOSIAL ===== */}
      <section className="border-t border-lazismu-soft bg-white py-10">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-lazismu">
            Media Sosial
          </p>
          <div className="mt-4 flex justify-center gap-3">
            <a
              href="https://www.instagram.com/lazismu"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Lazismu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-lazismu-mist text-lazismu transition-colors hover:bg-lazismu hover:text-white"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://www.facebook.com/lazismu"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook Lazismu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-lazismu-mist text-lazismu transition-colors hover:bg-lazismu hover:text-white"
            >
              <FacebookIcon />
            </a>
            <a
              href="https://x.com/lazismu"
              target="_blank"
              rel="noreferrer"
              aria-label="X Lazismu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-lazismu-mist text-lazismu transition-colors hover:bg-lazismu hover:text-white"
            >
              <XIcon />
            </a>
            <a
              href="https://www.youtube.com/@lazismu"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube Lazismu"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-lazismu-mist text-lazismu transition-colors hover:bg-lazismu hover:text-white"
            >
              <YoutubeIcon />
            </a>
          </div>
        </div>
      </section>

      {/* ===== BACK ===== */}
      <div className="bg-cream py-8">
        <div className="mx-auto max-w-3xl px-6">
          <Link
            href="/majelis"
            className="inline-flex items-center gap-2 text-sm font-semibold text-lazismu transition-colors hover:text-lazismu-dark"
          >
            ← Kembali ke Majelis &amp; Lembaga
          </Link>
        </div>
      </div>
    </>
  );
}
