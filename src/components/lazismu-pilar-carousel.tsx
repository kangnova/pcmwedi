"use client";

import { useState } from "react";

export type Pilar = {
  icon: string;
  nama: string;
  desc: string;
};

export default function LazismuPilarCarousel({ pilars }: { pilars: Pilar[] }) {
  const [active, setActive] = useState(0);
  const n = pilars.length;
  const prev = () => setActive((i) => (i - 1 + n) % n);
  const next = () => setActive((i) => (i + 1) % n);
  const p = pilars[active];

  return (
    <div>
      <div className="relative">
        <div
          key={p.nama}
          className="animate-photo-in rounded-3xl border border-lazismu-soft bg-gradient-to-br from-lazismu-mist to-white p-8 text-center shadow-sm md:p-12"
        >
          <div className="text-5xl" aria-hidden>
            {p.icon}
          </div>
          <h3 className="mt-4 text-2xl font-extrabold text-lazismu-deeper">{p.nama}</h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 md:text-base">
            {p.desc}
          </p>
        </div>

        <button
          type="button"
          onClick={prev}
          aria-label="Pilar sebelumnya"
          className="absolute left-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-lazismu shadow-md ring-1 ring-lazismu-soft transition-colors hover:bg-lazismu hover:text-white md:-left-5"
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
        <button
          type="button"
          onClick={next}
          aria-label="Pilar berikutnya"
          className="absolute right-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-lazismu shadow-md ring-1 ring-lazismu-soft transition-colors hover:bg-lazismu hover:text-white md:-right-5"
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

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {pilars.map((pl, i) => (
          <button
            key={pl.nama}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              i === active
                ? "bg-lazismu text-white shadow-sm"
                : "bg-lazismu-mist text-lazismu-deeper hover:bg-lazismu-soft"
            }`}
          >
            {pl.icon} {pl.nama.replace("Pilar ", "")}
          </button>
        ))}
      </div>
    </div>
  );
}
