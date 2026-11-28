"use client";

import { useEffect, useState } from "react";
import Reveal from "@/components/reveal";

export type LautmuDok = {
  id: number;
  judul: string;
  keterangan: string;
  tanggal: string;
  gambar: string[];
};

type Foto = { src: string; alt: string };

type Album = {
  slug: string;
  title: string;
  tag: string;
  caption: string;
  photos: Foto[];
};

const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

function formatTanggal(iso: string): string {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const date = new Date(y, m - 1, d);
  return `${HARI[date.getDay()]}, ${d}/${m}/${y}`;
}

export default function LautmuGallery({
  doks,
  eyebrow = "Galeri Dokumentasi Lautmu",
  desc = "Foto-foto kegiatan LAUTMU Wedi di lapangan.",
}: {
  doks: LautmuDok[];
  eyebrow?: string;
  desc?: string;
}) {
  const albums: Album[] = doks
    .filter((d) => d.gambar.length > 0)
    .map((d) => ({
      slug: String(d.id),
      title: d.judul,
      tag: formatTanggal(d.tanggal),
      caption: d.keterangan,
      photos: d.gambar.map((src) => ({ src, alt: d.judul })),
    }));

  const [active, setActive] = useState<Album | null>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const count = active?.photos.length ?? 0;
  const marqueePhotos = albums.flatMap((a) => a.photos.slice(0, 2));

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      else if (e.key === "ArrowRight")
        setIdx((i) => (i + 1) % active.photos.length);
      else if (e.key === "ArrowLeft")
        setIdx((i) => (i - 1 + active.photos.length) % active.photos.length);
      else if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  useEffect(() => {
    if (!active || !playing) return;
    const t = setInterval(
      () => setIdx((i) => (i + 1) % active.photos.length),
      2000,
    );
    return () => clearInterval(t);
  }, [active, playing]);

  if (albums.length === 0) return null;

  const open = (a: Album) => {
    setActive(a);
    setIdx(0);
    setPlaying(false);
  };

  return (
    <section id="dokumentasi" className="bg-lautmu-mist py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-lautmu">
            {eyebrow}
          </span>
          <p className="mx-auto mt-4 max-w-xl text-zinc-600">{desc}</p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
            {albums.map((a, i) => {
              const cover = a.photos[0];
              return (
                <button
                  key={a.slug}
                  type="button"
                  onClick={() => open(a)}
                  className="group block w-full text-left"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1 ring-lautmu-soft">
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cover.src}
                        alt={cover.alt}
                        loading="lazy"
                        className={`h-full w-full object-cover ${
                          i % 2 ? "kenburns-b" : "kenburns-a"
                        }`}
                        style={{ animationDelay: `${-i * 4}s` }}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-lautmu-deeper/90 via-lautmu-deeper/15 to-transparent" />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-lautmu-deeper backdrop-blur">
                      {a.photos.length} foto
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-lautmu-soft">
                        📅 {a.tag}
                      </span>
                      <h3 className="mt-1 text-base font-bold leading-snug text-white">
                        {a.title}
                      </h3>
                      <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-lautmu-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        Lihat semua foto →
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      {marqueePhotos.length > 0 && (
        <div className="marquee relative mt-16 overflow-hidden">
          <div
            className="animate-marquee flex w-max gap-3 pr-3"
            style={{ animationDuration: "22s" }}
          >
            {[...marqueePhotos, ...marqueePhotos].map((p, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={`${p.src}-${i}`}
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="h-40 w-auto rounded-2xl object-cover shadow-sm md:h-52"
              />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-lautmu-mist to-transparent md:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-lautmu-mist to-transparent md:w-28" />
        </div>
      )}

      {active && (
        <div
          className="fixed inset-0 z-[60] bg-lautmu-deeper/95 backdrop-blur-md"
          onClick={() => setActive(null)}
        >
          <div className="absolute inset-0 pattern-stars-light opacity-30" />
          <div className="relative z-10 flex h-full flex-col">
            <div
              className="flex items-center justify-between gap-4 px-5 py-4 md:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-lautmu-soft">
                  📅 {active.tag}
                </span>
                <h3 className="truncate text-base font-bold text-white md:text-lg">
                  {active.title}
                </h3>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Jeda" : "Putar otomatis"}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  {playing ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                      <rect x="6" y="5" width="4" height="14" rx="1" />
                      <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                      <path d="M7 5.5v13a1 1 0 0 0 1.5.87l11-6.5a1 1 0 0 0 0-1.74l-11-6.5A1 1 0 0 0 7 5.5Z" />
                    </svg>
                  )}
                </button>
                <span className="text-sm font-semibold tabular-nums text-white/70">
                  {idx + 1} / {count}
                </span>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Tutup"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="h-5 w-5"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
            </div>

            <div
              className="relative flex flex-1 items-center justify-center px-12 md:px-20"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIdx((i) => (i - 1 + count) % count)}
                aria-label="Sebelumnya"
                className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-6"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div
                key={idx}
                className="animate-photo-in flex h-full w-full cursor-pointer items-center justify-center"
                onClick={() => setIdx((i) => (i + 1) % count)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.photos[idx].src}
                  alt={active.photos[idx].alt}
                  className="kenburns-soft max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
                />
              </div>

              <button
                type="button"
                onClick={() => setIdx((i) => (i + 1) % count)}
                aria-label="Berikutnya"
                className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-6"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            <div
              className="px-5 pb-6 md:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-center text-sm font-medium text-white/80">
                {active.caption || active.photos[idx].alt}
              </p>
              <div className="mx-auto mt-4 flex max-w-4xl gap-2 overflow-x-auto pb-1">
                {active.photos.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setIdx(i)}
                    aria-label={`Foto ${i + 1}`}
                    className={`shrink-0 overflow-hidden rounded-lg transition-all ${
                      i === idx
                        ? "ring-2 ring-lautmu"
                        : "opacity-50 hover:opacity-90"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.src}
                      alt=""
                      className="h-14 w-20 object-cover md:h-16 md:w-24"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
