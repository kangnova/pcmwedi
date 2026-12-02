"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadVariant } from "@/lib/img";

export type ReviewFile = {
  id: number;
  type: string;
  url: string;
  name: string;
  caption: string | null;
  status: "pending" | "approved" | "rejected";
};

export type ReviewGroup = {
  key: string;
  unit_slug: string;
  unit: string;
  category: string;
  event: string | null;
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  created_at: string;
  files: ReviewFile[];
};

type Status = "pending" | "approved" | "rejected";

function groupStatus(g: ReviewGroup): Status | "mixed" {
  if (g.approved === g.total) return "approved";
  if (g.rejected === g.total) return "rejected";
  if (g.pending > 0) return "pending";
  return "mixed";
}

const STATUS_META: Record<Status | "mixed", { label: string; cls: string }> = {
  pending: { label: "Menunggu", cls: "bg-amber-50 text-amber-700 ring-amber-200" },
  approved: { label: "Disetujui", cls: "bg-green-50 text-green-700 ring-green-200" },
  rejected: { label: "Ditolak", cls: "bg-red-50 text-red-600 ring-red-200" },
  mixed: { label: "Campuran", cls: "bg-zinc-100 text-zinc-600 ring-zinc-200" },
};

const CATEGORY_LABEL: Record<string, string> = {
  majelis: "Majelis",
  lembaga: "Lembaga",
  prm: "PRM",
  ortom: "Ortom",
  umum: "Umum",
  unknown: "Lainnya",
};

type Filter = "all" | Status;

export default function DocumentationReview({ groups }: { groups: ReviewGroup[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [viewing, setViewing] = useState<ReviewGroup | null>(null);

  async function act(g: ReviewGroup, action: "approve" | "reject" | "delete") {
    if (action === "delete") {
      const ok = window.confirm(
        `Hapus permanen seluruh dokumentasi "${g.event ?? "Dokumentasi Umum"}" dari ${g.unit}? Tindakan ini tidak bisa dibatalkan.`,
      );
      if (!ok) return;
    }
    setBusy(g.key);
    try {
      await fetch("/api/media/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          unit_slug: g.unit_slug,
          event: g.event ?? "",
          action,
        }),
      });
    } finally {
      setBusy(null);
    }
    router.refresh();
  }

  const counts = {
    all: groups.length,
    pending: groups.filter((g) => groupStatus(g) === "pending").length,
    approved: groups.filter((g) => groupStatus(g) === "approved").length,
    rejected: groups.filter((g) => groupStatus(g) === "rejected").length,
  };

  const filtered = groups.filter(
    (g) => filter === "all" || groupStatus(g) === filter,
  );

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
          Tidak ada dokumentasi dengan status ini.
        </p>
      ) : (
        <div className="space-y-3">
          {filtered.map((g) => {
            const st = groupStatus(g);
            const meta = STATUS_META[st];
            return (
              <div
                key={g.key}
                className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-sm font-bold text-brand-deeper">
                        {g.unit}
                      </span>
                      <span className="rounded-full bg-brand-mist px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand">
                        {CATEGORY_LABEL[g.category] ?? g.category}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ${meta.cls}`}
                      >
                        {meta.label}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm text-zinc-600">
                      📁 {g.event ?? "Dokumentasi Umum"}
                      <span className="ml-2 text-xs text-zinc-400">
                        {g.total} file
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Terakhir dikirim: {new Date(g.created_at + "Z").toLocaleString("id-ID")}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setViewing(g)}
                      className="rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-dark"
                    >
                      👁 Lihat File
                    </button>
                    <button
                      type="button"
                      disabled={busy === g.key || st === "approved"}
                      onClick={() => act(g, "approve")}
                      className="rounded-lg bg-green-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      ✓ Disetujui
                    </button>
                    <button
                      type="button"
                      disabled={busy === g.key}
                      onClick={() => act(g, "reject")}
                      className="rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-amber-600 disabled:opacity-50"
                    >
                      ✕ Tolak
                    </button>
                    <button
                      type="button"
                      disabled={busy === g.key}
                      onClick={() => act(g, "delete")}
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
            className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-brand-deeper">
                  Pratinjau Dokumentasi
                </h3>
                <p className="text-sm text-zinc-500">
                  {viewing.unit} — {viewing.event ?? "Dokumentasi Umum"} (
                  {viewing.files.length} file)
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

            {viewing.files.length === 0 ? (
              <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-400">
                Tidak ada file.
              </p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {viewing.files.map((f) => (
                  <div
                    key={f.id}
                    className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
                  >
                    {f.type === "video" ? (
                      <video
                        src={uploadVariant(f.url, 320)}
                        controls
                        preload="metadata"
                        className="aspect-[4/3] w-full bg-black object-contain"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={uploadVariant(f.url, 320)}
                        alt={f.name}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    )}
                    <div className="space-y-1 p-3">
                      <p className="truncate text-sm font-semibold text-zinc-700">
                        {f.name}
                      </p>
                      {f.caption && (
                        <p className="truncate text-xs text-zinc-400">{f.caption}</p>
                      )}
                      <a
                        href={f.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block text-xs font-bold text-brand hover:underline"
                      >
                        Buka di tab baru ↗
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
