"use client";

import { useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import RichTextEditor from "@/components/admin/rich-text-editor";
import { todayISO } from "@/lib/tanggal";
import { uploadVariant } from "@/lib/img";

const TYPES = [
  { value: "berita", label: "Berita" },
  { value: "artikel", label: "Artikel" },
  { value: "khutbah", label: "Khutbah Jum'at" },
  { value: "kultum", label: "Kultum" },
];

export default function PostSubmitForm({
  categories,
}: {
  categories: Record<string, string[]>;
}) {
  const router = useRouter();
  const [type, setType] = useState("berita");
  const [judul, setJudul] = useState("");
  const [tanggal, setTanggal] = useState(todayISO());
  const [kategori, setKategori] = useState("");
  const [penulis, setPenulis] = useState("");
  const [penulisJabatan, setPenulisJabatan] = useState("");
  const [ringkasan, setRingkasan] = useState("");
  const [isiHtml, setIsiHtml] = useState("");
  const [isiHtml2, setIsiHtml2] = useState("");
  const [gambar, setGambar] = useState("");
  const [busy, setBusy] = useState(false);
  const [coverBusy, setCoverBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const isTwoPart = type === "khutbah" || type === "kultum";
  const partTitles =
    type === "kultum"
      ? ["Kultum Tarawih", "Kultum Bakda Subuh"]
      : ["Khutbah Pertama", "Khutbah Kedua"];

  function reset() {
    setJudul("");
    setTanggal(todayISO());
    setKategori("");
    setPenulis("");
    setRingkasan("");
    setIsiHtml("");
    setIsiHtml2("");
    setGambar("");
  }

  async function onCover(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setCoverBusy(true);
    const fd = new FormData();
    fd.append("file", f);
    try {
      const res = await fetch("/api/cover", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setMsg({ ok: false, text: data?.error || "Gagal unggah gambar." });
        return;
      }
      setGambar(data.path);
    } catch {
      setMsg({ ok: false, text: "Gagal unggah gambar." });
    } finally {
      setCoverBusy(false);
    }
  }

  async function save() {
    if (!judul.trim()) {
      setMsg({ ok: false, text: "Judul wajib diisi." });
      return;
    }
    setBusy(true);
    setMsg(null);

    const isi = isTwoPart
      ? [
          { judul: partTitles[0], isi: isiHtml },
          { judul: partTitles[1], isi: isiHtml2 },
        ]
      : isiHtml;

    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        judul,
        tanggal,
        kategori: kategori.trim(),
        penulis: isTwoPart ? penulis.trim() : null,
        penulis_jabatan: isTwoPart ? penulisJabatan.trim() || null : null,
        gambar,
        ringkasan,
        isi,
      }),
    });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal mengirim." });
      return;
    }
    setMsg({
      ok: true,
      text: "Terkirim. Postingan akan diperiksa admin PCM Wedi sebelum tampil di website.",
    });
    reset();
    router.refresh();
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
      className="space-y-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm"
    >
      <div>
        <h3 className="text-base font-bold text-brand-deeper">
          ✍️ Kirim Berita / Artikel / Khutbah / Kultum
        </h3>
        <p className="mt-1 text-xs text-zinc-500">
          Kiriman Anda akan direview admin terlebih dahulu sebelum tampil di website.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-500">Jenis</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
          >
            {TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-500">Tanggal</label>
          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-500">
            {isTwoPart ? "Tema" : "Kategori"}
          </label>
          <input
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            list="post-categories"
            placeholder={`Tulis ${isTwoPart ? "tema" : "kategori"}`}
            className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
          <datalist id="post-categories">
            {(categories[type] ?? []).map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-zinc-500">Judul</label>
        <input
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
        />
      </div>

      {isTwoPart && (
        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-500">
            Penulis / Khatib / Penceramah
          </label>
          <input
            value={penulis}
            onChange={(e) => setPenulis(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
          <label className="mb-1 mt-3 block text-xs font-semibold text-zinc-500">
            Jabatan / institusi penulis (opsional)
          </label>
          <input
            value={penulisJabatan}
            onChange={(e) => setPenulisJabatan(e.target.value)}
            placeholder="mis. Dosen FAI UM Klaten, Wakil Ketua Majelis Tabligh PDM Sukoharjo"
            className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
        </div>
      )}

      <div>
        <label className="mb-1 block text-xs font-semibold text-zinc-500">
          Ringkasan (opsional)
        </label>
        <textarea
          value={ringkasan}
          onChange={(e) => setRingkasan(e.target.value)}
          rows={2}
          className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-zinc-500">
          Gambar sampul (opsional)
        </label>
        {gambar ? (
          <div className="mb-2 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={uploadVariant(gambar, 640)}
              alt="Sampul"
              className="h-16 w-24 shrink-0 rounded-lg border border-zinc-200 bg-white object-cover"
            />
            <button
              type="button"
              onClick={() => setGambar("")}
              className="text-xs font-semibold text-red-600 hover:underline"
            >
              Hapus
            </button>
          </div>
        ) : null}
        <input
          type="file"
          accept=".png,.jpg,.jpeg,.webp,.svg"
          onChange={onCover}
          disabled={coverBusy}
          className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
        />
        {coverBusy && <p className="mt-1 text-xs text-zinc-500">Mengunggah...</p>}
      </div>

      {isTwoPart ? (
        <>
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              {partTitles[0]}
            </label>
            <RichTextEditor value={isiHtml} onChange={setIsiHtml} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              {partTitles[1]}
            </label>
            <RichTextEditor value={isiHtml2} onChange={setIsiHtml2} />
          </div>
        </>
      ) : (
        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-500">Isi</label>
          <RichTextEditor value={isiHtml} onChange={setIsiHtml} />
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

      <div>
        <button
          type="submit"
          disabled={busy}
          className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {busy ? "Mengirim..." : "Kirim untuk review"}
        </button>
      </div>
    </form>
  );
}
