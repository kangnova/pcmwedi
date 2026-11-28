"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatTanggal } from "@/lib/format";

export type ProgramItem = {
  id: number;
  judul: string;
  deskripsi: string;
  tahun: string;
  terealisasi: number;
  tanggal_pelaksanaan: string;
};

export default function ProgramManager({
  majelisSlug,
  programs,
}: {
  majelisSlug: string;
  programs: ProgramItem[];
}) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [tahun, setTahun] = useState("");
  const [terealisasi, setTerealisasi] = useState(false);
  const [tanggalPelaksanaan, setTanggalPelaksanaan] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function startNew() {
    setEditing(true);
    setEditingId(null);
    setJudul("");
    setDeskripsi("");
    setTahun("");
    setTerealisasi(false);
    setTanggalPelaksanaan("");
    setMsg(null);
  }

  function startEdit(p: ProgramItem) {
    setEditing(true);
    setEditingId(p.id);
    setJudul(p.judul);
    setDeskripsi(p.deskripsi);
    setTahun(p.tahun);
    setTerealisasi(!!p.terealisasi);
    setTanggalPelaksanaan(p.tanggal_pelaksanaan ?? "");
    setMsg(null);
  }

  function cancel() {
    setEditing(false);
    setEditingId(null);
    setMsg(null);
  }

  async function save() {
    if (!judul.trim()) {
      setMsg({ ok: false, text: "Nama program wajib diisi." });
      return;
    }
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/program", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingId ?? undefined,
        majelis_slug: majelisSlug,
        judul: judul.trim(),
        deskripsi: deskripsi.trim(),
        tahun: tahun.trim(),
        terealisasi: terealisasi ? 1 : 0,
        tanggal_pelaksanaan: tanggalPelaksanaan,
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
    if (!window.confirm("Hapus program ini?")) return;
    await fetch(`/api/program?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-500">{programs.length} program kerja</p>
        <button
          type="button"
          onClick={startNew}
          className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
        >
          + Tambah Program
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-brand-deeper">
            {editingId ? "Edit Program" : "Program Baru"}
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Nama Program
            </label>
            <input
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="mis. Kajian Tarjih Bulanan"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Deskripsi / Target
            </label>
            <textarea
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              rows={3}
              placeholder="Tujuan, sasaran, atau keterangan program..."
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Periode / Tahun
              </label>
              <input
                value={tahun}
                onChange={(e) => setTahun(e.target.value)}
                placeholder="mis. 2026"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Tanggal Dilaksanakan
              </label>
              <input
                type="date"
                value={tanggalPelaksanaan}
                onChange={(e) => setTanggalPelaksanaan(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-zinc-200 px-3 py-2.5">
            <input
              type="checkbox"
              checked={terealisasi}
              onChange={(e) => setTerealisasi(e.target.checked)}
              className="h-4 w-4 accent-brand"
            />
            <span className="text-sm font-semibold text-zinc-700">
              Terealisasi (sudah dilaksanakan)
            </span>
          </label>

          {msg && (
            <p
              className={`rounded-lg px-3 py-2 text-sm ${
                msg.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
              }`}
            >
              {msg.text}
            </p>
          )}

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

      {programs.length === 0 && !editing ? (
        <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-400">
          Belum ada program kerja. Klik &quot;Tambah Program&quot; untuk mulai.
        </p>
      ) : (
        <div className="space-y-3">
          {programs.map((p) => {
            const tgl = formatTanggal(p.tanggal_pelaksanaan);
            const done = !!p.terealisasi;
            return (
              <div
                key={p.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-bold text-brand-deeper">{p.judul}</h4>
                    {p.tahun && (
                      <span className="text-xs font-semibold text-zinc-400">
                        {p.tahun}
                      </span>
                    )}
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        done ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {done ? "✓ Terealisasi" : "Belum"}
                    </span>
                  </div>
                  {p.deskripsi && (
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {p.deskripsi}
                    </p>
                  )}
                  {tgl && (
                    <p className="mt-1.5 text-xs font-semibold text-zinc-500">
                      📅 Dilaksanakan: {tgl}
                    </p>
                  )}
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
            );
          })}
        </div>
      )}
    </div>
  );
}
