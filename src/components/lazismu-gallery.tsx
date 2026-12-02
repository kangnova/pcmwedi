"use client";

import { useEffect, useState } from "react";
import FittedPhoto from "@/components/fitted-photo";
import { uploadVariant } from "@/lib/img";

export type LazismuPhoto = {
  src: string;
  alt: string;
  type: "photo" | "video";
};

export default function LazismuGallery({ photos }: { photos: LazismuPhoto[] }) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      else if (e.key === "ArrowRight")
        setActive((i) => (i === null ? i : (i + 1) % photos.length));
      else if (e.key === "ArrowLeft")
        setActive((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, photos.length]);

  const prev = () =>
    setActive((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
  const next = () => setActive((i) => (i === null ? i : (i + 1) % photos.length));

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <button
            key={`${p.src}-${i}`}
            type="button"
            onClick={() => setActive(i)}
            className="group relative aspect-square overflow-hidden rounded-2xl shadow-sm ring-1 ring-lazismu-soft"
          >
            {p.type === "video" ? (
              <video
                src={p.src}
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : (
              <FittedPhoto
                src={p.src}
                alt={p.alt}
                i={i}
                backdrop="blur"
                w={640}
                blurW={320}
                className="h-full w-full"
              />
            )}
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-lazismu-deeper/90 via-lazismu-deeper/40 to-transparent p-3 pt-10">
              <span className="block truncate text-xs font-semibold text-white">
                {p.alt}
              </span>
            </span>
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] bg-lazismu-deeper/95 backdrop-blur-md"
          onClick={() => setActive(null)}
        >
          <div className="relative flex h-full flex-col items-center justify-center px-4 md:px-16">
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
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

            <button
              type="button"
              onClick={prev}
              aria-label="Sebelumnya"
              className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:left-5"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <div
              className="flex min-h-0 max-h-[80vh] max-w-full items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {photos[active].type === "video" ? (
                <video
                  src={photos[active].src}
                  controls
                  autoPlay
                  className="max-h-[80vh] max-w-full rounded-2xl shadow-2xl"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={uploadVariant(photos[active].src, 1280)}
                  alt={photos[active].alt}
                  className="max-h-[72vh] w-auto max-w-[1000px] rounded-xl object-contain drop-shadow-2xl"
                />
              )}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Berikutnya"
              className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 md:right-5"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

            <p
              className="mt-4 max-w-2xl px-6 text-center text-sm font-medium text-white/80"
              onClick={(e) => e.stopPropagation()}
            >
              {photos[active].alt}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
