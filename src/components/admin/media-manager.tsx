"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadVariant } from "@/lib/img";

export type MediaItem = {
  id: number;
  type: string;
  url: string;
  caption: string | null;
  event: string | null;
  status: string;
  created_at: string;
};

const STATUS_BADGE: Record<string, { label: string; cls: string }> = {
  pending: { label: "Menunggu verifikasi", cls: "bg-amber-500/90 text-white" },
  approved: { label: "Disetujui", cls: "bg-green-600/90 text-white" },
  rejected: { label: "Ditolak", cls: "bg-red-600/90 text-white" },
};

export default function MediaManager({ items }: { items: MediaItem[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<number | null>(null);

  async function del(id: number) {
    if (!window.confirm("Hapus file ini?")) return;
    setBusy(id);
    const res = await fetch(`/api/media?id=${id}`, { method: "DELETE" });
    const data = await res.json().catch(() => null);
    setBusy(null);
    if (data?.ok) router.refresh();
  }

  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-400">
        Belum ada dokumentasi. Upload foto/video pertama di atas.
      </p>
    );
  }

  // Kelompokkan per event/kegiatan
  const groups = new Map<string, MediaItem[]>();
  for (const m of items) {
    const key = m.event ?? "Dokumentasi Umum";
    const arr = groups.get(key) ?? [];
    arr.push(m);
    groups.set(key, arr);
  }

  return (
    <div className="space-y-7">
      {[...groups.entries()].map(([eventName, rows]) => (
        <div key={eventName}>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-brand-deeper">
            <span className="text-base">📁</span> {eventName}
            <span className="text-xs font-normal text-zinc-400">
              ({rows.length} file)
            </span>
          </h3>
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
                {m.caption && (
                  <p className="truncate px-2 py-1.5 text-xs text-zinc-600">
                    {m.caption}
                  </p>
                )}
                <span
                  className={`absolute left-1.5 top-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                    STATUS_BADGE[m.status]?.cls ?? "bg-zinc-500/90 text-white"
                  }`}
                >
                  {STATUS_BADGE[m.status]?.label ?? m.status}
                </span>
                <button
                  type="button"
                  onClick={() => del(m.id)}
                  disabled={busy === m.id}
                  className="absolute right-1.5 top-1.5 rounded-lg bg-black/60 px-2 py-1 text-xs font-bold text-white opacity-0 transition-opacity hover:bg-red-600 group-hover:opacity-100 disabled:opacity-50"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
