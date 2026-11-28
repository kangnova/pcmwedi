"use client";

import { useEffect, useState } from "react";

function buildShareUrl(
  kind: "wa" | "fb" | "x" | "tg",
  url: string,
  title: string,
): string {
  switch (kind) {
    case "wa":
      return `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`;
    case "fb":
      return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    case "x":
      return `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
    case "tg":
      return `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
  }
}

const ITEMS: {
  kind: "wa" | "fb" | "x" | "tg";
  label: string;
  cls: string;
}[] = [
  { kind: "wa", label: "WhatsApp", cls: "bg-[#25D366] hover:bg-[#1ebe5b]" },
  { kind: "fb", label: "Facebook", cls: "bg-[#1877F2] hover:bg-[#0f66d0]" },
  { kind: "x", label: "X / Twitter", cls: "bg-zinc-900 hover:bg-zinc-700" },
  { kind: "tg", label: "Telegram", cls: "bg-[#26A5E4] hover:bg-[#1a90cb]" },
];

export default function ShareButtons({
  title,
  onShare,
  onCopy,
}: {
  title: string;
  onShare?: () => void;
  onCopy?: () => void;
}) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  async function copy() {
    if (!url) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      const v = window.prompt("Salin tautan ini:", url);
      ok = v !== null;
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      onCopy?.();
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-zinc-500">Bagikan:</span>
      {ITEMS.map((it) => (
        <a
          key={it.kind}
          href={url ? buildShareUrl(it.kind, url, title) : undefined}
          target="_blank"
          rel="noreferrer"
          onClick={() => onShare?.()}
          className={`rounded-full px-3.5 py-1.5 text-xs font-bold text-white transition-colors ${it.cls}`}
        >
          {it.label}
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        className="rounded-full border border-brand px-3.5 py-1.5 text-xs font-bold text-brand transition-colors hover:bg-brand-mist"
      >
        {copied ? "✓ Tersalin" : "🔗 Salin tautan"}
      </button>
    </div>
  );
}
