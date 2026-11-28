"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { CALL_CENTER, OPERATOR_WA, waNumber } from "@/lib/lautmu";
import MapPicker from "@/components/map-picker";

const HARI = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
  "Minggu",
];

const LAYANAN = [
  "Ambulance Transport",
  "Mobil Jenazah",
  "Layanan Umat Non Ambulance",
  "Layanan Umat Pick Up",
];

// Pilihan jam/menit untuk input waktu format 24 jam (tanpa AM/PM).
const JAM = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const MENIT = Array.from({ length: 12 }, (_, i) =>
  String(i * 5).padStart(2, "0"),
);

function localToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

function formatTanggal(iso: string): string {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

// Jarak dua titik koordinat (haversine) dalam kilometer.
function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371;
  const rad = (x: number) => (x * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLng = rad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Parse pasangan koordinat desimal; null bila belum lengkap / tidak valid.
function parseCoord(
  lat: string,
  lng: string,
): { lat: number; lng: number } | null {
  if (!lat.trim() || !lng.trim()) return null;
  const la = Number(lat);
  const ln = Number(lng);
  if (!Number.isFinite(la) || !Number.isFinite(ln)) return null;
  if (la < -90 || la > 90 || ln < -180 || ln > 180) return null;
  return { lat: la, lng: ln };
}

function mapsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}

function fmtKm(km: number): string {
  return km.toLocaleString("id-ID", { maximumFractionDigits: 1 });
}

const inputCls =
  "w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-lautmu focus:ring-2 focus:ring-lautmu/15";
const labelCls = "mb-1.5 block text-sm font-semibold text-lautmu-navy";

// Input waktu format 24 jam (dropdown jam 00–23 + menit).
function WaktuSelect({
  id,
  value,
  onChange,
  required,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const [h, m] = value ? value.split(":") : ["", ""];
  return (
    <div className="flex gap-2">
      <select
        id={id}
        className={inputCls}
        value={h}
        required={required}
        aria-label="Jam"
        onChange={(e) => {
          const hh = e.target.value;
          onChange(hh ? `${hh}:${m || "00"}` : "");
        }}
      >
        <option value="" disabled>
          Jam
        </option>
        {JAM.map((j) => (
          <option key={j}>{j}</option>
        ))}
      </select>
      <select
        className={inputCls}
        value={m}
        required={required}
        aria-label="Menit"
        onChange={(e) => {
          const mm = e.target.value;
          onChange(h ? `${h}:${mm}` : "");
        }}
      >
        <option value="" disabled>
          Menit
        </option>
        {MENIT.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </div>
  );
}

export default function LautmuForm({
  operatorWa = OPERATOR_WA,
  callCenter = CALL_CENTER,
}: {
  operatorWa?: string;
  callCenter?: string;
}) {
  const operatorNo = waNumber(operatorWa);
  const [form, setForm] = useState({
    namaPemesan: "",
    noHp: "",
    layanan: "Ambulance Transport",
    namaPasien: "",
    alamat: "",
    infeksius: "Tidak",
    penyakit: "",
    kondisi: "Duduk",
    statusPengajuan: "Biasa",
    hari: "",
    tanggal: localToday(),
    lokasiJemput: "",
    latJemput: "",
    lngJemput: "",
    tujuan: "",
    latTujuan: "",
    lngTujuan: "",
    antarJemput: "Antar saja",
    waktuJemput: "",
    waktuPulang: "",
    donasi: "",
    catatan: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const set =
    (key: keyof typeof form) =>
    (
      e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) =>
      setForm((s) => ({ ...s, [key]: e.target.value }));

  const titikJemput = parseCoord(form.latJemput, form.lngJemput);
  const titikTujuan = parseCoord(form.latTujuan, form.lngTujuan);
  const jarakKm =
    titikJemput && titikTujuan
      ? haversineKm(
          titikJemput.lat,
          titikJemput.lng,
          titikTujuan.lat,
          titikTujuan.lng,
        )
      : null;
  const koordinatJemput = titikJemput
    ? `${titikJemput.lat},${titikJemput.lng}`
    : "";
  const koordinatTujuan = titikTujuan
    ? `${titikTujuan.lat},${titikTujuan.lng}`
    : "";
  const jarakText = jarakKm != null ? fmtKm(jarakKm) : "";

  function pakaiLokasi() {
    if (!navigator.geolocation) {
      alert("Browser tidak mendukung akses lokasi.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((s) => ({
          ...s,
          latJemput: pos.coords.latitude.toFixed(6),
          lngJemput: pos.coords.longitude.toFixed(6),
        }));
      },
      () =>
        alert(
          "Gagal mengambil lokasi. Izinkan akses lokasi di browser, atau ketik koordinat manual.",
        ),
    );
  }

  function buildMessage(): string {
    const lines = [
      "*PERMOHONAN LAYANAN LAUTMU WEDI*",
      "",
      `Layanan: ${form.layanan}`,
      `Nama Pemesan: ${form.namaPemesan}`,
      `No. HP/WA: ${form.noHp}`,
      `Nama Pasien: ${form.namaPasien}`,
      `Alamat: ${form.alamat}`,
      `Kategori Infeksius: ${form.infeksius}`,
      `Penyakit: ${form.penyakit}`,
      `Kondisi Pasien: ${form.kondisi}`,
      `Status Pengajuan: ${form.statusPengajuan}`,
      `Hari Permohonan: ${form.hari}`,
      `Tanggal: ${formatTanggal(form.tanggal)}`,
      `Alamat Penjemputan: ${form.lokasiJemput}`,
    ];
    if (koordinatJemput)
      lines.push(`Koordinat Penjemputan: ${koordinatJemput}`);
    if (titikJemput)
      lines.push(`Maps Penjemputan: ${mapsUrl(titikJemput.lat, titikJemput.lng)}`);
    lines.push(`Tujuan: ${form.tujuan}`);
    if (koordinatTujuan) lines.push(`Koordinat Tujuan: ${koordinatTujuan}`);
    if (titikTujuan)
      lines.push(`Maps Tujuan: ${mapsUrl(titikTujuan.lat, titikTujuan.lng)}`);
    if (jarakText) lines.push(`Estimasi Jarak: ${jarakText} km`);
    lines.push(`Antar Jemput: ${form.antarJemput}`);
    lines.push(`Waktu Penjemputan: ${form.waktuJemput} WIB`);
    if (form.waktuPulang) lines.push(`Waktu Pulang: ${form.waktuPulang} WIB`);
    if (form.donasi) lines.push(`Donasi/Infak/Shodaqoh: ${form.donasi}`);
    if (form.catatan) lines.push(`Catatan: ${form.catatan}`);
    lines.push("", "Mohon konfirmasi ketersediaan armada. Terima kasih.");
    return lines.join("\n");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSending(true);
    const msg = buildMessage();

    // Buka WhatsApp ke operator (jalur utama — langsung sampai).
    const waUrl = `https://wa.me/${operatorNo}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    // Simpan log permohonan ke database (best effort, tidak menghalangi).
    try {
      await fetch("/api/lautmu/permohonan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama_pemesan: form.namaPemesan,
          no_hp: form.noHp,
          layanan: form.layanan,
          nama_pasien: form.namaPasien,
          alamat: form.alamat,
          infeksius: form.infeksius,
          penyakit: form.penyakit,
          kondisi: form.kondisi,
          status_pengajuan: form.statusPengajuan,
          hari: form.hari,
          tanggal: form.tanggal,
          lokasi_jemput: form.lokasiJemput,
          koordinat_jemput: koordinatJemput,
          tujuan: form.tujuan,
          koordinat_tujuan: koordinatTujuan,
          jarak_km: jarakText,
          antar_jemput: form.antarJemput,
          waktu_jemput: form.waktuJemput,
          waktu_pulang: form.waktuPulang,
          donasi: form.donasi,
          catatan: form.catatan,
        }),
      });
    } catch {
      // Abaikan kegagalan simpan — WhatsApp tetap jalur utama.
    }
    setSending(false);
    setSubmitted(true);
  }

  const waUrl = `https://wa.me/${operatorNo}?text=${encodeURIComponent(
    buildMessage(),
  )}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* ===== Data pemesan ===== */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="namaPemesan" className={labelCls}>
            Nama Pemesan <span className="text-red-500">*</span>
          </label>
          <input
            id="namaPemesan"
            className={inputCls}
            value={form.namaPemesan}
            onChange={set("namaPemesan")}
            placeholder="Nama yang memesan layanan"
            required
          />
        </div>
        <div>
          <label htmlFor="noHp" className={labelCls}>
            No. HP/WA (untuk koordinasi) <span className="text-red-500">*</span>
          </label>
          <input
            id="noHp"
            type="tel"
            className={inputCls}
            value={form.noHp}
            onChange={set("noHp")}
            placeholder="08xx-xxxx-xxxx"
            required
          />
        </div>
      </div>

      {/* ===== Jenis layanan ===== */}
      <div>
        <label htmlFor="layanan" className={labelCls}>
          Saya ingin memesan <span className="text-red-500">*</span>
        </label>
        <select
          id="layanan"
          className={inputCls}
          value={form.layanan}
          onChange={set("layanan")}
        >
          {LAYANAN.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>

      {/* ===== Data pasien ===== */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="namaPasien" className={labelCls}>
            Nama Pasien <span className="text-red-500">*</span>
          </label>
          <input
            id="namaPasien"
            className={inputCls}
            value={form.namaPasien}
            onChange={set("namaPasien")}
            placeholder="Nama pasien / jenazah"
            required
          />
        </div>
        <div>
          <label htmlFor="alamat" className={labelCls}>
            Alamat <span className="text-red-500">*</span>
          </label>
          <input
            id="alamat"
            className={inputCls}
            value={form.alamat}
            onChange={set("alamat")}
            placeholder="Alamat pemesan / pasien"
            required
          />
        </div>
      </div>

      {/* ===== Kategori infeksius ===== */}
      <fieldset>
        <legend className={labelCls}>
          Kategori Infeksius (penyakit menular, mis. Covid-19, TBC, dll){" "}
          <span className="text-red-500">*</span>
        </legend>
        <div className="flex gap-3">
          {["Tidak", "Ya"].map((v) => (
            <label
              key={v}
              className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                form.infeksius === v
                  ? "border-lautmu bg-lautmu-mist text-lautmu"
                  : "border-zinc-200 bg-white text-zinc-600"
              }`}
            >
              <input
                type="radio"
                name="infeksius"
                value={v}
                checked={form.infeksius === v}
                onChange={set("infeksius")}
                className="accent-[#a00060]"
              />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      {/* ===== Penyakit & kondisi ===== */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="penyakit" className={labelCls}>
            Penyakit <span className="text-red-500">*</span>
          </label>
          <input
            id="penyakit"
            className={inputCls}
            value={form.penyakit}
            onChange={set("penyakit")}
            placeholder="Keluhan / kondisi medis"
            required
          />
        </div>
        <fieldset>
          <legend className={labelCls}>
            Kondisi Pasien <span className="text-red-500">*</span>
          </legend>
          <div className="flex gap-3">
            {["Duduk", "Berbaring"].map((v) => (
              <label
                key={v}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                  form.kondisi === v
                    ? "border-lautmu bg-lautmu-mist text-lautmu"
                    : "border-zinc-200 bg-white text-zinc-600"
                }`}
              >
                <input
                  type="radio"
                  name="kondisi"
                  value={v}
                  checked={form.kondisi === v}
                  onChange={set("kondisi")}
                  className="accent-[#a00060]"
                />
                {v}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* ===== Status pengajuan ===== */}
      <fieldset>
        <legend className={labelCls}>
          Status Pengajuan <span className="text-red-500">*</span>
        </legend>
        <div className="flex gap-3">
          {["Biasa", "Darurat"].map((v) => (
            <label
              key={v}
              className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                form.statusPengajuan === v
                  ? v === "Darurat"
                    ? "border-red-400 bg-red-50 text-red-600"
                    : "border-lautmu bg-lautmu-mist text-lautmu"
                  : "border-zinc-200 bg-white text-zinc-600"
              }`}
            >
              <input
                type="radio"
                name="statusPengajuan"
                value={v}
                checked={form.statusPengajuan === v}
                onChange={set("statusPengajuan")}
                className="accent-[#a00060]"
              />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      {/* ===== Hari & tanggal ===== */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hari" className={labelCls}>
            Hari Permohonan <span className="text-red-500">*</span>
          </label>
          <select
            id="hari"
            className={inputCls}
            value={form.hari}
            onChange={set("hari")}
            required
          >
            <option value="" disabled>
              Pilih hari
            </option>
            {HARI.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tanggal" className={labelCls}>
            Tanggal Permohonan <span className="text-red-500">*</span>
          </label>
          <input
            id="tanggal"
            type="date"
            className={inputCls}
            value={form.tanggal}
            onChange={set("tanggal")}
            required
          />
        </div>
      </div>

      {/* ===== Lokasi penjemputan ===== */}
      <div className="space-y-3">
        <div>
          <label htmlFor="lokasiJemput" className={labelCls}>
            Alamat Penjemputan <span className="text-red-500">*</span>
          </label>
          <input
            id="lokasiJemput"
            className={inputCls}
            value={form.lokasiJemput}
            onChange={set("lokasiJemput")}
            placeholder="Alamat lengkap penjemputan (nama jalan / desa)"
            required
          />
        </div>

        <div>
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-lautmu-navy">
              Titik Koordinat Penjemputan{" "}
              <span className="text-zinc-400">(opsional)</span>
            </span>
            <button
              type="button"
              onClick={pakaiLokasi}
              className="rounded-full border border-lautmu/30 px-3 py-1 text-xs font-semibold text-lautmu transition-colors hover:bg-lautmu-mist"
            >
              📍 Gunakan lokasi saya
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              aria-label="Latitude penjemputan"
              className={inputCls}
              value={form.latJemput}
              onChange={set("latJemput")}
              placeholder="Latitude (mis. -7.682)"
              inputMode="decimal"
            />
            <input
              aria-label="Longitude penjemputan"
              className={inputCls}
              value={form.lngJemput}
              onChange={set("lngJemput")}
              placeholder="Longitude (mis. 110.606)"
              inputMode="decimal"
            />
          </div>
          {titikJemput ? (
            <a
              href={mapsUrl(titikJemput.lat, titikJemput.lng)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-lautmu underline-offset-2 hover:underline"
            >
              🗺 Buka titik di Google Maps
            </a>
          ) : (
            <p className="mt-2 text-xs text-zinc-400">
              Isi titik koordinat untuk membuka lokasi di Google Maps. Lihat
              koordinat dengan klik kanan titik di Google Maps.
            </p>
          )}
        </div>
      </div>

      {/* ===== Tujuan ===== */}
      <div className="space-y-3">
        <div>
          <label htmlFor="tujuan" className={labelCls}>
            Tujuan <span className="text-red-500">*</span>
          </label>
          <input
            id="tujuan"
            className={inputCls}
            value={form.tujuan}
            onChange={set("tujuan")}
            placeholder="Ketik manual tujuan (mis. RSUD Klaten)"
            required
          />
        </div>

        <div className="space-y-2">
          <span className="block text-sm font-semibold text-lautmu-navy">
            Titik Koordinat Tujuan <span className="text-zinc-400">(opsional)</span>
          </span>
          <div className="grid grid-cols-2 gap-2">
            <input
              aria-label="Latitude tujuan"
              className={inputCls}
              value={form.latTujuan}
              onChange={set("latTujuan")}
              placeholder="Latitude"
              inputMode="decimal"
            />
            <input
              aria-label="Longitude tujuan"
              className={inputCls}
              value={form.lngTujuan}
              onChange={set("lngTujuan")}
              placeholder="Longitude"
              inputMode="decimal"
            />
          </div>
          <MapPicker
            lat={form.latTujuan}
            lng={form.lngTujuan}
            onChange={(la, ln) =>
              setForm((s) => ({ ...s, latTujuan: la, lngTujuan: ln }))
            }
          />
          {titikTujuan && (
            <a
              href={mapsUrl(titikTujuan.lat, titikTujuan.lng)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-lautmu underline-offset-2 hover:underline"
            >
              🗺 Buka titik di Google Maps
            </a>
          )}
        </div>

        {jarakKm != null && (
          <p className="rounded-xl border border-lautmu-soft bg-lautmu-mist px-4 py-2.5 text-sm font-semibold text-lautmu-navy">
            📏 Estimasi jarak penjemputan → tujuan: {jarakText} km
          </p>
        )}
      </div>

      {/* ===== Antar jemput ===== */}
      <fieldset>
        <legend className={labelCls}>
          Layanan Antar Jemput <span className="text-red-500">*</span>
        </legend>
        <div className="flex gap-3">
          {["Antar saja", "Antar dan Pulang"].map((v) => (
            <label
              key={v}
              className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                form.antarJemput === v
                  ? "border-lautmu bg-lautmu-mist text-lautmu"
                  : "border-zinc-200 bg-white text-zinc-600"
              }`}
            >
              <input
                type="radio"
                name="antarJemput"
                value={v}
                checked={form.antarJemput === v}
                onChange={set("antarJemput")}
                className="accent-[#a00060]"
              />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      {/* ===== Waktu (24 jam) ===== */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="waktuJemput" className={labelCls}>
            Waktu Penjemputan <span className="text-red-500">*</span>
          </label>
          <WaktuSelect
            id="waktuJemput"
            value={form.waktuJemput}
            required
            onChange={(v) => setForm((s) => ({ ...s, waktuJemput: v }))}
          />
          <p className="mt-1 text-xs text-zinc-400">Format 24 jam (00–23).</p>
        </div>
        <div>
          <label className={labelCls}>
            Waktu Pulang <span className="text-zinc-400">(opsional)</span>
          </label>
          <WaktuSelect
            id="waktuPulang"
            value={form.waktuPulang}
            onChange={(v) => setForm((s) => ({ ...s, waktuPulang: v }))}
          />
          <p className="mt-1 text-xs text-zinc-400">Format 24 jam (00–23).</p>
        </div>
      </div>

      {/* ===== Donasi & catatan ===== */}
      <div>
        <label htmlFor="donasi" className={labelCls}>
          Donasi / Infak / Shodaqoh
        </label>
        <input
          id="donasi"
          className={inputCls}
          value={form.donasi}
          onChange={set("donasi")}
          placeholder="Nominal infak (tidak wajib)"
        />
      </div>
      <div>
        <label htmlFor="catatan" className={labelCls}>
          Catatan <span className="text-zinc-400">(opsional)</span>
        </label>
        <textarea
          id="catatan"
          rows={3}
          className={inputCls}
          value={form.catatan}
          onChange={set("catatan")}
          placeholder="Info tambahan bila diperlukan"
        />
      </div>

      {submitted ? (
        <div className="rounded-2xl border border-lautmu-soft bg-lautmu-mist p-6 text-center">
          <p className="text-lg font-bold text-lautmu-navy">
            Permohonan Anda sedang dibuka di WhatsApp 🎉
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">
            Tekan <strong>Kirim</strong> di WhatsApp untuk mengirim ke operator
            LAUTMU. Bila jendela tidak terbuka, klik tombol di bawah.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-lautmu px-6 py-3 text-sm font-bold text-white shadow-md shadow-lautmu/25 transition-all hover:-translate-y-0.5 hover:bg-lautmu-600"
          >
            Buka WhatsApp Sekarang
          </a>
          <p className="mt-4 text-xs text-zinc-500">
            Call Center: {callCenter}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-lautmu px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-lautmu/25 transition-all hover:-translate-y-0.5 hover:bg-lautmu-600 disabled:opacity-60"
          >
            {sending ? "Menyiapkan..." : "Kirim Permohonan via WhatsApp"}
          </button>
          <p className="text-xs text-zinc-500">
            Data dikirim ke WhatsApp operator LAUTMU.
          </p>
        </div>
      )}
    </form>
  );
}
