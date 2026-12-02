"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import CameraPhotoButton from "@/components/admin/camera-photo-capture";
import { uploadVariant } from "@/lib/img";

export type DokumentasiItem = {
  id: number;
  judul: string;
  keterangan: string;
  tanggal: string;
  gambar: string[];
  urutan: number;
  created_at: string;
};

const inp =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";
const lbl = "mb-1 block text-xs font-semibold text-zinc-600";

function formatTanggal(iso: string): string {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export default function LautmuDokumentasi({
  doks,
}: {
  doks: DokumentasiItem[];
}) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({ judul: "", keterangan: "", tanggal: "" });
  const [gambar, setGambar] = useState<string[]>([]); // path yang sudah tersimpan
  const [newItems, setNewItems] = useState<{ file: File; url: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<DokumentasiItem | null>(null);

  function onPickFile(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setNewItems((prev) => [
      ...prev,
      ...files.map((file) => ({ file, url: URL.createObjectURL(file) })),
    ]);
  }

  function removeNewFile(index: number) {
    setNewItems((prev) => {
      const next = prev.filter((_, i) => i !== index);
      URL.revokeObjectURL(prev[index].url);
      return next;
    });
  }

  function removeExisting(path: string) {
    setGambar((prev) => prev.filter((p) => p !== path));
  }

  function resetForm() {
    setEditing(null);
    setForm({ judul: "", keterangan: "", tanggal: "" });
    setGambar([]);
    for (const it of newItems) URL.revokeObjectURL(it.url);
    setNewItems([]);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      let finalPaths = [...gambar];

      if (newItems.length > 0) {
        const fd = new FormData();
        for (const it of newItems) fd.append("file", it.file);
        const res = await fetch("/api/lautmu/dokumentasi/upload", {
          method: "POST",
          body: fd,
        });
        const j = await res.json();
        if (!res.ok) throw new Error(j?.error || "Gagal upload foto.");
        finalPaths = finalPaths.concat(j.paths ?? []);
      }

      if (finalPaths.length === 0) {
        throw new Error("Pilih minimal satu foto dokumentasi.");
      }

      const res = await fetch("/api/lautmu/dokumentasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing?.id,
          judul: form.judul,
          keterangan: form.keterangan,
          tanggal: form.tanggal,
          gambar: finalPaths,
        }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j?.error || "Gagal menyimpan.");
      resetForm();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setBusy(false);
    }
  }

  function startEdit(d: DokumentasiItem) {
    setEditing(d);
    setForm({ judul: d.judul, keterangan: d.keterangan, tanggal: d.tanggal });
    setGambar(d.gambar);
    setNewItems([]);
    if (fileRef.current) fileRef.current.value = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function hapus(d: DokumentasiItem) {
    if (!confirm(`Hapus dokumentasi "${d.judul}"?`)) return;
    await fetch(`/api/lautmu/dokumentasi?id=${d.id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={submit}
        className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
      >
        <h3 className="text-base font-bold text-brand-deeper">
          {editing ? `Edit Dokumentasi #${editing.id}` : "Tambah Dokumentasi"}
        </h3>
        <p className="mt-1 text-xs text-zinc-500">
          Unggah satu atau lebih foto aksi LAUTMU (mis. mengantar/menjemput
          pasien) lengkap dengan keterangan dan tanggal pengambilan foto —
          sebagai bukti nyata layanan untuk masyarakat. Tiap dokumentasi tampil
          sebagai satu folder galeri di halaman publik.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={lbl}>
              Foto Dokumentasi (bisa lebih dari satu)
            </label>
            <input
              ref={fileRef}
              type="file"
              multiple
              accept="image/png,image/jpeg,image/webp"
              onChange={onPickFile}
              className="block w-full text-sm text-zinc-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-deeper"
            />
            <p className="mt-2 text-xs text-zinc-400">
              Bisa pilih banyak foto sekaligus. Klik lagi untuk menambah foto
              lain.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <CameraPhotoButton
                onCapture={(file) =>
                  setNewItems((prev) => [
                    ...prev,
                    { file, url: URL.createObjectURL(file) },
                  ])
                }
              />
              <span className="text-xs text-zinc-400">
                Ambil langsung dari kamera HP — hasil masuk ke daftar foto.
              </span>
            </div>

            {(gambar.length > 0 || newItems.length > 0) && (
              <div className="mt-3 flex flex-wrap gap-2">
                {gambar.map((path) => (
                  <div
                    key={path}
                    className="group relative h-20 w-20 overflow-hidden rounded-lg ring-1 ring-zinc-200"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={uploadVariant(path, 320)}
                      alt="Foto tersimpan"
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeExisting(path)}
                      aria-label="Hapus foto"
                      className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-[10px] text-white hover:bg-red-600"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                {newItems.map((it, i) => (
                  <div
                    key={`new-${i}`}
                    className="group relative h-20 w-20 overflow-hidden rounded-lg ring-1 ring-zinc-200"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={uploadVariant(it.url, 640)}
                      alt={`Foto baru ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewFile(i)}
                      aria-label="Batal pilih"
                      className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-[10px] text-white hover:bg-red-600"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className={lbl}>
                Judul / Keterangan Aksi <span className="text-red-500">*</span>
              </label>
              <input
                className={inp}
                value={form.judul}
                onChange={(e) =>
                  setForm((s) => ({ ...s, judul: e.target.value }))
                }
                placeholder="Contoh: Mengantar Pasien ke RSUD Klaten"
                required
              />
            </div>
            <div>
              <label className={lbl}>Detail (opsional)</label>
              <input
                className={inp}
                value={form.keterangan}
                onChange={(e) =>
                  setForm((s) => ({ ...s, keterangan: e.target.value }))
                }
                placeholder="Contoh: Penjemputan pasien Bapak X dari Wedi ke RSUD"
              />
            </div>
            <div>
              <label className={lbl}>
                Tanggal Pengambilan Foto <span className="text-red-500">*</span>
              </label>
              <input
                className={inp}
                type="date"
                value={form.tanggal}
                onChange={(e) =>
                  setForm((s) => ({ ...s, tanggal: e.target.value }))
                }
                required
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mt-4 flex justify-end gap-2">
          {editing && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
            >
              Batal
            </button>
          )}
          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-deeper disabled:opacity-50"
          >
            {busy
              ? "Menyimpan..."
              : editing
                ? "Simpan Perubahan"
                : "Tambah Dokumentasi"}
          </button>
        </div>
      </form>

      {doks.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-400">
          Belum ada dokumentasi. Tambahkan foto aksi pertama LAUTMU di atas.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {doks.map((d) => (
            <div
              key={d.id}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
            >
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={uploadVariant(d.gambar[0], 640)}
                  alt={d.judul}
                  loading="lazy"
                  className="h-40 w-full object-cover"
                />
                <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">
                  {d.gambar.length} foto
                </span>
              </div>
              <div className="p-4">
                <p className="font-bold text-brand-deeper">{d.judul}</p>
                {d.keterangan && (
                  <p className="mt-1 text-xs text-zinc-600">{d.keterangan}</p>
                )}
                <p className="mt-2 text-xs font-semibold text-zinc-500">
                  📅 {formatTanggal(d.tanggal)}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => startEdit(d)}
                    className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => hapus(d)}
                    className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
