"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  isAdmin: boolean;
  majelisList: { slug: string; nama: string }[];
  ownSlug?: string | null;
};

export default function UploadForm({ isAdmin, majelisList, ownSlug }: Props) {
  const router = useRouter();
  const [majelisSlug, setMajelisSlug] = useState(ownSlug ?? majelisList[0]?.slug ?? "");
  const [event, setEvent] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    setFiles(Array.from(e.target.files ?? []));
    setMsg(null);
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (files.length === 0) {
      setMsg({ ok: false, text: "Pilih minimal satu file foto/video." });
      return;
    }
    setBusy(true);
    setMsg(null);
    const fd = new FormData();
    for (const f of files) fd.append("file", f);
    fd.append("majelis_slug", majelisSlug);
    if (event.trim()) fd.append("event", event.trim());
    let res: Response;
    try {
      res = await fetch("/api/upload", { method: "POST", body: fd });
    } catch {
      setBusy(false);
      setMsg({ ok: false, text: "Koneksi gagal. Coba lagi." });
      return;
    }
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      const detail = data?.error
        ? data.error
        : res.status === 413
          ? "Total file terlalu besar untuk server. Kurangi jumlah file atau ukurannya."
          : `Server error (HTTP ${res.status}). Coba lagi.`;
      setMsg({ ok: false, text: detail });
      return;
    }
    const n = data.uploaded ?? data.data?.length ?? files.length;
    setMsg({ ok: true, text: `Berhasil upload ${n} file.` });
    setFiles([]);
    setEvent("");
    if (inputRef.current) inputRef.current.value = "";
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
      <h3 className="text-sm font-bold text-brand-deeper">Upload Dokumentasi</h3>

      {isAdmin && (
        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-500">
            Lembaga tujuan
          </label>
          <select
            value={majelisSlug}
            onChange={(e) => setMajelisSlug(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand"
          >
            {majelisList.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.nama}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="mb-1 block text-xs font-semibold text-zinc-500">
          Nama Event / Kegiatan (opsional)
        </label>
        <input
          value={event}
          onChange={(e) => setEvent(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand"
          placeholder="Mis. Pengajian Ahad, 18 Nov 2026"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-zinc-500">
          Foto / Video (maks 200MB per file, bisa pilih banyak)
        </label>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={onPick}
          className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
        />
      </div>

      {files.length > 0 && (
        <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-3">
          <p className="text-xs font-bold text-zinc-600">
            {files.length} file dipilih
          </p>
          <ul className="mt-1.5 max-h-40 space-y-1 overflow-y-auto">
            {files.map((f, i) => (
              <li
                key={`${f.name}-${i}`}
                className="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 text-xs text-zinc-600"
              >
                <span className="min-w-0 truncate">
                  {f.name}
                  <span className="ml-2 text-zinc-400">
                    ({(f.size / 1024 / 1024).toFixed(1)} MB)
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  className="shrink-0 rounded px-1.5 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                  title="Hapus dari daftar"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {msg && (
        <p
          className={`rounded-lg px-3 py-2 text-sm ${
            msg.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          {msg.text}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="w-full rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
      >
        {busy ? "Mengupload..." : `Upload ${files.length > 0 ? `(${files.length} file)` : ""}`}
      </button>
    </form>
  );
}
