"use client";

import { useState, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import RichTextEditor from "@/components/admin/rich-text-editor";
import { postBodyHtml, parseKhutbah, khutbahSectionHtml } from "@/lib/post-html";
import { todayISO, toISO, nowISO, toLocalDateTime } from "@/lib/tanggal";
import { uploadVariant } from "@/lib/img";

export type PostItem = {
  id: number;
  judul: string;
  tanggal: string;
  kategori: string;
  penulis: string | null;
  penulis_jabatan: string | null;
  gambar: string;
  ringkasan: string;
  isi: string; // kolom mentah: JSON array (lama) ATAU HTML (baru)
  populer: number;
  file: string | null;
  publish_at: string;
};

const TYPE_LABEL: Record<string, string> = {
  berita: "Berita",
  artikel: "Artikel",
  khutbah: "Khutbah Jum'at",
  kultum: "Kultum Ramadhan",
};

function stripPrefix(s: string, prefix: string): string {
  return s.startsWith(prefix) ? s.slice(prefix.length).trim() : s;
}

export default function PostsEditor({
  type,
  posts,
  categories = [],
}: {
  type: string;
  posts: PostItem[];
  categories?: string[];
}) {
  const router = useRouter();
  const isKhutbah = type === "khutbah";
  const isKultum = type === "kultum";
  const isDuaBagian = isKhutbah || isKultum;
  const isArtikel = type === "artikel";
  const kategoriLabel = isKhutbah ? "Tema" : isKultum ? "Hari Ramadhan" : "Kategori";
  const kategoriLower = isKhutbah ? "tema" : isKultum ? "hari ramadhan" : "kategori";

  const [editingId, setEditingId] = useState<number | "new" | null>(null);
  const [judul, setJudul] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [kategori, setKategori] = useState("");
  const [kategoriMode, setKategoriMode] = useState<"select" | "custom">("select");
  const [penulis, setPenulis] = useState("");
  const [penulisJabatan, setPenulisJabatan] = useState("");
  const [gambar, setGambar] = useState("");
  const [ringkasan, setRingkasan] = useState("");
  const [isiHtml, setIsiHtml] = useState("");
  const [isiHtml2, setIsiHtml2] = useState("");
  const [temaTarawih, setTemaTarawih] = useState("");
  const [temaSubuh, setTemaSubuh] = useState("");
  const [populer, setPopuler] = useState("0");
  const [publishAt, setPublishAt] = useState("");
  const [file, setFile] = useState("");
  const [fileBusy, setFileBusy] = useState(false);
  const [fileMsg, setFileMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [coverBusy, setCoverBusy] = useState(false);
  const [coverMsg, setCoverMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function startEdit(p: PostItem) {
    setEditingId(p.id);
    setJudul(p.judul);
    setTanggal(toISO(p.tanggal));
    setKategori(p.kategori);
    setKategoriMode(p.kategori && !categories.includes(p.kategori) ? "custom" : "select");
    setPenulis(p.penulis ?? "");
    setPenulisJabatan(p.penulis_jabatan ?? "");
    setGambar(p.gambar);
    setRingkasan(p.ringkasan);
    setPopuler(String(p.populer ?? 0));
    setFile(p.file ?? "");
    setPublishAt(toLocalDateTime(p.publish_at ?? ""));
    if (isDuaBagian) {
      const sections = parseKhutbah(p.isi);
      setIsiHtml(khutbahSectionHtml(sections[0]?.isi));
      setIsiHtml2(khutbahSectionHtml(sections[1]?.isi));
      if (isKultum) {
        setTemaTarawih(stripPrefix(sections[0]?.judul ?? "", "Kultum Tarawih — "));
        setTemaSubuh(stripPrefix(sections[1]?.judul ?? "", "Kultum Bakda Subuh — "));
      }
    } else {
      setIsiHtml(postBodyHtml(p.isi));
    }
    setMsg(null);
  }

  function startNew() {
    setEditingId("new");
    setJudul("");
    setTanggal(todayISO());
    setKategori("");
    setKategoriMode("select");
    setPenulis("");
    setPenulisJabatan("");
    setGambar("");
    setRingkasan("");
    setIsiHtml("");
    setIsiHtml2("");
    setTemaTarawih("");
    setTemaSubuh("");
    setPopuler("0");
    setFile("");
    setPublishAt("");
    setMsg(null);
  }

  async function onPdf(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFileBusy(true);
    setFileMsg(null);
    const fd = new FormData();
    fd.append("file", f);
    try {
      const res = await fetch("/api/dokumen", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setFileMsg({ ok: false, text: data?.error || "Gagal unggah PDF." });
        return;
      }
      setFile(data.path);
      setFileMsg({ ok: true, text: "PDF terunggah. Klik Simpan untuk menyimpan." });
    } catch {
      setFileMsg({ ok: false, text: "Gagal unggah PDF." });
    } finally {
      setFileBusy(false);
    }
  }

  async function onCover(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setCoverBusy(true);
    setCoverMsg(null);
    const fd = new FormData();
    fd.append("file", f);
    try {
      const res = await fetch("/api/cover", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setCoverMsg({ ok: false, text: data?.error || "Gagal unggah gambar." });
        return;
      }
      setGambar(data.path);
      setCoverMsg({ ok: true, text: "Gambar terunggah. Klik Simpan untuk menyimpan." });
    } catch {
      setCoverMsg({ ok: false, text: "Gagal unggah gambar." });
    } finally {
      setCoverBusy(false);
    }
  }

  async function save() {
    setBusy(true);
    setMsg(null);

    // Kategori baru yang diketik manual otomatis ditambahkan ke daftar kategori
    // supaya muncul sebagai pilihan di form selanjutnya.
    const cat = kategori.trim();
    if (cat && !categories.includes(cat)) {
      try {
        await fetch("/api/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type, name: cat }),
        });
      } catch {
        // abaikan — kategori tetap tersimpan di postingan
      }
    }

    let isi: unknown;
    if (isKhutbah) {
      isi = [
        { judul: "Khutbah Pertama", isi: isiHtml },
        { judul: "Khutbah Kedua", isi: isiHtml2 },
      ];
    } else if (isKultum) {
      isi = [
        { judul: `Kultum Tarawih — ${temaTarawih.trim()}`, isi: isiHtml },
        { judul: `Kultum Bakda Subuh — ${temaSubuh.trim()}`, isi: isiHtml2 },
      ];
    } else {
      isi = isiHtml;
    }
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingId === "new" ? undefined : editingId,
        type,
        judul,
        tanggal,
        kategori: kategori.trim(),
        penulis: isDuaBagian ? penulis : null,
        penulis_jabatan: isDuaBagian ? penulisJabatan.trim() || null : null,
        gambar,
        ringkasan,
        isi,
        populer: Number(populer) || 0,
        file: file.trim() || null,
        publish_at: publishAt,
      }),
    });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal menyimpan." });
      return;
    }
    setMsg({ ok: true, text: "Tersimpan." });
    setEditingId(null);
    router.refresh();
  }

  async function del(id: number) {
    if (!window.confirm("Hapus postingan ini?")) return;
    await fetch(`/api/posts?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  const editing = editingId !== null;

  return (
    <div className="space-y-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-brand-deeper">
          Daftar {TYPE_LABEL[type] ?? type} ({posts.length})
        </h2>
        {!editing && (
          <button
            type="button"
            onClick={startNew}
            className="rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
          >
            + Tambah
          </button>
        )}
      </div>

      {!editing && (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-100 text-left text-xs uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-3">Judul</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-b border-zinc-50 last:border-0">
                  <td className="max-w-md px-4 py-3 font-semibold text-brand-deeper">
                    {p.judul}
                  </td>
                  <td className="px-4 py-3 text-zinc-500">
                    {p.tanggal}
                    {p.publish_at && toLocalDateTime(p.publish_at) > nowISO() && (
                      <span className="ml-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-700">
                        ⏳ Terjadwal {p.publish_at.replace("T", " ")} WIB
                      </span>
                    )}
                  </td>
                  <td className="space-x-3 px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => startEdit(p)}
                      className="font-semibold text-brand hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => del(p.id)}
                      className="font-semibold text-red-600 hover:underline"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
          className="max-w-2xl space-y-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm"
        >
          <h3 className="text-sm font-bold text-brand-deeper">
            {editingId === "new" ? "Tambah Baru" : "Edit"}
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Judul
            </label>
            <input
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Tanggal
              </label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                {kategoriLabel}
              </label>
              {kategoriMode === "select" ? (
                <select
                  value={kategori}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "__new__") {
                      setKategori("");
                      setKategoriMode("custom");
                    } else {
                      setKategori(v);
                    }
                  }}
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
                >
                  <option value="">— pilih {kategoriLower} —</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                  <option value="__new__">+ {kategoriLabel} baru…</option>
                </select>
              ) : (
                <div className="flex gap-2">
                  <input
                    value={kategori}
                    onChange={(e) => setKategori(e.target.value)}
                    placeholder={`Tulis ${kategoriLower} baru`}
                    autoFocus
                    className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
                  />
                  <button
                    type="button"
                    onClick={() => setKategoriMode("select")}
                    className="shrink-0 rounded-xl border border-zinc-200 px-3 py-2.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-50"
                  >
                    Pilih dari daftar
                  </button>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Jadwal tayang (opsional) — tanggal & jam (WIB)
            </label>
            <input
              type="datetime-local"
              step={60}
              value={publishAt}
              onChange={(e) => setPublishAt(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand sm:max-w-[260px]"
            />
            <p className="mt-1 text-xs text-zinc-400">
              Kosongkan = langsung tayang. Waktu ke depan = postingan
              disembunyikan dari halaman publik sampai jam tersebut tiba
              (otomatis muncul, tanpa perlu simpan ulang). Contoh khutbah Jumat:
              tayang Kamis 15:00 (waktu ashar).
            </p>
          </div>

          {isDuaBagian && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Penulis
              </label>
              <input
                value={penulis}
                onChange={(e) => setPenulis(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          )}

          {isDuaBagian && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Jabatan / institusi penulis (opsional)
              </label>
              <input
                value={penulisJabatan}
                onChange={(e) => setPenulisJabatan(e.target.value)}
                placeholder="mis. Dosen FAI Universitas Muhammadiyah Klaten, Wakil Ketua Majelis Tabligh PDM Sukoharjo"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
              <p className="mt-1 text-xs text-zinc-400">
                Tampil di bawah nama penulis pada halaman khutbah/kultum dan
                kartu daftar, supaya pembaca tahu siapa penulisnya.
              </p>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Gambar sampul
            </label>
            {gambar ? (
              <div className="mb-2 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={uploadVariant(gambar, 640)}
                  alt="Sampul"
                  className="h-16 w-24 shrink-0 rounded-lg border border-zinc-200 bg-white object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs text-zinc-500">{gambar}</p>
                  <button
                    type="button"
                    onClick={() => setGambar("")}
                    className="text-xs font-semibold text-red-600 hover:underline"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ) : null}
            <input
              type="file"
              accept=".png,.jpg,.jpeg,.webp,.svg"
              onChange={onCover}
              disabled={coverBusy}
              className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
            />
            {coverBusy && <p className="text-xs text-zinc-500">Mengunggah...</p>}
            {coverMsg && (
              <p className={`text-xs ${coverMsg.ok ? "text-green-600" : "text-red-600"}`}>
                {coverMsg.text}
              </p>
            )}
            <input
              value={gambar}
              onChange={(e) => setGambar(e.target.value)}
              placeholder="atau isi path manual (mis. /covers/berita-01.svg)"
              className="mt-2 w-full rounded-xl border border-zinc-200 px-3 py-2 text-xs outline-none focus:border-brand"
            />
            <p className="mt-1 text-xs text-zinc-400">
              Kalau tidak diisi, banner hijau dibuat otomatis dari judul artikel.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Populer (angka)
              </label>
              <input
                type="number"
                value={populer}
                onChange={(e) => setPopuler(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Ringkasan
              </label>
              <textarea
                value={ringkasan}
                onChange={(e) => setRingkasan(e.target.value)}
                rows={2}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          </div>

          {isArtikel && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                File PDF (opsional) — makalah/artikel untuk diunduh pengunjung
              </label>
              {file ? (
                <div className="mb-2 flex items-center gap-3 text-sm">
                  <a
                    href={file}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"
                  >
                    📎 {file.split("/").pop()}
                  </a>
                  <button
                    type="button"
                    onClick={() => setFile("")}
                    className="font-semibold text-red-600 hover:underline"
                  >
                    Hapus
                  </button>
                </div>
              ) : null}
              <input
                type="file"
                accept=".pdf"
                onChange={onPdf}
                disabled={fileBusy}
                className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
              />
              {fileBusy && <p className="text-xs text-zinc-500">Mengunggah...</p>}
              {fileMsg && (
                <p className={`text-xs ${fileMsg.ok ? "text-green-600" : "text-red-600"}`}>
                  {fileMsg.text}
                </p>
              )}
            </div>
          )}

          {isKhutbah ? (
            <>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-500">
                  Khutbah Pertama
                </label>
                <RichTextEditor
                  key={`k1-${String(editingId)}`}
                  value={isiHtml}
                  onChange={setIsiHtml}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-500">
                  Khutbah Kedua
                </label>
                <RichTextEditor
                  key={`k2-${String(editingId)}`}
                  value={isiHtml2}
                  onChange={setIsiHtml2}
                />
              </div>
            </>
          ) : isKultum ? (
            <>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-500">
                  Tema Kultum Tarawih
                </label>
                <input
                  value={temaTarawih}
                  onChange={(e) => setTemaTarawih(e.target.value)}
                  placeholder="Contoh: Menyambut Ramadhan dengan Hati Gembira"
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-500">
                  Isi Kultum Tarawih
                </label>
                <RichTextEditor
                  key={`kt1-${String(editingId)}`}
                  value={isiHtml}
                  onChange={setIsiHtml}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-500">
                  Tema Kultum Bakda Subuh
                </label>
                <input
                  value={temaSubuh}
                  onChange={(e) => setTemaSubuh(e.target.value)}
                  placeholder="Contoh: Niat, Rukun Puasa, dan Keikhlasan"
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-500">
                  Isi Kultum Bakda Subuh
                </label>
                <RichTextEditor
                  key={`kt2-${String(editingId)}`}
                  value={isiHtml2}
                  onChange={setIsiHtml2}
                />
              </div>
            </>
          ) : (
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Isi
              </label>
              <RichTextEditor
                key={String(editingId)}
                value={isiHtml}
                onChange={setIsiHtml}
              />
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

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={busy}
              className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
            >
              {busy ? "Menyimpan..." : "Simpan"}
            </button>
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-600 hover:bg-zinc-50"
            >
              Batal
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
