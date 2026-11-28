"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LogoUpdater({
  slug,
  currentLogo,
}: {
  slug: string;
  currentLogo: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const up = await fetch("/api/logo", { method: "POST", body: fd });
      const upData = await up.json().catch(() => null);
      if (!up.ok || !upData?.ok) {
        setMsg({ ok: false, text: upData?.error || "Gagal unggah logo." });
        return;
      }
      const res = await fetch("/api/ortom-logo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, logo: upData.path }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setMsg({ ok: false, text: data?.error || "Gagal menyimpan logo." });
        return;
      }
      setMsg({ ok: true, text: "Logo diperbarui ✓" });
      router.refresh();
    } catch {
      setMsg({ ok: false, text: "Gagal memperbarui logo." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
      {currentLogo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={currentLogo}
          alt="Logo"
          className="h-16 w-16 shrink-0 object-contain"
        />
      ) : (
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-xs font-bold text-brand">
          Logo
        </span>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-bold text-brand-deeper">Update Logo</h3>
        <p className="text-xs text-zinc-500">
          Ganti logo ortom (PNG/JPG/WEBP/SVG, maks 5MB). Langsung tersimpan.
        </p>
        <input
          type="file"
          accept=".png,.jpg,.jpeg,.webp,.svg"
          onChange={onFile}
          disabled={busy}
          className="mt-2 w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
        />
        {busy && <p className="mt-1 text-xs text-zinc-500">Mengunggah...</p>}
        {msg && (
          <p className={`mt-1 text-xs ${msg.ok ? "text-green-600" : "text-red-600"}`}>
            {msg.text}
          </p>
        )}
      </div>
    </div>
  );
}
