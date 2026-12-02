"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Reveal from "@/components/reveal";
import type { Album, AlbumPhoto } from "@/lib/album";
import { uploadVariant } from "@/lib/img";
import FittedPhoto from "@/components/fitted-photo";

// Grid selalu 4 kolom x 2 baris = 8 album per halaman.
// Album ke-9 dan seterusnya diakses lewat paginasi, bukan carousel.
const PAGE_SIZE = 8;

function Cover({ photo, alt, i }: { photo: AlbumPhoto; alt: string; i: number }) {
  if (photo.type === "video") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-brand-deeper">
        <video
          src={photo.src}
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }
  return (
    <FittedPhoto
      src={photo.src}
      alt={alt}
      i={i}
      backdrop="blur"
      w={640}
      blurW={320}
      className="h-full w-full"
    />
  );
}

function AlbumCard({
  a,
  i,
  onOpen,
}: {
  a: Album;
  i: number;
  onOpen: (a: Album) => void;
}) {
  const cover = a.photos.find((p) => p.type === "photo") ?? a.photos[0];

  return (
    <button
      type="button"
      onClick={() => onOpen(a)}
      className="group block w-full text-left"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1 ring-zinc-100">
        {cover && (
          <div className="absolute inset-0">
            <Cover photo={cover} alt={a.title} i={i} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deeper/90 via-brand-deeper/15 to-transparent" />
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-brand-deeper backdrop-blur">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-3.5 w-3.5"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
          {a.photos.length} file
        </span>
        <div className="absolute inset-x-0 bottom-0 p-4">
          <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
            {a.tag}
          </span>
          <h3 className="mt-1 text-base font-bold leading-snug text-white">
            {a.title}
          </h3>
          <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Lihat semua foto →
          </span>
        </div>
      </div>
    </button>
  );
}

export default function Gallery({ albums }: { albums: Album[] }) {
  const [active, setActive] = useState<Album | null>(null);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(albums.length / PAGE_SIZE));
  const pageAlbums = albums.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const marqueePhotos = albums.flatMap((a) => a.photos.slice(0, 2));
  const count = active?.photos.length ?? 0;

  // Jika jumlah album berubah (misal turun di bawah halaman aktif),
  // mundurkan halaman agar tidak menampilkan halaman kosong.
  useEffect(() => {
    if (page >= totalPages) setPage(Math.max(0, totalPages - 1));
  }, [page, totalPages]);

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
      3800,
    );
    return () => clearInterval(t);
  }, [active, playing]);

  const open = (a: Album) => {
    setActive(a);
    setIdx(0);
    setPlaying(false);
  };

  return (
    <section
      id="galeri"
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand">
            Dokumentasi
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-deeper md:text-4xl">
            Galeri Kegiatan
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-zinc-600">
            Pilih album kegiatan untuk melihat seluruh dokumentasi fotonya
            dalam tampilan sinematik.
          </p>
        </Reveal>
      </div>

      {albums.length === 0 ? (
        <div className="mx-auto mt-12 max-w-2xl px-6">
          <div className="rounded-2xl border-2 border-dashed border-brand/30 bg-brand-mist p-10 text-center">
            <p className="text-base font-semibold text-brand-deeper">
              Belum ada dokumentasi kegiatan.
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              Setiap majelis dan lembaga dapat mengunggah foto &amp; video
              kegiatannya, dan otomatis tampil sebagai album di sini.
            </p>
            <Link
              href="/admin/login"
              className="mt-5 inline-block rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
            >
              Masuk untuk Upload
            </Link>
          </div>
        </div>
      ) : (
        <Reveal className="mt-12">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {pageAlbums.map((a, i) => (
                <AlbumCard key={a.slug} a={a} i={page * PAGE_SIZE + i} onOpen={open} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  aria-label="Halaman sebelumnya"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-md ring-1 ring-brand transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>

                <span className="text-sm font-bold tabular-nums text-brand-deeper">
                  {page + 1} / {totalPages}
                </span>

                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1}
                  aria-label="Halaman berikutnya"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-md ring-1 ring-brand transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </Reveal>
      )}

      {marqueePhotos.length > 0 && (
        <div className="marquee relative mt-16 overflow-hidden">
          <div className="animate-marquee flex w-max gap-3 pr-3">
            {[...marqueePhotos, ...marqueePhotos].map((p, i) =>
              p.type === "video" ? (
                <div
                  key={`${p.src}-${i}`}
                  className="relative h-40 w-56 shrink-0 overflow-hidden rounded-2xl bg-brand-deeper shadow-sm md:h-52 md:w-72"
                >
                  <video
                    src={p.src}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <FittedPhoto
                  key={`${p.src}-${i}`}
                  src={p.src}
                  alt={p.alt}
                  i={i}
                  w={480}
                  className="h-40 w-56 shrink-0 rounded-2xl shadow-sm md:h-52 md:w-72"
                />
              ),
            )}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent md:w-28" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent md:w-28" />
        </div>
      )}

      {active && (
        <div
          className="fixed inset-0 z-[60] bg-brand-deeper/95 backdrop-blur-md"
          onClick={() => setActive(null)}
        >
          <div className="absolute inset-0 pattern-stars-light opacity-30" />
          <div className="relative z-10 flex h-full flex-col">
            <div
              className="flex items-center justify-between gap-4 px-5 py-4 md:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                  {active.tag}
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
              className="relative flex min-h-0 flex-1 items-center justify-center px-12 md:px-20"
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
                className="animate-photo-in relative flex h-full min-h-0 w-full cursor-pointer items-center justify-center"
                onClick={() => setIdx((i) => (i + 1) % count)}
              >
                {active.photos[idx].type === "video" ? (
                  <video
                    src={active.photos[idx].src}
                    controls
                    autoPlay
                    className="relative max-h-full max-w-full rounded-2xl shadow-2xl"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={uploadVariant(active.photos[idx].src, 1280)}
                    alt={active.photos[idx].alt}
                    className="relative h-auto max-h-[72vh] w-auto max-w-[1000px] rounded-xl object-contain drop-shadow-2xl"
                  />
                )}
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
                {active.photos[idx].alt}
              </p>
              <div className="mx-auto mt-4 flex max-w-4xl gap-2 overflow-x-auto pb-1">
                {active.photos.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setIdx(i)}
                    aria-label={`Item ${i + 1}`}
                    className={`shrink-0 overflow-hidden rounded-lg transition-all ${
                      i === idx
                        ? "ring-2 ring-accent"
                        : "opacity-50 hover:opacity-90"
                    }`}
                  >
                    {p.type === "video" ? (
                      <video
                        src={p.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-14 w-20 object-cover md:h-16 md:w-24"
                      />
                    ) : (
                      <img
                        src={uploadVariant(p.src, 160)}
                        alt=""
                        loading="lazy"
                        className="h-14 w-20 object-cover md:h-16 md:w-24"
                      />
                    )}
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
