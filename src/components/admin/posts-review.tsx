"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export type ReviewPost = {
  id: number;
  type: string;
  judul: string;
  tanggal: string;
  kategori: string;
  pengirim: string | null;
  status: "pending" | "approved" | "rejected";
  ringkasan: string;
  bodyHtml: string;
};

type Status = "pending" | "approved" | "rejected";

const TYPE_LABEL: Record<string, string> = {
  berita: "Berita",
  artikel: "Artikel",
  khutbah: "Khutbah",
};

const STATUS_META: Record<Status, { label: string; cls: string }> = {
  pending: { label: "Menunggu", cls: "bg-amber-50 text-amber-700 ring-amber-200" },
  approved: { label: "Disetujui", cls: "bg-green-50 text-green-700 ring-green-200" },
  rejected: { label: "Ditolak", cls: "bg-red-50 text-red-600 ring-red-200" },
};

type Filter = "all" | Status;

export default function PostsReview({ posts }: { posts: ReviewPost[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<number | null>(null);
  const [filter, setFilter] = useState<Filter>("pending");
  const [viewing, setViewing] = useState<ReviewPost | null>(null);

  async function act(p: ReviewPost, action: "approve" | "reject" | "delete") {
    if (action === "delete") {
      const ok = window.confirm(
        `Hapus permanen postingan "${p.judul}"? Tindakan ini tidak bisa dibatalkan.`,
      );
      if (!ok) return;
    }
    setBusy(p.id);
    try {
      await fetch("/api/posts/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: p.id, action }),
      });
    } finally {
      setBusy(null);
    }
    router.refresh();
  }

  const counts = {
    all: posts.length,
    pending: posts.filter((p) => p.status === "pending").length,
    approved: posts.filter((p) => p.status === "approved").length,
    rejected: posts.filter((p) => p.status === "rejected").length,
  };

  const filtered = posts.filter((p) => filter === "all" || p.status === filter);

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "Semua" },
    { key: "pending", label: "Menunggu" },
    { key: "approved", label: "Disetujui" },
    { key: "rejected", label: "Ditolak" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setFilter(t.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              filter === t.key
                ? "bg-brand text-white"
                : "bg-white text-zinc-600 ring-1 ring-zinc-200 hover:bg-brand-mist"
            }`}
          >
            {t.label}
            <span className="ml-1.5 text-xs opacity-70">{counts[t.key]}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-400">
          Tidak ada postingan dengan status ini.
        </p>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => {
            const meta = STATUS_META[p.status];
            return (
              <div
                key={p.id}
                className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-brand-mist px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand">
                        {TYPE_LABEL[p.type] ?? p.type}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${meta.cls}`}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm font-bold text-brand-deeper">
                      {p.judul}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      {p.kategori && (
                        <span className="mr-2">{p.kategori}</span>
                      )}
                      {p.pengirim && (
                        <span className="mr-2">✉️ {p.pengirim}</span>
                      )}
                      <span className="text-zinc-400">{p.tanggal}</span>
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setViewing(p)}
                      className="rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-dark"
                    >
                      👁 Lihat
                    </button>
                    <button
                      type="button"
                      disabled={busy === p.id || p.status === "approved"}
                      onClick={() => act(p, "approve")}
                      className="rounded-lg bg-green-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      ✓ Disetujui
                    </button>
                    <button
                      type="button"
                      disabled={busy === p.id}
                      onClick={() => act(p, "reject")}
                      className="rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-amber-600 disabled:opacity-50"
                    >
                      ✕ Tolak
                    </button>
                    <button
                      type="button"
                      disabled={busy === p.id}
                      onClick={() => act(p, "delete")}
                      className="rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
                    >
                      🗑 Hapus
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {viewing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setViewing(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-brand-deeper">{viewing.judul}</h3>
                <p className="text-sm text-zinc-500">
                  {TYPE_LABEL[viewing.type] ?? viewing.type}
                  {viewing.pengirim ? ` · Dikirim oleh ${viewing.pengirim}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewing(null)}
                className="rounded-lg px-2.5 py-1.5 text-sm font-bold text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800"
              >
                ✕ Tutup
              </button>
            </div>
            {viewing.ringkasan && (
              <p className="mb-4 text-sm font-semibold text-brand-deeper">
                {viewing.ringkasan}
              </p>
            )}
            <div
              className="article-body text-sm leading-relaxed text-zinc-700"
              dangerouslySetInnerHTML={{ __html: viewing.bodyHtml }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
