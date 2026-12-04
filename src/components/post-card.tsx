import Link from "next/link";
import { uploadVariant } from "@/lib/img";

export default function PostCard({
  href,
  tag,
  title,
  meta,
  excerpt,
  gambar,
  hasFile,
  author,
  authorJabatan,
  pengirim,
  coverMode = "cover",
}: {
  href: string;
  tag: string;
  title: string;
  meta?: string;
  excerpt: string;
  gambar?: string;
  hasFile?: boolean;
  author?: string;
  authorJabatan?: string;
  pengirim?: string;
  coverMode?: "cover" | "contain";
}) {
  const fullCover = Boolean(gambar) && coverMode === "cover";

  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-mint bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-brand/20 hover:shadow-lg hover:shadow-brand/10"
    >
      {fullCover ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={uploadVariant(gambar, 640)}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {tag}
          </span>
          {hasFile && (
            <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              PDF
            </span>
          )}
        </div>
      ) : (
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-brand-deeper via-brand-dark to-brand">
          <div className="absolute inset-0 pattern-stars-light opacity-70" />
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            {tag}
          </span>
          {hasFile && (
            <span className="absolute right-3 top-3 rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white ring-1 ring-white/30">
              PDF
            </span>
          )}
          {gambar ? (
            <img
              src={uploadVariant(gambar, 640)}
              alt={title}
              loading="lazy"
              className="relative h-20 w-auto max-w-[75%] object-contain drop-shadow-lg"
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="relative h-12 w-12 text-accent"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
            </svg>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-brand-deeper transition-colors group-hover:text-brand">
          {title}
        </h3>
        {meta && <p className="mt-1 text-xs text-zinc-400">{meta}</p>}
        {author && (
          <p className="mt-0.5 text-xs text-zinc-400">Oleh: {author}</p>
        )}
        {authorJabatan && (
          <p className="mt-0.5 text-[11px] leading-snug text-zinc-500">
            {authorJabatan}
          </p>
        )}
        {pengirim && (
          <p className="mt-0.5 text-xs text-zinc-400">Dikirim oleh: {pengirim}</p>
        )}
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600">
          {excerpt}
        </p>
        <span className="mt-auto pt-4 text-sm font-semibold text-brand">
          Baca selengkapnya →
        </span>
      </div>
    </Link>
  );
}
