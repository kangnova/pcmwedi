"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadVariant } from "@/lib/img";

export type InfaqItem = {
  id: number;
  jenis: string;
  nama: string;
  metode: string;
  bank: string;
  no_rekening: string;
  atas_nama: string;
  no_wa: string;
  qris: string;
  catatan: string;
  urutan: number;
  aktif: number;
};

const JENIS_SUGGESTIONS = ["Infaq", "Shodaqoh", "Zakat", "Wakaf", "Qurban", "Fidyah"];

export default function InfaqManager({ items }: { items: InfaqItem[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [jenis, setJenis] = useState("Infaq");
  const [nama, setNama] = useState("");
  const [metode, setMetode] = useState<"transfer" | "qris">("transfer");
  const [bank, setBank] = useState("");
  const [noRekening, setNoRekening] = useState("");
  const [atasNama, setAtasNama] = useState("");
  const [noWa, setNoWa] = useState("");
  const [qris, setQris] = useState("");
  const [catatan, setCatatan] = useState("");
  const [urutan, setUrutan] = useState(0);
  const [aktif, setAktif] = useState(true);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function resetForm() {
    setJenis("Infaq");
    setNama("");
    setMetode("transfer");
    setBank("");
    setNoRekening("");
    setAtasNama("");
    setNoWa("");
    setQris("");
    setCatatan("");
    setUrutan(0);
    setAktif(true);
    setMsg(null);
  }

  function startNew() {
    setEditing(true);
    setEditingId(null);
    resetForm();
  }

  function startEdit(p: InfaqItem) {
    setEditing(true);
    setEditingId(p.id);
    setJenis(p.jenis || "Infaq");
    setNama(p.nama);
    setMetode(p.metode === "qris" ? "qris" : "transfer");
    setBank(p.bank ?? "");
    setNoRekening(p.no_rekening ?? "");
    setAtasNama(p.atas_nama ?? "");
    setNoWa(p.no_wa ?? "");
    setQris(p.qris ?? "");
    setCatatan(p.catatan ?? "");
    setUrutan(p.urutan ?? 0);
    setAktif(!!p.aktif);
    setMsg(null);
  }

  function cancel() {
    setEditing(false);
    setEditingId(null);
    setMsg(null);
  }

  async function onQris(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/infaq/qris", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setMsg({ ok: false, text: data?.error || "Gagal mengunggah QRIS." });
        return;
      }
      setQris(data.path);
    } catch {
      setMsg({ ok: false, text: "Gagal mengunggah QRIS." });
    } finally {
      setUploading(false);
    }
  }

  function clearQris() {
    setQris("");
  }

  async function save() {
    if (!nama.trim()) {
      setMsg({ ok: false, text: "Nama lembaga/penerima wajib diisi." });
      return;
    }
    if (metode === "transfer" && !noRekening.trim() && !bank.trim()) {
      setMsg({ ok: false, text: "Isi bank dan nomor rekening (atau pilih metode QRIS)." });
      return;
    }
    if (metode === "qris" && !qris) {
      setMsg({ ok: false, text: "Unggah gambar QRIS dulu untuk metode QRIS." });
      return;
    }
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/infaq", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingId ?? undefined,
        jenis: jenis.trim(),
        nama: nama.trim(),
        metode,
        bank: bank.trim(),
        no_rekening: noRekening.trim(),
        atas_nama: atasNama.trim(),
        no_wa: noWa.trim(),
        qris,
        catatan: catatan.trim(),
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
    if (!window.confirm("Hapus saluran donasi ini?")) return;
    await fetch(`/api/infaq?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-500">{items.length} saluran donasi</p>
        <button
          type="button"
          onClick={startNew}
          className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
        >
          + Tambah Saluran
        </button>
      </div>

      {editing && (
        <div className="space-y-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
          <h3 className="text-sm font-bold text-brand-deeper">
            {editingId ? "Edit Saluran Donasi" : "Saluran Donasi Baru"}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Jenis (Infaq / Shodaqoh / Zakat / ...)
              </label>
              <input
                value={jenis}
                onChange={(e) => setJenis(e.target.value)}
                list="infaq-jenis"
                placeholder="mis. Infaq"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
              <datalist id="infaq-jenis">
                {JENIS_SUGGESTIONS.map((j) => (
                  <option key={j} value={j} />
                ))}
              </datalist>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Nama Lembaga / Penerima
              </label>
              <input
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="mis. LAZISMU Wedi Klaten"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Metode
            </label>
            <div className="flex gap-2">
              {(["transfer", "qris"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMetode(m)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                    metode === m
                      ? "bg-brand text-white"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  {m === "transfer" ? "Transfer Bank" : "QRIS"}
                </button>
              ))}
            </div>
          </div>

          {metode === "transfer" ? (
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-500">
                  Bank
                </label>
                <input
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  placeholder="mis. BRI / BNI / Mandiri"
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-500">
                  Nomor Rekening
                </label>
                <input
                  value={noRekening}
                  onChange={(e) => setNoRekening(e.target.value)}
                  placeholder="Nomor rekening"
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-500">
                  Atas Nama (a.n.)
                </label>
                <input
                  value={atasNama}
                  onChange={(e) => setAtasNama(e.target.value)}
                  placeholder="Nama pemilik rekening"
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
            </div>
          ) : (
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Gambar QRIS
              </label>
              <div className="flex items-start gap-4">
                {qris ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={uploadVariant(qris, 640)}
                    alt="QRIS"
                    className="h-24 w-24 shrink-0 rounded-xl border border-zinc-200 object-contain"
                  />
                ) : (
                  <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-xs text-zinc-400">
                    Belum ada QRIS
                  </span>
                )}
                <div className="flex-1">
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp"
                    onChange={onQris}
                    disabled={uploading}
                    className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
                  />
                  {uploading && (
                    <p className="mt-1 text-xs text-zinc-500">Mengunggah...</p>
                  )}
                  {qris && (
                    <button
                      type="button"
                      onClick={clearQris}
                      className="mt-2 text-xs font-semibold text-red-600 hover:underline"
                    >
                      Hapus QRIS
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                No. WhatsApp Konfirmasi
              </label>
              <input
                value={noWa}
                onChange={(e) => setNoWa(e.target.value)}
                placeholder="mis. 0856xxxxxxx"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Urutan Tampil
              </label>
              <input
                type="number"
                value={urutan}
                onChange={(e) => setUrutan(Number(e.target.value || 0))}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Catatan (opsional)
              </label>
              <input
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="mis. hanya untuk pembangunan gedung"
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
              Aktif (tampil di halaman publik)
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
          Belum ada saluran donasi. Klik &quot;Tambah Saluran&quot; untuk mulai.
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand-mist px-2.5 py-0.5 text-[11px] font-bold text-brand">
                    {p.jenis}
                  </span>
                  <h4 className="font-bold text-brand-deeper">{p.nama}</h4>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      p.aktif ? "bg-emerald-100 text-emerald-700" : "bg-zinc-100 text-zinc-400"
                    }`}
                  >
                    {p.aktif ? "Aktif" : "Nonaktif"}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-zinc-600">
                  {p.metode === "qris" ? (
                    <span className="font-semibold">QRIS</span>
                  ) : (
                    <>
                      <span className="font-semibold">{p.bank}</span>{" "}
                      <span className="font-mono">{p.no_rekening}</span>
                      {p.atas_nama && (
                        <span className="text-zinc-400"> · a.n. {p.atas_nama}</span>
                      )}
                    </>
                  )}
                  {p.no_wa && <span className="text-zinc-400"> · WA {p.no_wa}</span>}
                </p>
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
