"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  rekapOperasional,
  summaryOperasional,
  REKAP_MODES,
  type RekapMode,
} from "@/lib/rekap";
import { CALL_CENTER } from "@/lib/lautmu";
import type { LautmuKonten } from "@/lib/lautmu-konten";
import LautmuKontenManager from "@/components/admin/lautmu-konten-manager";
import LautmuDokumentasi, {
  type DokumentasiItem,
} from "@/components/admin/lautmu-dokumentasi";

export type PermohonanItem = {
  id: number;
  nama_pemesan: string;
  no_hp: string;
  layanan: string;
  nama_pasien: string;
  alamat: string;
  infeksius: string;
  penyakit: string;
  kondisi: string;
  status_pengajuan: string;
  hari: string;
  tanggal: string;
  lokasi_jemput: string;
  koordinat_jemput: string;
  tujuan: string;
  koordinat_tujuan: string;
  jarak_km: string;
  antar_jemput: string;
  waktu_jemput: string;
  waktu_pulang: string;
  donasi: string;
  catatan: string;
  status: string;
  sopir: string;
  sopir_no: string;
  jadwal_tanggal: string;
  jadwal_waktu: string;
  status_jadwal: string;
  keterangan: string;
  created_at: string;
};

type Tab = "permohonan" | "jadwal" | "rekap" | "dokumentasi" | "konten";

type ModalState =
  | { type: "schedule"; id: number }
  | { type: "reject"; id: number }
  | { type: "batal"; id: number }
  | { type: "edit"; id: number }
  | null;

const HARI = [
  "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu",
];
const LAYANAN = [
  "Ambulance Transport",
  "Mobil Jenazah",
  "Layanan Umat Non Ambulance",
  "Layanan Umat Pick Up",
];
const JAM = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const MENIT = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));

const STATUS_META: Record<string, { label: string; cls: string }> = {
  pending: { label: "Menunggu", cls: "bg-amber-100 text-amber-700" },
  disetujui: { label: "Disetujui", cls: "bg-brand-mist text-brand" },
  ditolak: { label: "Ditolak", cls: "bg-red-100 text-red-600" },
};
const JADWAL_META: Record<string, { label: string; cls: string }> = {
  "": { label: "", cls: "" },
  upcoming: { label: "Upcoming", cls: "bg-sky-100 text-sky-700" },
  selesai: { label: "Selesai", cls: "bg-emerald-100 text-emerald-700" },
  batal: { label: "Batal Operasional", cls: "bg-red-100 text-red-600" },
};

const inp =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";
const lbl = "mb-1 block text-xs font-semibold text-zinc-600";

function wa(no: string) {
  return `https://wa.me/62${no.replace(/^0/, "").replace(/[^0-9]/g, "")}`;
}

function formatTanggal(iso: string): string {
  if (!iso) return "-";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function buildNotif(
  item: PermohonanItem,
  patch: Record<string, string>,
): string {
  const isBaru = item.status !== "disetujui";
  const lines = [
    `Assalamu'alaikum Bapak/Ibu ${item.nama_pemesan},`,
    "",
    isBaru
      ? "Alhamdulillah, permohonan layanan LAUTMU Wedi Anda telah DISETUJUI. Berikut jadwalnya:"
      : "Jadwal layanan LAUTMU Wedi Anda telah DIPERBARUI. Berikut jadwal terbarunya:",
    "",
    `• Layanan: ${item.layanan}`,
    `• Pasien: ${item.nama_pasien}`,
    `• Tanggal: ${formatTanggal(patch.jadwal_tanggal || item.jadwal_tanggal)}`,
    `• Waktu: ${patch.jadwal_waktu} WIB`,
    `• Sopir: ${patch.sopir}`,
    `• Kontak Sopir: ${patch.sopir_no}`,
    "",
    "Mohon konfirmasi ke nomor sopir di atas untuk koordinasi penjemputan.",
    "",
    `Butuh bantuan? Hubungi Call Center LAUTMU Wedi: ${CALL_CENTER}`,
    "Info lengkap layanan & kontak: https://pcmwedi.web.id/lautmu",
    "",
    "Kami tidak mematok jasa atas layanan ini, jika ada yang mengaku/meminta mohon diabaikan atau dilaporkan ke kami, namun jika berkenan ingin Donasi/Infaq/Shodaqoh bisa dititipkan ke driver, transfer ke Nomor Rekening 0383766568 (BNI atas nama bpk. Beny Rosario) atau datang langsung ke sekretariatan LautMu Wedi di Komplek Gedung Dakwah Muhammadiyah Wedi (Depan Kantor Pos Wedi)",
    "",
    "Untuk kritik dan Saran bisa langsung ke kontak nomor ini. Terima kasih.",
    "",
    "Wassalamu'alaikum wr. wb",
    "",
    "Admin LautMu PCM Wedi",
  ];
  return lines.join("\n");
}

// Pesan konfirmasi untuk SOPIR: jadwal bertugas + data pemohon + WA pemohon.
function buildSopirNotif(
  item: PermohonanItem,
  patch: Record<string, string> = {},
): string {
  const sopir = patch.sopir || item.sopir || "Sopir";
  const tgl = patch.jadwal_tanggal || item.jadwal_tanggal || item.tanggal;
  const wkt = patch.jadwal_waktu || item.jadwal_waktu || item.waktu_jemput;
  const mapsLink = (coord: string) =>
    coord ? `https://www.google.com/maps?q=${encodeURIComponent(coord)}` : "";
  const lines = [
    `Assalamu'alaikum Bapak/Ibu ${sopir},`,
    "",
    "Anda dijadwalkan BERTUGAS LAUTMU Wedi untuk mengantar/menjemput pasien. Berikut data pemohon:",
    "",
    `• Layanan: ${item.layanan}`,
    `• Pasien: ${item.nama_pasien}`,
    `• Kondisi: ${item.kondisi}`,
    `• Penyakit: ${item.penyakit}`,
    `• Hari/Tanggal: ${item.hari}, ${formatTanggal(tgl)}`,
    `• Waktu: ${wkt} WIB`,
    `• Jemput dari: ${item.lokasi_jemput}`,
    `• Tujuan: ${item.tujuan}`,
  ];
  if (item.koordinat_jemput)
    lines.push(
      `• Koordinat Jemput: ${item.koordinat_jemput} — ${mapsLink(item.koordinat_jemput)}`,
    );
  if (item.koordinat_tujuan)
    lines.push(
      `• Koordinat Tujuan: ${item.koordinat_tujuan} — ${mapsLink(item.koordinat_tujuan)}`,
    );
  if (item.jarak_km) lines.push(`• Estimasi Jarak: ${item.jarak_km} km`);
  lines.push(
    `• Pemesan: ${item.nama_pemesan}`,
    `• WA Pemohon: ${item.no_hp} (${wa(item.no_hp)})`,
    "",
    "Mohon koordinasi dengan pemohon untuk detail penjemputan.",
    "",
    `Call Center LAUTMU Wedi: ${CALL_CENTER}`,
  );
  return lines.join("\n");
}

function TimeSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [h, m] = value ? value.split(":") : ["", ""];
  return (
    <div className="flex gap-2">
      <select
        className={inp}
        value={h}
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
        className={inp}
        value={m}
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

function Btn({
  onClick,
  children,
  variant = "gray",
  disabled,
}: {
  onClick: () => void;
  children: ReactNode;
  variant?: "green" | "amber" | "red" | "gray";
  disabled?: boolean;
}) {
  const styles: Record<string, string> = {
    green: "bg-brand text-white hover:bg-brand-deeper",
    amber: "bg-amber-500 text-white hover:bg-amber-600",
    red: "bg-red-500 text-white hover:bg-red-600",
    gray: "border border-zinc-300 text-zinc-700 hover:bg-zinc-100",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50 ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-brand-deeper">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function LautmuManager({
  items,
  doks,
  konten,
}: {
  items: PermohonanItem[];
  doks: DokumentasiItem[];
  konten: LautmuKonten;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("permohonan");
  const [busy, setBusy] = useState<number | null>(null);
  const [modal, setModal] = useState<ModalState>(null);
  const [waNotif, setWaNotif] = useState<{
    nama: string;
    url: string;
    sopirUrl: string;
    pemohonSent: boolean;
  } | null>(null);

  async function mutate(
    id: number,
    patch: Record<string, string>,
  ): Promise<boolean> {
    setBusy(id);
    let ok = false;
    try {
      const res = await fetch("/api/lautmu/permohonan", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
      if (res.ok) {
        ok = true;
      } else {
        const j = await res.json().catch(() => null);
        alert(j?.error || "Gagal menyimpan perubahan.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan.");
    } finally {
      setBusy(null);
      setModal(null);
      router.refresh();
    }
    return ok;
  }

  // Setujui + jadwalkan: setelah tersimpan, kirim pemberitahuan WA ke pemohon.
  async function setujui(item: PermohonanItem, patch: Record<string, string>) {
    const ok = await mutate(item.id, patch);
    if (!ok) return;
    const msg = buildNotif(item, patch);
    const url = `${wa(item.no_hp)}?text=${encodeURIComponent(msg)}`;
    const sopirNo = patch.sopir_no || item.sopir_no;
    const sopirUrl = sopirNo
      ? `${wa(sopirNo)}?text=${encodeURIComponent(buildSopirNotif(item, patch))}`
      : "";
    setWaNotif({
      nama: item.nama_pemesan,
      url,
      sopirUrl,
      pemohonSent: false,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // Kirim konfirmasi jadwal ke sopir (data pemohon + WA pemohon).
  function kirimSopir(item: PermohonanItem) {
    const no = item.sopir_no;
    if (!no) {
      alert("Nomor sopir belum diisi. Isi lewat '📅 Jadwal / Sopir'.");
      return;
    }
    const url = `${wa(no)}?text=${encodeURIComponent(buildSopirNotif(item))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function hapus(id: number) {
    if (!confirm("Hapus permohonan ini?")) return;
    setBusy(id);
    await fetch(`/api/lautmu/permohonan?id=${id}`, { method: "DELETE" });
    setBusy(null);
    router.refresh();
  }

  function tandaiSelesai(id: number) {
    if (!confirm("Tandai permohonan ini sebagai Selesai (terealisasi)?")) return;
    void mutate(id, { status_jadwal: "selesai" });
  }

  const modalItem = modal ? items.find((x) => x.id === modal.id) : null;

  return (
    <div className="space-y-6">
      {waNotif && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-mist bg-brand-mist/50 px-4 py-3">
          <p className="text-sm text-brand-deeper">
            ✅ Permohonan <strong>{waNotif.nama}</strong> telah diproses.
            {waNotif.sopirUrl
              ? " Kirim pemberitahuan ke pemohon, lalu konfirmasi jadwal ke sopir."
              : " Kirim pemberitahuan WhatsApp ke pemohon lewat tombol di samping."}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={waNotif.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                setWaNotif((s) => (s ? { ...s, pemohonSent: true } : s))
              }
              className="rounded-full bg-brand px-4 py-1.5 text-xs font-bold text-white hover:bg-brand-deeper"
            >
              {waNotif.pemohonSent
                ? "Kirim Ulang WA Pemohon"
                : "Kirim WA ke Pemohon"}
            </a>
            {waNotif.pemohonSent && waNotif.sopirUrl && (
              <a
                href={waNotif.sopirUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-brand-deeper px-4 py-1.5 text-xs font-bold text-white hover:bg-black"
              >
                Kirim WA ke Sopir
              </a>
            )}
            <button
              type="button"
              onClick={() => setWaNotif(null)}
              className="rounded-full border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-600 hover:bg-white"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["permohonan", "Permohonan"],
            ["jadwal", "Jadwal Operasional"],
            ["rekap", "Rekap & Export"],
            ["dokumentasi", "Galeri Dokumentasi"],
            ["konten", "Konten Halaman"],
          ] as [Tab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              tab === key
                ? "bg-brand text-white"
                : "bg-white text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "permohonan" && (
        <PermohonanTab
          items={items}
          busy={busy}
          onApprove={(id) => setModal({ type: "schedule", id })}
          onSchedule={(id) => setModal({ type: "schedule", id })}
          onReject={(id) => setModal({ type: "reject", id })}
          onBatal={(id) => setModal({ type: "batal", id })}
          onEdit={(id) => setModal({ type: "edit", id })}
          onSelesai={tandaiSelesai}
          onDelete={hapus}
          onKirimSopir={kirimSopir}
        />
      )}

      {tab === "jadwal" && <JadwalTab items={items} />}

      {tab === "rekap" && <RekapTab items={items} />}

      {tab === "dokumentasi" && <LautmuDokumentasi doks={doks} />}

      {tab === "konten" && <LautmuKontenManager konten={konten} />}

      {/* Modals */}
      {modal?.type === "schedule" && modalItem && (
        <Modal
          title={
            modalItem.status === "disetujui"
              ? "Jadwalkan / Edit Sopir"
              : "Setujui & Jadwalkan"
          }
          onClose={() => setModal(null)}
        >
          <ScheduleModal
            item={modalItem}
            onClose={() => setModal(null)}
            onSubmit={(patch) => setujui(modalItem, patch)}
          />
        </Modal>
      )}

      {modal?.type === "reject" && modalItem && (
        <Modal title="Tolak Permohonan" onClose={() => setModal(null)}>
          <ReasonModal
            label="Alasan penolakan"
            initial={modalItem.keterangan}
            submitLabel="Tolak Permohonan"
            onClose={() => setModal(null)}
            onSubmit={(keterangan) =>
              mutate(modalItem.id, { status: "ditolak", keterangan })
            }
          />
        </Modal>
      )}

      {modal?.type === "batal" && modalItem && (
        <Modal title="Batal Operasional" onClose={() => setModal(null)}>
          <ReasonModal
            label="Keterangan / alasan pembatalan"
            initial={modalItem.keterangan}
            submitLabel="Tandai Batal"
            onClose={() => setModal(null)}
            onSubmit={(keterangan) =>
              mutate(modalItem.id, { status_jadwal: "batal", keterangan })
            }
          />
        </Modal>
      )}

      {modal?.type === "edit" && modalItem && (
        <Modal title={`Edit Permohonan #${modalItem.id}`} onClose={() => setModal(null)}>
          <EditModal
            item={modalItem}
            onClose={() => setModal(null)}
            onSubmit={(patch) => mutate(modalItem.id, patch)}
          />
        </Modal>
      )}
    </div>
  );
}

/* ================= Tab: Permohonan ================= */

function PermohonanTab({
  items,
  busy,
  onApprove,
  onSchedule,
  onReject,
  onBatal,
  onEdit,
  onSelesai,
  onDelete,
  onKirimSopir,
}: {
  items: PermohonanItem[];
  busy: number | null;
  onApprove: (id: number) => void;
  onSchedule: (id: number) => void;
  onReject: (id: number) => void;
  onBatal: (id: number) => void;
  onEdit: (id: number) => void;
  onSelesai: (id: number) => void;
  onDelete: (id: number) => void;
  onKirimSopir: (item: PermohonanItem) => void;
}) {
  const sum = useMemo(() => summaryOperasional(items), [items]);

  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-sm text-zinc-400">
        Belum ada permohonan masuk.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Chip label={`Menunggu: ${sum.pending}`} cls="bg-amber-100 text-amber-700" />
        <Chip label={`Disetujui: ${sum.disetujui}`} cls="bg-brand-mist text-brand" />
        <Chip label={`Ditolak: ${sum.ditolak}`} cls="bg-red-100 text-red-600" />
        <Chip label={`Selesai: ${sum.selesai}`} cls="bg-emerald-100 text-emerald-700" />
        <Chip label={`Batal: ${sum.batal}`} cls="bg-red-100 text-red-600" />
      </div>

      {items.map((r) => (
        <div
          key={r.id}
          className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                    STATUS_META[r.status]?.cls ?? "bg-zinc-100 text-zinc-600"
                  }`}
                >
                  {STATUS_META[r.status]?.label ?? r.status}
                </span>
                {JADWAL_META[r.status_jadwal]?.label && (
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                      JADWAL_META[r.status_jadwal].cls
                    }`}
                  >
                    {JADWAL_META[r.status_jadwal].label}
                  </span>
                )}
                <span className="inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                  {r.layanan}
                </span>
              </div>
              <p className="mt-2 text-lg font-extrabold text-brand-deeper">
                {r.nama_pasien}
                {r.infeksius === "Ya" && (
                  <span className="ml-2 text-xs font-bold text-amber-600">
                    ⚠ Infeksius
                  </span>
                )}
              </p>
            </div>
            <span className="text-xs text-zinc-400">#{r.id}</span>
          </div>

          <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            <Row k="Pemesan" v={`${r.nama_pemesan} (${r.no_hp})`} />
            <Row k="Hari / Tanggal" v={`${r.hari}, ${formatTanggal(r.tanggal)}`} />
            <Row k="Kondisi" v={r.kondisi} />
            <Row k="Penyakit" v={r.penyakit} />
            <Row k="Alamat" v={r.alamat} />
            <Row k="Alamat Jemput" v={r.lokasi_jemput} />
            <CoordLink k="Koordinat Jemput" v={r.koordinat_jemput} />
            <Row k="Tujuan" v={r.tujuan} />
            <CoordLink k="Koordinat Tujuan" v={r.koordinat_tujuan} />
            {r.jarak_km && <Row k="Estimasi Jarak" v={`${r.jarak_km} km`} />}
            <Row k="Antar Jemput" v={r.antar_jemput} />
            <Row k="Waktu Jemput" v={r.waktu_jemput ? `${r.waktu_jemput} WIB` : "-"} />
            <Row k="Waktu Pulang" v={r.waktu_pulang ? `${r.waktu_pulang} WIB` : "-"} />
            <Row k="Donasi" v={r.donasi || "-"} />
            <Row k="Diterima" v={r.created_at} />
          </dl>

          {r.status === "disetujui" && (r.sopir || r.jadwal_tanggal) && (
            <div className="mt-3 rounded-xl bg-brand-mist/50 px-4 py-3 text-sm">
              <p className="font-bold text-brand-deeper">📅 Jadwal Operasional</p>
              <p className="mt-1 text-zinc-700">
                Sopir: <strong>{r.sopir || "-"}</strong>
                {r.sopir_no && (
                  <>
                    {" · "}
                    <a
                      href={wa(r.sopir_no)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand underline"
                    >
                      {r.sopir_no}
                    </a>
                  </>
                )}
              </p>
              <p className="text-zinc-700">
                Jadwal:{" "}
                <strong>
                  {formatTanggal(r.jadwal_tanggal)}
                  {r.jadwal_waktu ? ` · ${r.jadwal_waktu} WIB` : ""}
                </strong>
              </p>
            </div>
          )}

          {(r.status_jadwal === "batal" || r.status === "ditolak") &&
            r.keterangan && (
              <p className="mt-3 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-700">
                <strong>Keterangan:</strong> {r.keterangan}
              </p>
            )}

          <div className="mt-4 flex flex-wrap gap-2">
            {r.status === "pending" && (
              <>
                <Btn onClick={() => onApprove(r.id)} variant="green">
                  ✓ Setujui & Jadwalkan
                </Btn>
                <Btn onClick={() => onReject(r.id)} variant="amber">
                  ✗ Tolak
                </Btn>
                <Btn onClick={() => onEdit(r.id)}>Edit</Btn>
                <Btn onClick={() => onDelete(r.id)} variant="red" disabled={busy === r.id}>
                  Hapus
                </Btn>
              </>
            )}
            {r.status === "disetujui" && (
              <>
                <Btn onClick={() => onSchedule(r.id)}>📅 Jadwal / Sopir</Btn>
                {(r.sopir || r.sopir_no) && (
                  <Btn onClick={() => onKirimSopir(r)}>📲 Kirim WA ke Sopir</Btn>
                )}
                {r.status_jadwal !== "selesai" && (
                  <Btn onClick={() => onSelesai(r.id)} variant="green">
                    ✓ Tandai Selesai
                  </Btn>
                )}
                {r.status_jadwal !== "batal" && (
                  <Btn onClick={() => onBatal(r.id)} variant="amber">
                    Batal
                  </Btn>
                )}
                <Btn onClick={() => onEdit(r.id)}>Edit</Btn>
                <Btn onClick={() => onDelete(r.id)} variant="red" disabled={busy === r.id}>
                  Hapus
                </Btn>
              </>
            )}
            {r.status === "ditolak" && (
              <>
                <Btn onClick={() => onApprove(r.id)} variant="green">
                  ✓ Setujui Ulang
                </Btn>
                <Btn onClick={() => onEdit(r.id)}>Edit</Btn>
                <Btn onClick={() => onDelete(r.id)} variant="red" disabled={busy === r.id}>
                  Hapus
                </Btn>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ================= Tab: Jadwal ================= */

function JadwalTab({ items }: { items: PermohonanItem[] }) {
  const approved = useMemo(
    () =>
      items
        .filter((x) => x.status === "disetujui")
        .sort((a, b) =>
          (a.jadwal_tanggal || a.tanggal).localeCompare(
            b.jadwal_tanggal || b.tanggal,
          ),
        ),
    [items],
  );
  const upcoming = approved.filter(
    (x) => x.status_jadwal !== "selesai" && x.status_jadwal !== "batal",
  );
  const selesai = approved.filter((x) => x.status_jadwal === "selesai");
  const batal = approved.filter((x) => x.status_jadwal === "batal");

  return (
    <div className="space-y-6">
      <JadwalSection
        title="Upcoming / Mendatang"
        badge="bg-sky-100 text-sky-700"
        rows={upcoming}
        empty="Belum ada jadwal mendatang."
      />
      <JadwalSection
        title="Selesai (Terealisasi)"
        badge="bg-emerald-100 text-emerald-700"
        rows={selesai}
        empty="Belum ada layanan yang terealisasi."
      />
      <JadwalSection
        title="Batal Operasional"
        badge="bg-red-100 text-red-600"
        rows={batal}
        empty="Tidak ada pembatalan."
      />
    </div>
  );
}

function JadwalSection({
  title,
  badge,
  rows,
  empty,
}: {
  title: string;
  badge: string;
  rows: PermohonanItem[];
  empty: string;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${badge}`}>
          {rows.length}
        </span>
        <h3 className="text-base font-bold text-brand-deeper">{title}</h3>
      </div>
      {rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-400">
          {empty}
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {rows.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold text-brand-deeper">{r.nama_pasien}</p>
                <span className="text-xs font-semibold text-zinc-500">
                  {r.layanan}
                </span>
              </div>
              <p className="mt-1 text-sm text-zinc-600">
                📍 {r.lokasi_jemput} → {r.tujuan}
              </p>
              <p className="mt-1 text-sm text-zinc-600">
                📅 {formatTanggal(r.jadwal_tanggal)}
                {r.jadwal_waktu ? ` · ${r.jadwal_waktu} WIB` : ""}
              </p>
              <p className="mt-1 text-sm text-zinc-600">
                🧑‍✈️ Sopir: <strong>{r.sopir || "-"}</strong>
                {r.sopir_no && (
                  <>
                    {" · "}
                    <a
                      href={`tel:+62${r.sopir_no.replace(/^0/, "")}`}
                      className="font-semibold text-brand underline"
                    >
                      {r.sopir_no}
                    </a>
                  </>
                )}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Pemesan: {r.nama_pemesan} ({r.no_hp})
              </p>
              {r.status_jadwal === "batal" && r.keterangan && (
                <p className="mt-2 rounded-lg bg-red-50 px-3 py-1.5 text-xs text-red-700">
                  Alasan: {r.keterangan}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= Tab: Rekap ================= */

function RekapTab({ items }: { items: PermohonanItem[] }) {
  const [mode, setMode] = useState<RekapMode>("bulanan");
  const summary = useMemo(() => summaryOperasional(items), [items]);
  const buckets = useMemo(
    () => rekapOperasional(mode, items),
    [mode, items],
  );

  const cards: { label: string; value: string; cls: string }[] = [
    { label: "Menunggu", value: String(summary.pending), cls: "bg-amber-100 text-amber-700" },
    { label: "Ditolak", value: String(summary.ditolak), cls: "bg-red-100 text-red-600" },
    { label: "Disetujui", value: String(summary.disetujui), cls: "bg-brand-mist text-brand" },
    { label: "Selesai", value: String(summary.selesai), cls: "bg-emerald-100 text-emerald-700" },
    { label: "Upcoming", value: String(summary.upcoming), cls: "bg-sky-100 text-sky-700" },
    { label: "Batal", value: String(summary.batal), cls: "bg-red-100 text-red-600" },
    {
      label: "Total Jarak",
      value: `${summary.jarak.toLocaleString("id-ID", { maximumFractionDigits: 1 })} km`,
      cls: "bg-zinc-100 text-zinc-700",
    },
    {
      label: "Total Donasi",
      value: `Rp ${summary.donasi.toLocaleString("id-ID")}`,
      cls: "bg-zinc-100 text-zinc-700",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Ringkasan */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`rounded-2xl p-4 text-center ${c.cls}`}
          >
            <p className="text-2xl font-extrabold">{c.value}</p>
            <p className="mt-1 text-xs font-semibold opacity-80">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Pilihan periode */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {REKAP_MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMode(m.value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                mode === m.value
                  ? "bg-brand text-white"
                  : "bg-white text-zinc-600 hover:bg-zinc-100"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <a
          href={`/api/lautmu/export?mode=${mode}`}
          className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-deeper"
        >
          ⬇ Export Rekap (Excel)
        </a>
      </div>

      {/* Tabel rekap */}
      <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-brand-deeper text-left text-white">
              <th className="px-4 py-3 font-semibold">Periode</th>
              <th className="px-4 py-3 text-center font-semibold">Disetujui</th>
              <th className="px-4 py-3 text-center font-semibold">Selesai</th>
              <th className="px-4 py-3 text-center font-semibold">Upcoming</th>
              <th className="px-4 py-3 text-center font-semibold">Batal</th>
              <th className="px-4 py-3 text-right font-semibold">Jarak (km)</th>
              <th className="px-4 py-3 text-right font-semibold">Donasi</th>
            </tr>
          </thead>
          <tbody>
            {buckets.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-zinc-400">
                  Belum ada data operasional yang disetujui.
                </td>
              </tr>
            ) : (
              buckets.map((b) => (
                <tr key={b.key} className="border-t border-zinc-100">
                  <td className="px-4 py-2.5 font-semibold text-zinc-700">
                    {b.label}
                  </td>
                  <td className="px-4 py-2.5 text-center">{b.total}</td>
                  <td className="px-4 py-2.5 text-center text-emerald-700">
                    {b.selesai}
                  </td>
                  <td className="px-4 py-2.5 text-center text-sky-700">
                    {b.upcoming}
                  </td>
                  <td className="px-4 py-2.5 text-center text-red-600">
                    {b.batal}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    {b.jarak.toLocaleString("id-ID", { maximumFractionDigits: 1 })}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    {b.donasi.toLocaleString("id-ID")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= Modals ================= */

function ScheduleModal({
  item,
  onClose,
  onSubmit,
}: {
  item: PermohonanItem;
  onClose: () => void;
  onSubmit: (patch: Record<string, string>) => void;
}) {
  const [sopir, setSopir] = useState(item.sopir);
  const [sopirNo, setSopirNo] = useState(item.sopir_no);
  const [tgl, setTgl] = useState(item.jadwal_tanggal || item.tanggal);
  const [wkt, setWkt] = useState(item.jadwal_waktu || item.waktu_jemput || "");

  function submit(e: FormEvent) {
    e.preventDefault();
    const sj =
      item.status_jadwal === "batal" || !item.status_jadwal
        ? "upcoming"
        : item.status_jadwal;
    onSubmit({
      status: "disetujui",
      status_jadwal: sj,
      sopir,
      sopir_no: sopirNo,
      jadwal_tanggal: tgl,
      jadwal_waktu: wkt,
      ...(sj === "upcoming" ? { keterangan: "" } : {}),
    });
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <p className="rounded-xl bg-zinc-50 px-4 py-2 text-sm text-zinc-600">
        Pemohon: <strong>{item.nama_pemesan}</strong> · Pasien:{" "}
        <strong>{item.nama_pasien}</strong> · {item.layanan}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={lbl}>
            Nama Sopir <span className="text-red-500">*</span>
          </label>
          <input
            className={inp}
            value={sopir}
            onChange={(e) => setSopir(e.target.value)}
            placeholder="Nama sopir"
            required
          />
        </div>
        <div>
          <label className={lbl}>
            Kontak Nomor Sopir <span className="text-red-500">*</span>
          </label>
          <input
            className={inp}
            type="tel"
            value={sopirNo}
            onChange={(e) => setSopirNo(e.target.value)}
            placeholder="08xx-xxxx-xxxx"
            required
          />
        </div>
        <div>
          <label className={lbl}>
            Tanggal Jadwal <span className="text-red-500">*</span>
          </label>
          <input
            className={inp}
            type="date"
            value={tgl}
            onChange={(e) => setTgl(e.target.value)}
            required
          />
        </div>
        <div>
          <label className={lbl}>
            Waktu Jadwal (24 jam) <span className="text-red-500">*</span>
          </label>
          <TimeSelect value={wkt} onChange={setWkt} />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Btn onClick={onClose}>Batal</Btn>
        <button
          type="submit"
          className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-deeper"
        >
          {item.status === "disetujui"
            ? "Simpan & Kirim WA"
            : "Setujui, Simpan & Kirim WA"}
        </button>
      </div>
    </form>
  );
}

function ReasonModal({
  label,
  initial,
  submitLabel,
  onClose,
  onSubmit,
}: {
  label: string;
  initial: string;
  submitLabel: string;
  onClose: () => void;
  onSubmit: (keterangan: string) => void;
}) {
  const [reason, setReason] = useState(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(reason.trim());
      }}
      className="space-y-4"
    >
      <div>
        <label className={lbl}>
          {label} <span className="text-red-500">*</span>
        </label>
        <textarea
          className={inp}
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Tulis keterangan / alasan"
          required
        />
      </div>
      <div className="flex justify-end gap-2">
        <Btn onClick={onClose}>Batal</Btn>
        <button
          type="submit"
          className="rounded-lg bg-red-500 px-5 py-2 text-sm font-bold text-white hover:bg-red-600"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

function EditModal({
  item,
  onClose,
  onSubmit,
}: {
  item: PermohonanItem;
  onClose: () => void;
  onSubmit: (patch: Record<string, string>) => void;
}) {
  const [f, setF] = useState({
    nama_pemesan: item.nama_pemesan,
    no_hp: item.no_hp,
    layanan: item.layanan,
    nama_pasien: item.nama_pasien,
    alamat: item.alamat,
    infeksius: item.infeksius,
    penyakit: item.penyakit,
    kondisi: item.kondisi,
    status_pengajuan: item.status_pengajuan,
    hari: item.hari,
    tanggal: item.tanggal,
    lokasi_jemput: item.lokasi_jemput,
    tujuan: item.tujuan,
    antar_jemput: item.antar_jemput,
    waktu_jemput: item.waktu_jemput,
    waktu_pulang: item.waktu_pulang,
    donasi: item.donasi,
    catatan: item.catatan,
  });
  const set =
    (key: keyof typeof f) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setF((s) => ({ ...s, [key]: e.target.value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ ...f });
      }}
      className="space-y-4"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Nama Pemesan *">
          <input className={inp} value={f.nama_pemesan} onChange={set("nama_pemesan")} required />
        </Field>
        <Field label="No HP *">
          <input className={inp} value={f.no_hp} onChange={set("no_hp")} required />
        </Field>
        <Field label="Layanan *">
          <select className={inp} value={f.layanan} onChange={set("layanan")}>
            {LAYANAN.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </Field>
        <Field label="Nama Pasien *">
          <input className={inp} value={f.nama_pasien} onChange={set("nama_pasien")} required />
        </Field>
        <Field label="Alamat *">
          <input className={inp} value={f.alamat} onChange={set("alamat")} required />
        </Field>
        <Field label="Infeksius *">
          <select className={inp} value={f.infeksius} onChange={set("infeksius")}>
            <option>Tidak</option>
            <option>Ya</option>
          </select>
        </Field>
        <Field label="Penyakit *">
          <input className={inp} value={f.penyakit} onChange={set("penyakit")} required />
        </Field>
        <Field label="Kondisi *">
          <select className={inp} value={f.kondisi} onChange={set("kondisi")}>
            <option>Duduk</option>
            <option>Berbaring</option>
          </select>
        </Field>
        <Field label="Status Pengajuan *">
          <select className={inp} value={f.status_pengajuan} onChange={set("status_pengajuan")}>
            <option>Biasa</option>
            <option>Darurat</option>
          </select>
        </Field>
        <Field label="Hari *">
          <select className={inp} value={f.hari} onChange={set("hari")}>
            <option value="" disabled>
              Pilih hari
            </option>
            {HARI.map((h) => (
              <option key={h}>{h}</option>
            ))}
          </select>
        </Field>
        <Field label="Tanggal *">
          <input className={inp} type="date" value={f.tanggal} onChange={set("tanggal")} required />
        </Field>
        <Field label="Antar/Jemput *">
          <select className={inp} value={f.antar_jemput} onChange={set("antar_jemput")}>
            <option>Antar saja</option>
            <option>Antar dan Pulang</option>
          </select>
        </Field>
        <Field label="Alamat Penjemputan *">
          <input className={inp} value={f.lokasi_jemput} onChange={set("lokasi_jemput")} required />
        </Field>
        <Field label="Tujuan *">
          <input className={inp} value={f.tujuan} onChange={set("tujuan")} required />
        </Field>
        <Field label="Waktu Jemput (24 jam)">
          <TimeSelect value={f.waktu_jemput} onChange={(v) => setF((s) => ({ ...s, waktu_jemput: v }))} />
        </Field>
        <Field label="Waktu Pulang (24 jam)">
          <TimeSelect value={f.waktu_pulang} onChange={(v) => setF((s) => ({ ...s, waktu_pulang: v }))} />
        </Field>
        <Field label="Donasi / Infak">
          <input className={inp} value={f.donasi} onChange={set("donasi")} />
        </Field>
      </div>
      <Field label="Catatan">
        <textarea className={inp} rows={2} value={f.catatan} onChange={set("catatan")} />
      </Field>
      <div className="flex justify-end gap-2">
        <Btn onClick={onClose}>Batal</Btn>
        <button
          type="submit"
          className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-deeper"
        >
          Simpan Perubahan
        </button>
      </div>
    </form>
  );
}

/* ================= Shared kecil ================= */

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className={lbl}>{label}</label>
      {children}
    </div>
  );
}

function Chip({ label, cls }: { label: string; cls: string }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${cls}`}>
      {label}
    </span>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-2">
      <dt className="w-32 shrink-0 font-semibold text-zinc-500">{k}</dt>
      <dd className="text-zinc-700">{v}</dd>
    </div>
  );
}

function CoordLink({ k, v }: { k: string; v: string }) {
  if (!v) return <Row k={k} v="-" />;
  return (
    <div className="flex gap-2">
      <dt className="w-32 shrink-0 font-semibold text-zinc-500">{k}</dt>
      <dd className="text-zinc-700">
        {v}{" "}
        <a
          href={`https://www.google.com/maps?q=${encodeURIComponent(v)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-brand underline"
        >
          Maps ↗
        </a>
      </dd>
    </div>
  );
}
