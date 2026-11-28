"use client";

import { useState } from "react";

export default function FotoGedung({ src }: { src: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setExpanded((v) => !v)}
      className={`mx-auto block ${expanded ? "cursor-zoom-out" : "cursor-zoom-in"}`}
      aria-label={expanded ? "Perkecil foto gedung" : "Perbesar foto gedung"}
      aria-expanded={expanded}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Gedung / Kantor Dakwah PCM Wedi"
        className={`rounded-xl object-contain transition-all duration-500 ease-out ${
          expanded
            ? "w-full max-w-3xl shadow-lg"
            : "h-56 w-auto shadow-md ring-1 ring-black/10"
        }`}
      />
    </button>
  );
}
