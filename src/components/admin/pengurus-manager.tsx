"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";

export type PengurusItem = {
  id: number;
  nama: string;
  jabatan: string;
};

const JABATAN_UMUM = ["Ketua", "Sekretaris", "Bendahara", "Anggota"];

const JABATAN_LABEL: Record<string, string> = {
  ketua: "Ketua",
  sekretaris: "Sekretaris",
  bendahara: "Bendahara",
  anggota: "Anggota",
};

export default function PengurusManager({
  unitSlug,
  pengurus,
  templateJabatan = [],
}: {
  unitSlug: string;
  pengurus: PengurusItem[];
  templateJabatan?: string[];
}) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [nama, setNama] = useState("");
  const [jabatan, setJabatan] = useState("Ketua");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const suggestions = Array.from(new Set([...JABATAN_UMUM, ...templateJabatan]));

  function startNew() {
    setEditing(true);
    setEditingId(null);
    setNama("");
    setJabatan("Ketua");
    setMsg(null);
  }

  function startEdit(p: PengurusItem) {
    setEditing(true);
    setEditingId(p.id);
    setNama(p.nama);
    setJabatan(JABATAN_LABEL[p.jabatan] ?? p.jabatan ?? "Anggota");
    setMsg(null);
  }

  function cancel() {
    setEditing(false);
    setEditingId(null);
    setMsg(null);
  }

  async function save() {
    if (!nama.trim()) {
      setMsg({ ok: false, text: "Nama wajib diisi." });
      return;
    }
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/pengurus", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingId ?? undefined,
        unit_slug: unitSlug,
        nama: nama.trim(),
        jabatan: jabatan.trim(),
      }),
    });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal menyimpan." });
      return;
    }
    setEditing(false);
    setEditingId(null);
    router.refresh();
  }

  async function del(id: number) {
    if (!window.confirm("Hapus pengurus ini?")) return;
    await fetch(`/api/pengurus?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  async function onFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!/\.xlsx$/i.test(file.name)) {
      setMsg({
        ok: false,
        text: "File harus berformat .xlsx (hasil download template).",
      });
      return;
    }
    if (
      !window.confirm(
        "Upload akan mengganti seluruh susunan pengurus yang ada dengan data dari template. Lanjutkan?",
      )
    ) {
      return;
    }
    setBusy(true);
    setMsg(null);
    const fd = new FormData();
    fd.append("unit", unitSlug);
    fd.append("file", file);
    const res = await fetch("/api/pengurus/import", { method: "POST", body: fd });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal mengimpor file." });
      return;
    }
    setMsg({ ok: true, text: `${data.count} pengurus berhasil diimpor.` });
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-zinc-500">{pengurus.length} pengurus</p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="rounded-xl border border-brand-mint bg-white px-4 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand-mist disabled:opacity-60"
          >
            ⬆ Upload Template
          </button>
          <button
            type="button"
            onClick={startNew}
            disabled={busy}
            className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
          >
            + Tambah Pengurus
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          className="hidden"
          onChange={onFileChange}
        />
      </div>

      {msg && (
        <p
          className={`rounded-lg px-3 py-2 text-sm ${
            msg.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          {msg.text}
        </p>
      )}

      {editing && (
        <div className="space-y-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-brand-deeper">
            {editingId ? "Edit Pengurus" : "Pengurus Baru"}
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Nama
            </label>
            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="mis. H. Ahmad Fauzi, S.Pd.I."
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Jabatan
            </label>
            <input
              list="jabatan-suggestions"
              value={jabatan}
              onChange={(e) => setJabatan(e.target.value)}
              placeholder="mis. Ketua, Seksi Manasik Haji"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
            <datalist id="jabatan-suggestions">
              {suggestions.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={save}
              disabled={busy}
              className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
            >
              {busy ? "Menyimpan..." : "Simpan"}
            </button>
            <button
              type="button"
              onClick={cancel}
              className="rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-600"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {pengurus.length === 0 && !editing ? (
        <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-400">
          Belum ada susunan pengurus. Klik &quot;Tambah Pengurus&quot; atau
          &quot;Upload Template&quot; untuk mulai.
        </p>
      ) : (
        <div className="space-y-3">
          {pengurus.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-bold text-brand-deeper">{p.nama}</h4>
                  <span className="inline-flex rounded-full bg-brand-mint px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand">
                    {JABATAN_LABEL[p.jabatan] ?? p.jabatan}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => startEdit(p)}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-brand hover:bg-brand-mist"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => del(p.id)}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
