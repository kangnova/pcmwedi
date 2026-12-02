"use client";

// Bingkai foto ukuran tetap untuk dokumentasi: gambar UTUH (object-contain,
// tidak dipotong, tidak gepeng) di dalam frame, dengan dua pilihan latar:
// - "blur": salinan gambar diburamkan (untuk cover album, jumlahnya sedikit)
// - "solid": gradasi gelap (untuk strip berjalan / daftar panjang, lebih ringan)
// `w` / `blurW` meminta varian lebar dari /api/uploads (…?w=640) supaya
// thumbnail tidak mengunduh file 1600px.
import { uploadVariant } from "@/lib/img";

export default function FittedPhoto({
  src,
  alt,
  className = "",
  imgClassName = "",
  i = 0,
  priority = false,
  backdrop = "solid",
  w,
  blurW,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  i?: number;
  priority?: boolean;
  backdrop?: "blur" | "solid";
  w?: number;
  blurW?: number;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand-deeper ${className}`}
    >
      {backdrop === "blur" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={uploadVariant(src, blurW ?? 320)}
          alt=""
          aria-hidden
          loading={priority ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-md ${i % 2 ? "kenburns-b" : "kenburns-a"}`}
          style={{ animationDelay: `${-i * 4}s` }}
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={w ? uploadVariant(src, w) : src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className={`relative h-full w-full object-contain ${imgClassName}`}
      />
    </div>
  );
}
