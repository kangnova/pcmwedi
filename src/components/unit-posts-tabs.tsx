"use client";

import { useState } from "react";
import Link from "next/link";
import { formatTanggal } from "@/lib/tanggal";

export type UnitPost = {
  id: number;
  type: string;
  slug: string;
  judul: string;
  tanggal: string;
  ringkasan: string;
};

const TYPE_ORDER = ["berita", "artikel", "khutbah", "kultum"] as const;

const TYPE_LABEL: Record<string, string> = {
  berita: "Berita",
  artikel: "Artikel",
  khutbah: "Khutbah",
  kultum: "Kultum",
};

export default function UnitPostsTabs({
  posts,
  kultumActive,
}: {
  posts: UnitPost[];
  kultumActive: boolean;
}) {
  const groups = TYPE_ORDER.map((t) => ({
    type: t,
    label: TYPE_LABEL[t],
    items: posts.filter((p) => p.type === t),
  })).filter((g) => g.items.length > 0);

  const [active, setActive] = useState(groups[0]?.type ?? "berita");

  if (groups.length === 0) return null;

  const current = groups.find((g) => g.type === active) ?? groups[0];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {groups.map((g) => (
          <button
            key={g.type}
            type="button"
            onClick={() => setActive(g.type)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
              g.type === active
                ? "bg-brand text-white shadow-sm"
                : "bg-white text-brand ring-1 ring-brand-mint hover:bg-brand-mist"
            }`}
          >
            {g.label}
            <span className="ml-1.5 opacity-70">({g.items.length})</span>
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3">
        {current.items.map((p) => {
          const linkable = p.type !== "kultum" || kultumActive;
          const href = `/${p.type}/${p.slug}`;

          const inner = (
            <>
              {p.tanggal ? (
                <span className="text-xs text-zinc-400">
                  {formatTanggal(p.tanggal)}
                </span>
              ) : null}
              <h3 className="mt-1 text-base font-bold text-brand-deeper">
                {p.judul}
              </h3>
              {p.ringkasan ? (
                <p className="mt-1 line-clamp-2 text-sm text-zinc-600">
                  {p.ringkasan}
                </p>
              ) : null}
              {linkable && (
                <span className="mt-2 inline-block text-sm font-semibold text-brand">
                  Selengkapnya →
                </span>
              )}
            </>
          );

          const cls =
            "block rounded-2xl border border-brand-mint bg-white p-4 shadow-sm";

          return linkable ? (
            <Link
              key={p.id}
              href={href}
              className={`${cls} transition-all hover:-translate-y-0.5 hover:border-brand/20 hover:shadow`}
            >
              {inner}
            </Link>
          ) : (
            <div key={p.id} className={cls}>
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );
}
