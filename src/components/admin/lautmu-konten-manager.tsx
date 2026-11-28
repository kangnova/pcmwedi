"use client";

import {
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  LAUTMU_SECTIONS,
  DEFAULT_KONTEN,
  type LautmuKonten,
  type LautmuSectionKey,
  type LayananItem,
  type ArmadaCard,
  type FotoItem,
  type KontakItem,
} from "@/lib/lautmu-konten";

const inp =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";
const lbl = "mb-1 block text-xs font-semibold text-zinc-600";

/* ---------- primitif ---------- */

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label className={lbl}>{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-zinc-400">{hint}</p>}
    </div>
  );
}

function Text({
  label,
  value,
  onChange,
  area,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  area?: boolean;
  hint?: string;
}) {
  if (area) {
    return (
      <Field label={label} hint={hint}>
        <textarea
          className={inp}
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </Field>
    );
  }
  return (
    <Field label={label} hint={hint}>
      <input
        className={inp}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

function ImgInput({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: string;
  onChange: (path: string) => void;
  hint?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function pick(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/lautmu/konten/upload", {
        method: "POST",
        body: fd,
      });
      const j = await res.json().catch(() => null);
      if (!res.ok) throw new Error(j?.error || "Gagal upload gambar.");
      onChange(j.path as string);
    } catch (err) {
      setErr(err instanceof Error ? err.message : "Gagal upload gambar.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Field label={label} hint={hint}>
      <div className="flex flex-wrap items-start gap-3">
        {value && (
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg ring-1 ring-zinc-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Hapus gambar"
              className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-[10px] text-white hover:bg-red-600"
            >
              ✕
            </button>
          </div>
        )}
        <div>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={pick}
            disabled={busy}
            className="block w-full text-sm text-zinc-600 file:mr-3 file:rounded-lg file:border-0 file:bg-brand file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-deeper"
          />
          {busy && <p className="mt-1 text-xs text-zinc-400">Mengunggah...</p>}
          {err && <p className="mt-1 text-xs text-red-600">{err}</p>}
        </div>
      </div>
    </Field>
  );
}

/* ---------- list editor generik ---------- */

function ListEditor<T>({
  items,
  onChange,
  render,
  addLabel,
  newItem,
  itemLabel,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  render: (item: T, set: (next: T) => void, i: number) => ReactNode;
  addLabel: string;
  newItem: () => T;
  itemLabel: string;
}) {
  function add() {
    onChange([...items, newItem()]);
  }
  function remove(i: number) {
    onChange(items.filter((_, idx) => idx !== i));
  }
  function move(i: number, dir: -1 | 1) {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }
  const setAt = (i: number) => (next: T) =>
    onChange(items.map((it, idx) => (idx === i ? next : it)));

  return (
    <div className="space-y-3">
      {items.length === 0 && (
        <p className="rounded-lg border border-dashed border-zinc-300 p-4 text-center text-xs text-zinc-400">
          Belum ada {itemLabel}. Klik &quot;{addLabel}&quot; untuk menambah.
        </p>
      )}
      {items.map((item, i) => (
        <div
          key={i}
          className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-3"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-zinc-500">
              {itemLabel} #{i + 1}
            </span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => move(i, -1)}
                disabled={i === 0}
                aria-label="Naik"
                className="rounded border border-zinc-300 px-2 py-0.5 text-xs text-zinc-600 hover:bg-white disabled:opacity-40"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => move(i, 1)}
                disabled={i === items.length - 1}
                aria-label="Turun"
                className="rounded border border-zinc-300 px-2 py-0.5 text-xs text-zinc-600 hover:bg-white disabled:opacity-40"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label="Hapus"
                className="rounded border border-red-200 px-2 py-0.5 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                ✕
              </button>
            </div>
          </div>
          {render(item, setAt(i), i)}
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="rounded-lg border border-dashed border-brand/40 bg-brand-mist/40 px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-mist"
      >
        + {addLabel}
      </button>
    </div>
  );
}

/* ---------- editor per section ---------- */

function HeroEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["hero"];
  onChange: (v: LautmuKonten["hero"]) => void;
}) {
  const set = (k: keyof LautmuKonten["hero"]) => (val: string) =>
    onChange({ ...v, [k]: val });
  return (
    <div className="space-y-4">
      <ImgInput label="Logo (disarankan 1:1, PNG)" value={v.logo} onChange={set("logo")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={set("eyebrow")} />
        <Text label="Judul besar" value={v.title} onChange={set("title")} />
        <Text label="Sub-judul" value={v.subtitle} onChange={set("subtitle")} />
        <Text label="Teks tombol utama" value={v.btn1} onChange={set("btn1")} />
        <Text
          label="Teks tombol emergency (nomor otomatis ditambahkan)"
          value={v.btn2}
          onChange={set("btn2")}
        />
      </div>
      <Text label="Deskripsi" value={v.desc} onChange={set("desc")} area />
      <Text label="Catatan kecil bawah" value={v.footnote} onChange={set("footnote")} area />
    </div>
  );
}

function LayananEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["layanan"];
  onChange: (v: LautmuKonten["layanan"]) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={(x) => onChange({ ...v, eyebrow: x })} />
        <Text label="Judul" value={v.title} onChange={(x) => onChange({ ...v, title: x })} />
      </div>
      <ListEditor<LayananItem>
        items={v.items}
        onChange={(items) => onChange({ ...v, items })}
        addLabel="Tambah Layanan"
        itemLabel="Layanan"
        newItem={() => ({ icon: "🚑", t: "", d: "", nomor: "" })}
        render={(item, set) => (
          <div className="grid gap-3 sm:grid-cols-2">
            <Text label="Ikon (emoji)" value={item.icon} onChange={(x) => set({ ...item, icon: x })} />
            <Text label="Nomor (opsional, tampil sebagai tombol tel)" value={item.nomor} onChange={(x) => set({ ...item, nomor: x })} />
            <Text label="Judul" value={item.t} onChange={(x) => set({ ...item, t: x })} />
            <Text label="Deskripsi" value={item.d} onChange={(x) => set({ ...item, d: x })} />
          </div>
        )}
      />
    </div>
  );
}

function TentangEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["tentang"];
  onChange: (v: LautmuKonten["tentang"]) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={(x) => onChange({ ...v, eyebrow: x })} />
        <Text label="Judul" value={v.title} onChange={(x) => onChange({ ...v, title: x })} />
      </div>
      <Text label="Paragraf" value={v.paragraf} onChange={(x) => onChange({ ...v, paragraf: x })} area />
      <ListEditor<ArmadaCard>
        items={v.items}
        onChange={(items) => onChange({ ...v, items })}
        addLabel="Tambah Armada"
        itemLabel="Armada"
        newItem={() => ({ nama: "", ket: "" })}
        render={(item, set) => (
          <div className="grid gap-3 sm:grid-cols-2">
            <Text label="Nama" value={item.nama} onChange={(x) => set({ ...item, nama: x })} />
            <Text label="Keterangan" value={item.ket} onChange={(x) => set({ ...item, ket: x })} />
          </div>
        )}
      />
    </div>
  );
}

function ArmadaEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["armada"];
  onChange: (v: LautmuKonten["armada"]) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={(x) => onChange({ ...v, eyebrow: x })} />
        <Text label="Judul" value={v.title} onChange={(x) => onChange({ ...v, title: x })} />
      </div>
      <ListEditor<FotoItem>
        items={v.items}
        onChange={(items) => onChange({ ...v, items })}
        addLabel="Tambah Foto Armada"
        itemLabel="Foto"
        newItem={() => ({ src: "", alt: "" })}
        render={(item, set) => (
          <div className="grid gap-3 sm:grid-cols-2">
            <ImgInput label="Foto" value={item.src} onChange={(x) => set({ ...item, src: x })} />
            <Text label="Teks alternatif (alt)" value={item.alt} onChange={(x) => set({ ...item, alt: x })} />
          </div>
        )}
      />
    </div>
  );
}

function BrosurEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["brosur"];
  onChange: (v: LautmuKonten["brosur"]) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={(x) => onChange({ ...v, eyebrow: x })} />
        <Text label="Judul" value={v.title} onChange={(x) => onChange({ ...v, title: x })} />
      </div>
      <Text label="Deskripsi" value={v.desc} onChange={(x) => onChange({ ...v, desc: x })} area />
      <ImgInput label="Gambar brosur" value={v.gambar} onChange={(x) => onChange({ ...v, gambar: x })} />
    </div>
  );
}

function GaleriEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["galeri"];
  onChange: (v: LautmuKonten["galeri"]) => void;
}) {
  return (
    <div className="space-y-4">
      <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={(x) => onChange({ ...v, eyebrow: x })} />
      <Text label="Deskripsi" value={v.desc} onChange={(x) => onChange({ ...v, desc: x })} area />
      <p className="rounded-lg bg-zinc-50 px-3 py-2 text-xs text-zinc-500">
        Foto-fotonya dikelola di tab &quot;Galeri Dokumentasi&quot; (menu
        Permohonan LAUTMU), bukan di sini.
      </p>
    </div>
  );
}

function PermohonanEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["permohonan"];
  onChange: (v: LautmuKonten["permohonan"]) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={(x) => onChange({ ...v, eyebrow: x })} />
        <Text label="Judul" value={v.title} onChange={(x) => onChange({ ...v, title: x })} />
        <Text
          label="Nomor WA operator (penerima permohonan)"
          value={v.operator_wa}
          onChange={(x) => onChange({ ...v, operator_wa: x })}
          hint="Pesan WA pemohon dikirim ke nomor ini. Format bebas (08xx / 62xx)."
        />
      </div>
      <Text label="Deskripsi" value={v.desc} onChange={(x) => onChange({ ...v, desc: x })} area />
    </div>
  );
}

function SyaratEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["syarat"];
  onChange: (v: LautmuKonten["syarat"]) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={(x) => onChange({ ...v, eyebrow: x })} />
        <Text label="Judul" value={v.title} onChange={(x) => onChange({ ...v, title: x })} />
      </div>
      <Text label="Peringatan (kotak merah)" value={v.warning} onChange={(x) => onChange({ ...v, warning: x })} area />
      <ListEditor<string>
        items={v.items}
        onChange={(items) => onChange({ ...v, items })}
        addLabel="Tambah Poin"
        itemLabel="Poin"
        newItem={() => ""}
        render={(item, set) => (
          <Text label="Isi poin" value={item} onChange={set} area />
        )}
      />
    </div>
  );
}

function KontakEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["kontak"];
  onChange: (v: LautmuKonten["kontak"]) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={(x) => onChange({ ...v, eyebrow: x })} />
        <Text label="Judul" value={v.title} onChange={(x) => onChange({ ...v, title: x })} />
        <Text label="Label Emergency" value={v.emergency_label} onChange={(x) => onChange({ ...v, emergency_label: x })} />
        <Text label="Nomor Emergency (Driver)" value={v.emergency_no} onChange={(x) => onChange({ ...v, emergency_no: x })} />
        <Text label="Label Call Center" value={v.callcenter_label} onChange={(x) => onChange({ ...v, callcenter_label: x })} />
        <Text label="Nomor Call Center" value={v.callcenter_no} onChange={(x) => onChange({ ...v, callcenter_no: x })} />
      </div>
      <ListEditor<KontakItem>
        items={v.items}
        onChange={(items) => onChange({ ...v, items })}
        addLabel="Tambah Kontak"
        itemLabel="Kontak"
        newItem={() => ({ nama: "", no: "" })}
        render={(item, set) => (
          <div className="grid gap-3 sm:grid-cols-2">
            <Text label="Nama" value={item.nama} onChange={(x) => set({ ...item, nama: x })} />
            <Text label="Nomor" value={item.no} onChange={(x) => set({ ...item, no: x })} />
          </div>
        )}
      />
    </div>
  );
}

function DukungEditor({
  v,
  onChange,
}: {
  v: LautmuKonten["dukung"];
  onChange: (v: LautmuKonten["dukung"]) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Label atas (eyebrow)" value={v.eyebrow} onChange={(x) => onChange({ ...v, eyebrow: x })} />
        <Text label="Judul" value={v.title} onChange={(x) => onChange({ ...v, title: x })} />
      </div>
      <Text label="Deskripsi" value={v.desc} onChange={(x) => onChange({ ...v, desc: x })} area />
      <ImgInput label="Gambar QRIS" value={v.qris} onChange={(x) => onChange({ ...v, qris: x })} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Text label="Teks di bawah QRIS" value={v.caption} onChange={(x) => onChange({ ...v, caption: x })} />
        <Text label="Teks kecil (ucapan terima kasih)" value={v.caption2} onChange={(x) => onChange({ ...v, caption2: x })} />
      </div>
    </div>
  );
}

/* ---------- komponen utama ---------- */

export default function LautmuKontenManager({
  konten,
}: {
  konten: LautmuKonten;
}) {
  const router = useRouter();
  const [section, setSection] = useState<LautmuSectionKey>("hero");
  const [k, setK] = useState<LautmuKonten>(() => structuredClone(konten));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const current = k[section];
  const currentLabel =
    LAUTMU_SECTIONS.find((s) => s.key === section)?.label ?? section;

  function setCurrent(v: LautmuKonten[LautmuSectionKey]) {
    setK((prev) => ({ ...prev, [section]: v }));
  }

  async function save() {
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      const res = await fetch("/api/lautmu/konten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, data: current }),
      });
      const j = await res.json().catch(() => null);
      if (!res.ok) throw new Error(j?.error || "Gagal menyimpan.");
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Terjadi kesalahan.");
    } finally {
      setBusy(false);
    }
  }

  async function resetToDefault() {
    if (!confirm(`Kembalikan "${currentLabel}" ke teks bawaan?`)) return;
    setError("");
    await fetch(`/api/lautmu/konten?section=${section}`, { method: "DELETE" });
    setK((prev) => ({
      ...prev,
      [section]: structuredClone(DEFAULT_KONTEN[section]),
    }));
    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 2500);
  }

  const Editor = (
    {
      hero: HeroEditor,
      layanan: LayananEditor,
      tentang: TentangEditor,
      armada: ArmadaEditor,
      brosur: BrosurEditor,
      galeri: GaleriEditor,
      permohonan: PermohonanEditor,
      syarat: SyaratEditor,
      kontak: KontakEditor,
      dukung: DukungEditor,
    }[section] as unknown
  ) as (props: {
    v: LautmuKonten[LautmuSectionKey];
    onChange: (v: LautmuKonten[LautmuSectionKey]) => void;
  }) => ReactNode;

  return (
    <div className="space-y-5">
      <p className="rounded-xl bg-brand-mist/40 px-4 py-2.5 text-sm text-brand-deeper">
        Kelola isi halaman publik <strong>/lautmu</strong> tanpa menyentuh
        koding. Pilih bagian di bawah, edit, lalu tekan <strong>Simpan</strong>.
        Teks yang belum pernah diubah memakai nilai bawaan.
      </p>

      <div className="flex flex-wrap gap-2">
        {LAUTMU_SECTIONS.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => {
              setSection(s.key);
              setError("");
              setSaved(false);
            }}
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              section === s.key
                ? "bg-brand text-white"
                : "bg-white text-zinc-600 hover:bg-zinc-100"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-base font-bold text-brand-deeper">
            {currentLabel}
          </h3>
          <button
            type="button"
            onClick={resetToDefault}
            className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-100"
          >
            ↺ Reset ke bawaan
          </button>
        </div>

        <Editor v={current} onChange={setCurrent} />

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
            {error}
          </p>
        )}
        {saved && (
          <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
            ✓ Tersimpan. Perubahan langsung tampil di halaman publik.
          </p>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={save}
            disabled={busy}
            className="rounded-lg bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-deeper disabled:opacity-50"
          >
            {busy ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}
