"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadVariant } from "@/lib/img";

export type GalleryItem = {
  id: number;
  majelis_slug: string;
  majelis: string;
  type: string;
  url: string;
  caption: string | null;
  event: string | null;
  status: string;
  created_at: string;
};

type PageSize = 10 | 50 | 100 | "all";

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  pending: { label: "Menunggu", cls: "bg-amber-500/90 text-white" },
  approved: { label: "Lolos", cls: "bg-green-600/90 text-white" },
  rejected: { label: "Ditolak", cls: "bg-red-600/90 text-white" },
};

function parsePageSize(v: string): PageSize {
  if (v === "all") return "all";
  const n = Number(v);
  return n === 50 ? 50 : n === 100 ? 100 : 10;
}

export default function GalleryManager({ items }: { items: GalleryItem[] }) {
  const router = useRouter();
  const [editId, setEditId] = useState<number | null>(null);
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState<number | null>(null);
  // Kategori yang sedang dibuka (default: semuanya disembunyikan)
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set());
  // Paginasi kategori
  const [pageSize, setPageSize] = useState<PageSize>(10);
  const [page, setPage] = useState(1);

  function toggleGroup(key: string) {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  async function saveCaption(id: number) {
    setBusy(id);
    const res = await fetch("/api/media", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, caption }),
    });
    await res.json().catch(() => null);
    setBusy(null);
    setEditId(null);
    router.refresh();
  }

  async function del(id: number) {
    if (!window.confirm("Hapus file ini?")) return;
    setBusy(id);
    await fetch(`/api/media?id=${id}`, { method: "DELETE" });
    setBusy(null);
    router.refresh();
  }

  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-400">
        Belum ada dokumentasi yang diunggah.
      </p>
    );
  }

  // Kelompokkan per lembaga + event
  const groupsMap = new Map<string, { majelis: string; rows: GalleryItem[] }>();
  for (const m of items) {
    const key = `${m.majelis_slug}::${m.event ?? ""}`;
    const g = groupsMap.get(key) ?? { majelis: m.majelis, rows: [] };
    g.rows.push(m);
    groupsMap.set(key, g);
  }
  const groups = [...groupsMap.entries()].map(([key, g]) => ({ key, ...g }));

  const total = groups.length;
  const effectiveSize = pageSize === "all" ? total : pageSize;
  const totalPages =
    pageSize === "all" ? 1 : Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * effectiveSize;
  const pageGroups = groups.slice(start, start + effectiveSize);

  function changePageSize(v: PageSize) {
    setPageSize(v);
    setPage(1);
  }

  const toolbar = (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm">
      <div className="text-sm text-zinc-600">
        <span className="font-bold text-brand-deeper">{total}</span> kategori
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500">
          Tampilkan
          <select
            value={pageSize === "all" ? "all" : String(pageSize)}
            onChange={(e) => changePageSize(parsePageSize(e.target.value))}
            className="rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-xs outline-none focus:border-brand"
          >
            <option value="10">10</option>
            <option value="50">50</option>
            <option value="100">100</option>
            <option value="all">Semua</option>
          </select>
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage(Math.max(1, safePage - 1))}
            disabled={safePage <= 1}
            className="rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-bold text-zinc-600 hover:bg-brand-mist disabled:opacity-40"
          >
            ‹ Prev
          </button>
          <span className="text-xs font-semibold text-zinc-600">
            Hal {safePage} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage >= totalPages}
            className="rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-bold text-zinc-600 hover:bg-brand-mist disabled:opacity-40"
          >
            Next ›
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {toolbar}

      {pageGroups.map(({ key, majelis, rows }) => {
        const eventName = rows[0].event ?? "Dokumentasi Umum";
        const isOpen = openGroups.has(key);
        return (
          <div key={key} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => toggleGroup(key)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-brand-mist/60"
            >
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 text-sm font-bold text-brand-deeper">
                  <span className="text-base">📁</span>
                  <span className="truncate">{eventName}</span>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-500">
                    {rows.length}
                  </span>
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-accent-600">
                  {majelis}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold ${
                  isOpen ? "bg-brand-mint text-brand" : "bg-brand text-white"
                }`}
              >
                {isOpen ? "Hide" : "Show"}
              </span>
            </button>

            {isOpen && (
              <div className="border-t border-zinc-100 p-4">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {rows.map((m) => (
                    <div
                      key={m.id}
                      className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white"
                    >
                      {m.type === "video" ? (
                        <video
                          src={uploadVariant(m.url, 640)}
                          controls
                          preload="metadata"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={uploadVariant(m.url, 640)}
                          alt={m.caption ?? eventName}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      )}

                      <span
                        className={`absolute left-1.5 top-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                          STATUS_BADGE[m.status]?.cls ?? "bg-zinc-500/90 text-white"
                        }`}
                      >
                        {STATUS_BADGE[m.status]?.label ?? m.status}
                      </span>

                      <div className="p-2">
                        {editId === m.id ? (
                          <div className="space-y-1">
                            <input
                              value={caption}
                              onChange={(e) => setCaption(e.target.value)}
                              autoFocus
                              placeholder="Keterangan..."
                              className="w-full rounded-lg border border-zinc-200 px-2 py-1 text-xs outline-none focus:border-brand"
                            />
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => saveCaption(m.id)}
                                disabled={busy === m.id}
                                className="flex-1 rounded-lg bg-brand px-2 py-1 text-xs font-bold text-white disabled:opacity-60"
                              >
                                Simpan
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditId(null)}
                                className="rounded-lg border border-zinc-200 px-2 py-1 text-xs text-zinc-500"
                              >
                                Batal
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-xs text-zinc-600">
                              {m.caption || "Tanpa keterangan"}
                            </p>
                            <div className="flex shrink-0 gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditId(m.id);
                                  setCaption(m.caption ?? "");
                                }}
                                className="rounded px-1.5 py-0.5 text-xs font-semibold text-brand hover:bg-brand-mist"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => del(m.id)}
                                disabled={busy === m.id}
                                className="rounded px-1.5 py-0.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                              >
                                Hapus
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {totalPages > 1 && toolbar}
    </div>
  );
}
