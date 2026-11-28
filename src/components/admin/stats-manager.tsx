"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export type StatItem = {
  id: number;
  type: string;
  judul: string;
  pengirim: string | null;
  status: string;
  views: number;
  shares: number;
  copies: number;
  likes: number;
};

export type StatTotals = {
  views: number;
  shares: number;
  copies: number;
  likes: number;
};

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 ring-amber-200",
  approved: "bg-green-50 text-green-700 ring-green-200",
  rejected: "bg-red-50 text-red-600 ring-red-200",
};

const STATUS_LABEL: Record<string, string> = {
  pending: "Menunggu",
  approved: "Disetujui",
  rejected: "Ditolak",
};

export default function StatsManager({
  items,
  total,
}: {
  items: StatItem[];
  total: StatTotals;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<number | "all" | null>(null);

  async function reset(id?: number) {
    if (id === undefined) {
      const ok = window.confirm(
        "Reset SEMUA statistik (pengunjung, dibagikan, salin tautan) ke 0? Tindakan ini tidak bisa dibatalkan.",
      );
      if (!ok) return;
      setBusy("all");
    } else {
      setBusy(id);
    }
    try {
      await fetch("/api/posts/stats/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(id ? { id } : {}),
      });
    } finally {
      setBusy(null);
    }
    router.refresh();
  }

  const cards = [
    { label: "Total Pengunjung", value: total.views, cls: "text-brand" },
    { label: "Total Suka", value: total.likes, cls: "text-red-600" },
    { label: "Total Dibagikan", value: total.shares, cls: "text-green-600" },
    { label: "Total Salin Tautan", value: total.copies, cls: "text-amber-600" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="rounded-2xl border border-brand-mint bg-white p-5 shadow-sm"
          >
            <span className={`block text-3xl font-extrabold ${c.cls}`}>
              {c.value.toLocaleString("id-ID")}
            </span>
            <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
              {c.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-brand-deeper">
          Per Postingan ({items.length})
        </h2>
        <button
          type="button"
          disabled={busy === "all"}
          onClick={() => reset()}
          className="rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
        >
          {busy === "all" ? "Mereset..." : "Reset Semua"}
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-100 text-left text-xs uppercase tracking-wider text-zinc-400">
              <th className="px-4 py-3">Konten</th>
              <th className="px-4 py-3">Pengirim</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">👁 Pengunjung</th>
              <th className="px-4 py-3 text-right">👍 Suka</th>
              <th className="px-4 py-3 text-right">📤 Dibagikan</th>
              <th className="px-4 py-3 text-right">🔗 Disalin</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id} className="border-b border-zinc-50 last:border-0">
                <td className="max-w-md px-4 py-3">
                  <span className="mr-2 inline-block rounded-full bg-brand-mist px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand">
                    {p.type}
                  </span>
                  <span className="font-semibold text-brand-deeper">{p.judul}</span>
                </td>
                <td className="px-4 py-3 text-zinc-500">{p.pengirim ?? "Admin"}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${
                      STATUS_BADGE[p.status] ?? "bg-zinc-100 text-zinc-600 ring-zinc-200"
                    }`}
                  >
                    {STATUS_LABEL[p.status] ?? p.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-semibold text-brand-deeper">
                  {p.views.toLocaleString("id-ID")}
                </td>
                <td className="px-4 py-3 text-right font-semibold text-red-600">
                  {p.likes.toLocaleString("id-ID")}
                </td>
                <td className="px-4 py-3 text-right font-semibold text-green-600">
                  {p.shares.toLocaleString("id-ID")}
                </td>
                <td className="px-4 py-3 text-right font-semibold text-amber-600">
                  {p.copies.toLocaleString("id-ID")}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    disabled={busy === p.id || (p.views === 0 && p.shares === 0 && p.copies === 0 && p.likes === 0)}
                    onClick={() => reset(p.id)}
                    className="font-semibold text-red-600 hover:underline disabled:cursor-not-allowed disabled:text-zinc-300"
                  >
                    Reset
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
