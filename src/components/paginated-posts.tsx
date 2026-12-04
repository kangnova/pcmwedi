"use client";

import { useRef, useState } from "react";
import PostCard from "@/components/post-card";

export type CardItem = {
  href: string;
  tag: string;
  title: string;
  meta: string;
  excerpt: string;
  gambar: string;
  hasFile?: boolean;
  coverMode?: "cover" | "contain";
  author?: string;
  authorJabatan?: string;
  pengirim?: string;
};

export default function PaginatedPosts({
  items,
  pageSize = 6,
}: {
  items: CardItem[];
  pageSize?: number;
}) {
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(page, 1), totalPages);
  const visible = items.slice((current - 1) * pageSize, current * pageSize);

  const go = (p: number) => {
    setPage(Math.min(Math.max(p, 1), totalPages));
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={listRef} className="scroll-mt-24">
      <div className="grid gap-6 sm:grid-cols-2">
        {visible.map((c) => (
          <PostCard key={c.href} {...c} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => go(current - 1)}
            disabled={current === 1}
            aria-label="Halaman sebelumnya"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-mint bg-white text-sm font-bold text-brand transition-colors hover:bg-brand-mist disabled:cursor-not-allowed disabled:opacity-40"
          >
            ←
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => go(n)}
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                n === current
                  ? "bg-brand text-white"
                  : "border border-brand-mint bg-white text-brand-deeper hover:bg-brand-mist"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => go(current + 1)}
            disabled={current === totalPages}
            aria-label="Halaman berikutnya"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-mint bg-white text-sm font-bold text-brand transition-colors hover:bg-brand-mist disabled:cursor-not-allowed disabled:opacity-40"
          >
            →
          </button>
        </nav>
      )}
    </div>
  );
}
