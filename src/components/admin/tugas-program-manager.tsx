"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TugasProgramManager({
  slug,
  tugas,
  program,
}: {
  slug: string;
  tugas: string[];
  program: string[];
}) {
  const router = useRouter();
  const [tugasText, setTugasText] = useState((tugas ?? []).join("\n"));
  const [programText, setProgramText] = useState((program ?? []).join("\n"));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function save() {
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/unit-detail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        tugas: tugasText.split("\n").map((s) => s.trim()).filter(Boolean),
        program: programText.split("\n").map((s) => s.trim()).filter(Boolean),
      }),
    });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal menyimpan." });
      return;
    }
    setMsg({ ok: true, text: "Tersimpan." });
    router.refresh();
  }

  return (
    <div className="rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold text-brand-deeper">Tugas Pokok & Program</h2>
      <p className="mt-1 text-sm text-zinc-500">
        Tulis satu item per baris. Perubahan langsung tampil di halaman publik.
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-500">
            Tugas Pokok
          </label>
          <textarea
            value={tugasText}
            onChange={(e) => setTugasText(e.target.value)}
            rows={5}
            className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-500">
            Program
          </label>
          <textarea
            value={programText}
            onChange={(e) => setProgramText(e.target.value)}
            rows={5}
            className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
        </div>
      </div>

      {msg && (
        <p
          className={`mt-3 rounded-lg px-3 py-2 text-sm ${
            msg.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          {msg.text}
        </p>
      )}

      <div className="mt-4">
        <button
          type="button"
          onClick={save}
          disabled={busy}
          className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {busy ? "Menyimpan..." : "Simpan Tugas & Program"}
        </button>
      </div>
    </div>
  );
}
