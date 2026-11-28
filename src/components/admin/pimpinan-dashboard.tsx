"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { waNumber } from "@/lib/lautmu";
import { REKAP_MODES, type RekapMode } from "@/lib/rekap";

type PendingPermohonan = {
  id: number;
  layanan: string;
  nama_pasien: string;
  tanggal: string;
};
type PendingDok = { id: number; unit: string; event: string | null };
type PendingPost = {
  id: number;
  type: string;
  judul: string;
  pengirim: string | null;
};
type InfaqItem = {
  id: number;
  jenis: string;
  nama: string;
  bank: string;
  no_rekening: string;
  atas_nama: string;
};
type UcapanFull = {
  id: number;
  jenis: string;
  judul: string;
  keterangan: string;
  pesan: string;
  gambar: string;
  aktif: number;
};

export type PimpinanData = {
  sum: {
    pending: number;
    ditolak: number;
    disetujui: number;
    selesai: number;
    upcoming: number;
    batal: number;
    jarak: number;
    donasi: number;
  };
  pendingPermohonan: PendingPermohonan[];
  pendingDok: PendingDok[];
  pendingPosts: PendingPost[];
  infaq: InfaqItem[];
  ucapan: UcapanFull[];
  visitors: { total: number; today: number };
  petugasWa: string;
  isAdmin: boolean;
};

const POST_LABEL: Record<string, string> = {
  berita: "Berita",
  artikel: "Artikel",
  khutbah: "Khutbah",
};

const inp =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";
const lbl = "mb-1 block text-xs font-semibold text-zinc-600";

function fmtRp(n: number): string {
  return `Rp ${n.toLocaleString("id-ID")}`;
}

function Card({
  label,
  value,
  cls,
}: {
  label: string;
  value: string;
  cls: string;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <p className={`text-2xl font-extrabold ${cls}`}>{value}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </p>
    </div>
  );
}

export default function PimpinanDashboard({ data }: { data: PimpinanData }) {
  const router = useRouter();
  const { sum } = data;
  const [waInput, setWaInput] = useState(data.petugasWa);
  const [saving, setSaving] = useState(false);

  const [mode, setMode] = useState<RekapMode>("bulanan");

  const fileRef = useRef<HTMLInputElement>(null);
  const [ucJenis, setUcJenis] = useState<"ucapan" | "pengumuman">("pengumuman");
  const [ucJudul, setUcJudul] = useState("");
  const [ucPesan, setUcPesan] = useState("");
  const [ucKeterangan, setUcKeterangan] = useState("");
  const [ucFile, setUcFile] = useState<File | null>(null);
  const [ucBusy, setUcBusy] = useState(false);
  const [ucError, setUcError] = useState("");

  function remind(msg: string) {
    const url = `https://wa.me/${waNumber(data.petugasWa)}?text=${encodeURIComponent(
      msg,
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function remindPermohonan() {
    const n = data.pendingPermohonan.length;
    const lines = [
      `Assalamu'alaikum, mohon dicek ${n} permohonan layanan LAUTMU yang masih MENUNGGU persetujuan:`,
      "",
      ...data.pendingPermohonan.map(
        (p) => `• #${p.id} — ${p.layanan} — ${p.nama_pasien}`,
      ),
      "",
      "Silakan segera disetujui/ditolak. Terima kasih.",
    ];
    remind(lines.join("\n"));
  }

  function remindDok() {
    const n = data.pendingDok.length;
    const lines = [
      `Assalamu'alaikum, mohon diverifikasi ${n} dokumentasi yang masih MENUNGGU:`,
      "",
      ...data.pendingDok.map((d) => `• ${d.unit}${d.event ? ` (${d.event})` : ""}`),
      "",
      "Silakan segera disetujui/ditolak. Terima kasih.",
    ];
    remind(lines.join("\n"));
  }

  function remindPosts() {
    const n = data.pendingPosts.length;
    const lines = [
      `Assalamu'alaikum, mohon diverifikasi ${n} postingan yang masih MENUNGGU:`,
      "",
      ...data.pendingPosts.map(
        (p) =>
          `• [${POST_LABEL[p.type] ?? p.type}] ${p.judul}${p.pengirim ? ` (${p.pengirim})` : ""}`,
      ),
      "",
      "Silakan segera disetujui/ditolak. Terima kasih.",
    ];
    remind(lines.join("\n"));
  }

  async function saveWa(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/pengaturan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ petugas_wa: waInput.trim() }),
    });
    setSaving(false);
    router.refresh();
  }

  async function createUcapan(e: FormEvent) {
    e.preventDefault();
    if (!ucJudul.trim()) {
      setUcError("Judul wajib diisi.");
      return;
    }
    setUcBusy(true);
    setUcError("");
    let gambar = "";
    if (ucFile) {
      const fd = new FormData();
      fd.append("file", ucFile);
      const res = await fetch("/api/ucapan/upload", {
        method: "POST",
        body: fd,
      });
      const j = await res.json().catch(() => null);
      if (!res.ok) {
        setUcError(j?.error || "Gagal upload gambar.");
        setUcBusy(false);
        return;
      }
      gambar = j.path;
    }
    const res = await fetch("/api/ucapan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jenis: ucJenis,
        judul: ucJudul.trim(),
        pesan: ucPesan.trim(),
        keterangan: ucKeterangan.trim(),
        gambar,
        aktif: 1,
      }),
    });
    const j = await res.json().catch(() => null);
    setUcBusy(false);
    if (!res.ok || !j?.ok) {
      setUcError(j?.error || "Gagal menyimpan.");
      return;
    }
    setUcJudul("");
    setUcPesan("");
    setUcKeterangan("");
    setUcFile(null);
    if (fileRef.current) fileRef.current.value = "";
    router.refresh();
  }

  async function deleteUcapan(id: number) {
    if (!confirm("Hapus pengumuman ini?")) return;
    await fetch(`/api/ucapan?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      {/* ===== Ringkasan ===== */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card label="Permohonan Menunggu" value={String(sum.pending)} cls="text-amber-600" />
        <Card label="Permohonan Disetujui" value={String(sum.disetujui)} cls="text-brand" />
        <Card label="Layanan Selesai" value={String(sum.selesai)} cls="text-emerald-600" />
        <Card label="Dokumentasi Menunggu" value={String(data.pendingDok.length)} cls="text-amber-600" />
        <Card label="Postingan Menunggu" value={String(data.pendingPosts.length)} cls="text-amber-600" />
        <Card label="Total Donasi" value={fmtRp(sum.donasi)} cls="text-brand-deeper" />
        <Card label="Pengunjung Hari Ini" value={String(data.visitors.today)} cls="text-brand" />
        <Card label="Total Pengunjung" value={String(data.visitors.total)} cls="text-brand-deeper" />
      </div>

      {/* ===== Menunggu persetujuan ===== */}
      <section className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-brand-deeper">
              ⏳ Menunggu Persetujuan
            </h2>
            <p className="text-sm text-zinc-500">
              Pimpinan hanya melihat & mengingatkan — persetujuan tetap di
              petugas.
            </p>
          </div>
          <span className="text-xs font-semibold text-zinc-500">
            Pengingat dikirim ke: {data.petugasWa}
          </span>
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-zinc-700">
              Permohonan LAUTMU{" "}
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-700">
                {data.pendingPermohonan.length}
              </span>
            </h3>
            {data.pendingPermohonan.length > 0 && (
              <button
                type="button"
                onClick={remindPermohonan}
                className="rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-deeper"
              >
                🔔 Ingatkan Petugas
              </button>
            )}
          </div>
          {data.pendingPermohonan.length === 0 ? (
            <p className="mt-2 text-sm text-zinc-400">Tidak ada permohonan menunggu.</p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {data.pendingPermohonan.map((p) => (
                <li key={p.id} className="rounded-lg bg-zinc-50 px-3 py-2 text-sm text-zinc-600">
                  <strong className="text-brand-deeper">#{p.id}</strong> — {p.layanan} —{" "}
                  {p.nama_pasien} <span className="text-zinc-400">({p.tanggal})</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5 border-t border-zinc-100 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-zinc-700">
              Dokumentasi{" "}
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-700">
                {data.pendingDok.length}
              </span>
            </h3>
            {data.pendingDok.length > 0 && (
              <button
                type="button"
                onClick={remindDok}
                className="rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-deeper"
              >
                🔔 Ingatkan Petugas
              </button>
            )}
          </div>
          {data.pendingDok.length === 0 ? (
            <p className="mt-2 text-sm text-zinc-400">Tidak ada dokumentasi menunggu.</p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {data.pendingDok.map((d) => (
                <li key={d.id} className="rounded-lg bg-zinc-50 px-3 py-2 text-sm text-zinc-600">
                  {d.unit}
                  {d.event ? <span className="text-zinc-500"> — {d.event}</span> : null}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5 border-t border-zinc-100 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-zinc-700">
              Berita / Artikel / Khutbah{" "}
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-700">
                {data.pendingPosts.length}
              </span>
            </h3>
            {data.pendingPosts.length > 0 && (
              <button
                type="button"
                onClick={remindPosts}
                className="rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-deeper"
              >
                🔔 Ingatkan Petugas
              </button>
            )}
          </div>
          {data.pendingPosts.length === 0 ? (
            <p className="mt-2 text-sm text-zinc-400">Tidak ada postingan menunggu.</p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {data.pendingPosts.map((p) => (
                <li key={p.id} className="rounded-lg bg-zinc-50 px-3 py-2 text-sm text-zinc-600">
                  <span className="font-semibold text-zinc-500">
                    [{POST_LABEL[p.type] ?? p.type}]
                  </span>{" "}
                  {p.judul}
                  {p.pengirim ? <span className="text-zinc-400"> ({p.pengirim})</span> : null}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ===== Laporan & Rekap ===== */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-brand-deeper">📊 Laporan & Rekap</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Unduh rekap operasional dan donasi LAUTMU dalam bentuk Excel.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {REKAP_MODES.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setMode(m.value)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  mode === m.value
                    ? "bg-brand text-white"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`/api/lautmu/export?mode=${mode}`}
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-brand-deeper"
          >
            ⬇ Rekap Operasional LAUTMU (Excel)
          </a>
          <a
            href={`/api/lautmu/donasi-export?mode=${mode}`}
            className="rounded-full border border-brand/30 px-5 py-2.5 text-sm font-semibold text-brand hover:bg-brand-mist"
          >
            ⬇ Rekap Donasi/Infak (Excel)
          </a>
        </div>
      </section>

      {/* ===== Saluran infak ===== */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-brand-deeper">🤲 Saluran Infak & Donasi</h2>
        {data.infaq.length === 0 ? (
          <p className="mt-2 text-sm text-zinc-400">Belum ada saluran infak.</p>
        ) : (
          <ul className="mt-3 space-y-1.5">
            {data.infaq.map((i) => (
              <li key={i.id} className="rounded-lg bg-zinc-50 px-3 py-2 text-sm text-zinc-600">
                <strong className="text-brand-deeper">{i.nama}</strong>
                {i.bank ? ` — ${i.bank}` : ""}
                {i.no_rekening ? ` · ${i.no_rekening}` : ""}
                {i.atas_nama ? ` (a.n. ${i.atas_nama})` : ""}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ===== Publikasi pengumuman ===== */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-brand-deeper">📢 Publikasi Pengumuman & Ucapan</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Buat pengumuman/ucapan baru (milad, tanwir, agenda, dll.) — langsung
          tampil di halaman depan.
        </p>

        <form onSubmit={createUcapan} className="mt-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={lbl}>Jenis</label>
              <select
                className={inp}
                value={ucJenis}
                onChange={(e) => setUcJenis(e.target.value as "ucapan" | "pengumuman")}
              >
                <option value="pengumuman">Pengumuman</option>
                <option value="ucapan">Ucapan Selamat</option>
              </select>
            </div>
            <div>
              <label className={lbl}>
                Judul <span className="text-red-500">*</span>
              </label>
              <input
                className={inp}
                value={ucJudul}
                onChange={(e) => setUcJudul(e.target.value)}
                placeholder="mis. Pengajian Akbar Ahad, 6 Des 2026"
              />
            </div>
          </div>
          <div>
            <label className={lbl}>Tempat / Tanggal</label>
            <input
              className={inp}
              value={ucKeterangan}
              onChange={(e) => setUcKeterangan(e.target.value)}
              placeholder="mis. Masjid Al-Ikhlas Wedi, pukul 08.00 WIB"
            />
          </div>
          <div>
            <label className={lbl}>Isi Pesan</label>
            <textarea
              className={inp}
              rows={3}
              value={ucPesan}
              onChange={(e) => setUcPesan(e.target.value)}
              placeholder="Tulis isi pengumuman/ucapan di sini."
            />
          </div>
          <div>
            <label className={lbl}>Gambar (opsional)</label>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => setUcFile(e.target.files?.[0] ?? null)}
              className="block w-full text-sm text-zinc-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-deeper"
            />
          </div>
          {ucError && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{ucError}</p>
          )}
          <button
            type="submit"
            disabled={ucBusy}
            className="rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-deeper disabled:opacity-50"
          >
            {ucBusy ? "Menyimpan..." : "Terbitkan"}
          </button>
        </form>

        <div className="mt-5 border-t border-zinc-100 pt-4">
          <h3 className="text-sm font-bold text-zinc-700">
            Sudah Terbit ({data.ucapan.length})
          </h3>
          {data.ucapan.length === 0 ? (
            <p className="mt-2 text-sm text-zinc-400">Belum ada pengumuman/ucapan.</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {data.ucapan.map((u) => (
                <li
                  key={u.id}
                  className="flex items-start justify-between gap-3 rounded-lg bg-zinc-50 px-3 py-2"
                >
                  <div className="min-w-0 text-sm text-zinc-600">
                    <span className="font-semibold text-zinc-500">
                      {u.jenis === "pengumuman" ? "Pengumuman" : "Ucapan"}
                    </span>{" "}
                    — <strong className="text-brand-deeper">{u.judul}</strong>
                    {u.keterangan ? (
                      <span className="text-zinc-400"> ({u.keterangan})</span>
                    ) : null}
                    {!u.aktif && (
                      <span className="ml-2 rounded-full bg-zinc-200 px-2 py-0.5 text-[10px] font-bold text-zinc-500">
                        Nonaktif
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteUcapan(u.id)}
                    className="shrink-0 rounded bg-red-500 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-600"
                  >
                    Hapus
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ===== Pengaturan petugas (admin only) ===== */}
      {data.isAdmin && (
        <section className="rounded-2xl border border-brand-mint bg-brand-mist/40 p-5 shadow-sm">
          <h2 className="text-lg font-bold text-brand-deeper">⚙️ Pengaturan Petugas (Admin)</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Nomor WhatsApp yang menerima pengingat dari pimpinan.
          </p>
          <form onSubmit={saveWa} className="mt-3 flex max-w-md gap-2">
            <input
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand"
              value={waInput}
              onChange={(e) => setWaInput(e.target.value)}
              placeholder="08xx-xxxx-xxxx"
            />
            <button
              type="submit"
              disabled={saving}
              className="shrink-0 rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-deeper disabled:opacity-50"
            >
              {saving ? "Menyimpan..." : "Simpan"}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
