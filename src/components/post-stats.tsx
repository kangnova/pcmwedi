"use client";

import { useEffect, useState } from "react";
import ShareButtons from "@/components/share-buttons";

// Statistik postingan publik: suka, pengunjung, dibagikan, salin tautan.
// View & like dicatat sekali per sesi per postingan (sessionStorage) agar
// refresh tidak menggandakan; share & copy dicatat setiap kali tombol diklik.
export default function PostStats({
  id,
  title,
  views,
  shares,
  copies,
  likes,
}: {
  id: number;
  title: string;
  views: number;
  shares: number;
  copies: number;
  likes: number;
}) {
  const [v, setV] = useState(views);
  const [s, setS] = useState(shares);
  const [c, setC] = useState(copies);
  const [lk, setLk] = useState(likes);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    try {
      const viewKey = `pcmwedi-view:${id}`;
      if (!sessionStorage.getItem(viewKey)) {
        sessionStorage.setItem(viewKey, "1");
        fetch("/api/posts/stats", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, action: "view" }),
        }).catch(() => {});
        setV((n) => n + 1);
      }
      if (sessionStorage.getItem(`pcmwedi-like:${id}`)) {
        setLiked(true);
      }
    } catch {
      /* abaikan */
    }
  }, [id]);

  function post(action: "share" | "copy" | "like") {
    fetch("/api/posts/stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action }),
    }).catch(() => {});
  }

  function onShare() {
    setS((n) => n + 1);
    post("share");
  }

  function onCopy() {
    setC((n) => n + 1);
    post("copy");
  }

  function onLike() {
    if (liked) return;
    setLiked(true);
    setLk((n) => n + 1);
    post("like");
    try {
      sessionStorage.setItem(`pcmwedi-like:${id}`, "1");
    } catch {
      /* abaikan */
    }
  }

  return (
    <div className="rounded-2xl border border-brand-mint bg-white px-4 py-3 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-500">
        <button
          type="button"
          onClick={onLike}
          disabled={liked}
          aria-pressed={liked}
          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
            liked
              ? "cursor-default bg-red-50 text-red-600 ring-1 ring-red-200"
              : "border border-brand text-brand hover:bg-brand-mist"
          }`}
        >
          {liked ? "❤️" : "🤍"} Suka · {lk}
        </button>
        <span className="inline-flex items-center gap-1.5" title="Jumlah pengunjung">
          👁 <b className="text-brand-deeper">{v}</b> pengunjung
        </span>
        <span className="inline-flex items-center gap-1.5" title="Jumlah dibagikan">
          📤 <b className="text-brand-deeper">{s}</b> dibagikan
        </span>
        <span className="inline-flex items-center gap-1.5" title="Jumlah salin tautan">
          🔗 <b className="text-brand-deeper">{c}</b> salin tautan
        </span>
      </div>
      <ShareButtons title={title} onShare={onShare} onCopy={onCopy} />
    </div>
  );
}
