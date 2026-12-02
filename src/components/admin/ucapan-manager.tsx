"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadVariant } from "@/lib/img";

export type UcapanItem = {
  id: number;
  jenis: string;
  judul: string;
  subjudul: string;
  tema: string;
  keterangan: string;
  pesan: string;
  gambar: string;
  urutan: number;
  aktif: number;
};

export default function UcapanManager({ items }: { items: UcapanItem[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [jenis, setJenis] = useState<"ucapan" | "pengumuman">("ucapan");
  const [judul, setJudul] = useState("");
  const [subjudul, setSubjudul] = useState("");
  const [tema, setTema] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [pesan, setPesan] = useState("");
  const [gambar, setGambar] = useState("");
  const [urutan, setUrutan] = useState(0);
  const [aktif, setAktif] = useState(true);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function resetForm() {
    setJenis("ucapan");
    setJudul("");
    setSubjudul("");
    setTema("");
    setKeterangan("");
    setPesan("");
    setGambar("");
    setUrutan(0);
    setAktif(true);
    setMsg(null);
  }

  function startNew() {
    setEditing(true);
    setEditingId(null);
    resetForm();
  }

  function startEdit(u: UcapanItem) {
    setEditing(true);
    setEditingId(u.id);
    setJenis(u.jenis === "pengumuman" ? "pengumuman" : "ucapan");
    setJudul(u.judul ?? "");
    setSubjudul(u.subjudul ?? "");
    setTema(u.tema ?? "");
    setKeterangan(u.keterangan ?? "");
    setPesan(u.pesan ?? "");
    setGambar(u.gambar ?? "");
    setUrutan(u.urutan ?? 0);
    setAktif(!!u.aktif);
    setMsg(null);
  }

  function cancel() {
    setEditing(false);
    setEditingId(null);
    setMsg(null);
  }

  async function onImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/ucapan/upload", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setMsg({ ok: false, text: data?.error || "Gagal mengunggah gambar." });
        return;
      }
      setGambar(data.path);
    } catch {
      setMsg({ ok: false, text: "Gagal mengunggah gambar." });
    } finally {
      setUploading(false);
    }
  }

  function clearImage() {
    setGambar("");
  }

  async function save() {
    if (!judul.trim()) {
      setMsg({ ok: false, text: "Judul wajib diisi." });
      return;
    }
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/ucapan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingId ?? undefined,
        jenis,
        judul: judul.trim(),
        subjudul: subjudul.trim(),
        tema: tema.trim(),
        keterangan: keterangan.trim(),
        pesan: pesan.trim(),
        gambar,
        urutan,
        aktif: aktif ? 1 : 0,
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
    if (!window.confirm("Hapus item ini?")) return;
    await fetch(`/api/ucapan?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-500">{items.length} item</p>
        <button
          type="button"
          onClick={startNew}
          className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
        >
          + Tambah
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-brand-deeper">
            {editingId ? "Edit" : "Baru"}
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Jenis
            </label>
            <div className="flex gap-2">
              {(["ucapan", "pengumuman"] as const).map((j) => (
                <button
                  key={j}
                  type="button"
                  onClick={() => setJenis(j)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                    jenis === j
                      ? "bg-brand text-white"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  {j === "ucapan" ? "Ucapan" : "Pengumuman"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Judul (wajib)
              </label>
              <input
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                placeholder={
                  jenis === "ucapan"
                    ? "mis. Selamat & Sukses"
                    : "mis. Pengumuman Rapat Kerja"
                }
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Sub-judul
              </label>
              <input
                value={subjudul}
                onChange={(e) => setSubjudul(e.target.value)}
                placeholder="mis. Tanwir dan Milad ke-114 Muhammadiyah"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Tema / Tagline
              </label>
              <input
                value={tema}
                onChange={(e) => setTema(e.target.value)}
                placeholder='mis. "Bersama Satukan Bangsa"'
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Keterangan (tempat &amp; tanggal)
              </label>
              <input
                value={keterangan}
                onChange={(e) => setKeterangan(e.target.value)}
                placeholder="mis. Palu, 13-15 November 2026 M"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Pesan / Isi
            </label>
            <textarea
              value={pesan}
              onChange={(e) => setPesan(e.target.value)}
              rows={5}
              placeholder="Tulis isi ucapan / pengumuman di sini. Boleh lebih dari satu paragraf."
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Gambar (poster / foto)
            </label>
            <div className="flex items-start gap-4">
              {gambar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={uploadVariant(gambar, 640)}
                  alt="Pratinjau"
                  className="h-24 w-40 shrink-0 rounded-xl border border-zinc-200 object-contain"
                />
              ) : (
                <span className="flex h-24 w-40 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-xs text-zinc-400">
                  Belum ada gambar
                </span>
              )}
              <div className="flex-1">
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp"
                  onChange={onImage}
                  disabled={uploading}
                  className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
                />
                {uploading && (
                  <p className="mt-1 text-xs text-zinc-500">Mengunggah...</p>
                )}
                {gambar && (
                  <button
                    type="button"
                    onClick={clearImage}
                    className="mt-2 text-xs font-semibold text-red-600 hover:underline"
                  >
                    Hapus Gambar
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Urutan Tampil (kecil = paling atas)
              </label>
              <input
                type="number"
                value={urutan}
                onChange={(e) => setUrutan(Number(e.target.value || 0))}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-zinc-200 px-3 py-2.5">
            <input
              type="checkbox"
              checked={aktif}
              onChange={(e) => setAktif(e.target.checked)}
              className="h-4 w-4 accent-brand"
            />
            <span className="text-sm font-semibold text-zinc-700">
              Aktif (tampil di beranda publik)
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
              disabled={busy || uploading}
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

      {items.length === 0 && !editing ? (
        <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-400">
          Belum ada item. Klik &quot;Tambah&quot; untuk mulai.
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((u) => (
            <div
              key={u.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      u.jenis === "pengumuman"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-brand-mist text-brand"
                    }`}
                  >
                    {u.jenis === "pengumuman" ? "Pengumuman" : "Ucapan"}
                  </span>
                  <h4 className="font-bold text-brand-deeper">{u.judul}</h4>
                  {u.subjudul && (
                    <span className="text-sm text-zinc-500">· {u.subjudul}</span>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      u.aktif ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-400"
                    }`}
                  >
                    {u.aktif ? "Aktif" : "Nonaktif"}
                  </span>
                </div>
                {u.keterangan && (
                  <p className="mt-1 text-sm text-zinc-500">{u.keterangan}</p>
                )}
                {u.gambar && (
                  <p className="mt-1 text-xs text-zinc-400">Ada gambar</p>
                )}
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => startEdit(u)}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-brand hover:bg-brand-mist"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => del(u.id)}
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
