"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function GalleryUpload() {
  const router = useRouter();
  const [event, setEvent] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!event.trim()) {
      setMsg({ ok: false, text: "Isi nama event/kegiatan terlebih dahulu." });
      return;
    }
    if (files.length === 0) {
      setMsg({ ok: false, text: "Pilih minimal satu foto/video." });
      return;
    }
    setBusy(true);
    setMsg(null);
    let ok = 0;
    let fail = 0;
    for (const f of files) {
      const fd = new FormData();
      fd.append("file", f);
      fd.append("majelis_slug", "umum");
      fd.append("event", event.trim());
      try {
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json().catch(() => null);
        if (res.ok && data?.ok) ok += 1;
        else fail += 1;
      } catch {
        fail += 1;
      }
    }
    setBusy(false);
    if (fail === 0) {
      setMsg({ ok: true, text: `${ok} file berhasil diunggah ke "${event.trim()}".` });
      setEvent("");
      setFiles([]);
      if (inputRef.current) inputRef.current.value = "";
    } else {
      setMsg({ ok: false, text: `${ok} berhasil, ${fail} gagal. Coba lagi untuk yang gagal.` });
    }
    router.refresh();
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm"
    >
      <div>
        <h3 className="text-sm font-bold text-brand-deeper">Buat Album Baru</h3>
        <p className="mt-0.5 text-xs text-zinc-500">
          Album umum tingkat PCM Wedi (tidak terafiliasi majelis tertentu).
        </p>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-zinc-500">
          Nama Event / Kegiatan
        </label>
        <input
          value={event}
          onChange={(e) => setEvent(e.target.value)}
          placeholder="mis. Pengajian Akbar, Tabligh Akbar, Resepsi Milad..."
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-zinc-500">
          Foto / Video (bisa pilih banyak)
        </label>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
          className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
        />
      </div>

      {files.length > 0 && (
        <p className="text-xs font-semibold text-zinc-500">
          {files.length} file dipilih
        </p>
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
        {busy ? "Mengunggah..." : "Upload ke Album"}
      </button>
    </form>
  );
}
