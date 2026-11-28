"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export type VisitorDay = { date: string; count: number };
export type VisitorPage = { path: string; count: number };
export type VisitorStats = {
  total: number;
  today: number;
  week: number;
  month: number;
  days: VisitorDay[];
  topPages: VisitorPage[];
};

const fmt = (n: number) => n.toLocaleString("id-ID");

const dayLabel = (iso: string) => {
  const [, m, d] = iso.split("-");
  return `${Number(d)}/${Number(m)}`;
};

export default function VisitorManager({
  stats,
  tampilkanPublic,
}: {
  stats: VisitorStats;
  tampilkanPublic: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<"toggle" | "reset" | null>(null);
  const [show, setShow] = useState(tampilkanPublic);

  const maxDay = Math.max(1, ...stats.days.map((d) => d.count));

  async function toggle() {
    const next = !show;
    setShow(next);
    setBusy("toggle");
    try {
      await fetch("/api/visits/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tampilkan_public: next }),
      });
    } finally {
      setBusy(null);
    }
    router.refresh();
  }

  async function reset() {
    const ok = window.confirm(
      "Hapus SEMUA data pengunjung? Tindakan ini tidak bisa dibatalkan.",
    );
    if (!ok) return;
    setBusy("reset");
    try {
      await fetch("/api/visits/reset", { method: "POST" });
    } finally {
      setBusy(null);
    }
    router.refresh();
  }

  const cards = [
    { label: "Total Pengunjung", value: stats.total, cls: "text-brand" },
    { label: "Hari Ini", value: stats.today, cls: "text-green-600" },
    { label: "7 Hari Terakhir", value: stats.week, cls: "text-blue-600" },
    { label: "30 Hari Terakhir", value: stats.month, cls: "text-amber-600" },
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
              {fmt(c.value)}
            </span>
            <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
              {c.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={show}
            onClick={toggle}
            disabled={busy !== null}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
              show ? "bg-brand" : "bg-zinc-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                show ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <div className="text-sm">
            <p className="font-semibold text-brand-deeper">
              {show ? "Tampil di publik" : "Hanya di admin"}
            </p>
            <p className="text-xs text-zinc-500">
              {show
                ? "Penghitung pengunjung muncul di footer website."
                : "Penghitung disembunyikan dari publik; data tetap tercatat."}
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={busy !== null}
          onClick={reset}
          className="rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
        >
          {busy === "reset" ? "Menghapus..." : "Reset Data"}
        </button>
      </div>

      <div className="rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-brand-deeper">
          Kunjungan 14 Hari Terakhir
        </h2>
        <div className="mt-4 flex items-end gap-1">
          {stats.days.map((d) => {
            const h =
              d.count === 0 ? 2 : Math.max(4, Math.round((d.count / maxDay) * 120));
            return (
              <div
                key={d.date}
                className="flex flex-1 flex-col items-center gap-1"
                title={`${d.date}: ${d.count} kunjungan`}
              >
                <span className="text-[10px] font-semibold text-zinc-400">
                  {d.count > 0 ? d.count : ""}
                </span>
                <div
                  className="w-full rounded-t bg-brand"
                  style={{ height: `${h}px` }}
                />
                <span className="text-[10px] text-zinc-400">
                  {dayLabel(d.date)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-100 text-left text-xs uppercase tracking-wider text-zinc-400">
              <th className="px-4 py-3">Halaman</th>
              <th className="px-4 py-3 text-right">Kunjungan</th>
            </tr>
          </thead>
          <tbody>
            {stats.topPages.length === 0 ? (
              <tr>
                <td
                  colSpan={2}
                  className="px-4 py-6 text-center text-zinc-400"
                >
                  Belum ada data kunjungan.
                </td>
              </tr>
            ) : (
              stats.topPages.map((p) => (
                <tr key={p.path} className="border-b border-zinc-50 last:border-0">
                  <td className="px-4 py-3 font-mono text-xs text-brand-deeper">
                    {p.path}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-brand-deeper">
                    {fmt(p.count)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
