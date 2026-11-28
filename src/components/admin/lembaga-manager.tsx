"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export type LembagaUnit = {
  id: number;
  type: "majelis" | "prm" | "ortom";
  slug: string;
  nama: string;
  deskripsi: string;
  sort: number;
  count: number;
  eventCount: number;
  posts: { berita: number; artikel: number; khutbah: number; kultum: number };
  meta: Record<string, unknown>;
};

const TYPE_LABEL: Record<LembagaUnit["type"], string> = {
  majelis: "Majelis & Lembaga",
  prm: "Pimpinan Ranting (PRM)",
  ortom: "Organisasi Otonom (Ortom)",
};

const TYPE_ORDER: LembagaUnit["type"][] = ["majelis", "prm", "ortom"];

function badgeOf(u: LembagaUnit): string {
  if (u.type === "prm") return "PRM";
  const s = typeof u.meta.singkatan === "string" ? u.meta.singkatan : "";
  return s || (u.type === "ortom" ? "Ortom" : "Unit");
}

function alamatOf(u: LembagaUnit): string {
  return typeof u.meta.alamat === "string" ? u.meta.alamat : "";
}

export default function LembagaManager({ units }: { units: LembagaUnit[] }) {
  const router = useRouter();

  // ── Tambah ────────────────────────────────────────────
  const [showAdd, setShowAdd] = useState(false);
  const [jenis, setJenis] = useState<LembagaUnit["type"]>("majelis");
  const [nama, setNama] = useState("");
  const [singkatan, setSingkatan] = useState("");
  const [alamat, setAlamat] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  // ── Edit nama ─────────────────────────────────────────
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editSingkatan, setEditSingkatan] = useState("");

  function nextSort(type: LembagaUnit["type"]): number {
    const list = units.filter((u) => u.type === type);
    return Math.max(-1, ...list.map((u) => u.sort)) + 1;
  }

  async function add() {
    const n = nama.trim();
    if (!n) {
      setMsg({ ok: false, text: "Nama wajib diisi." });
      return;
    }
    setBusy(true);
    setMsg(null);
    const meta =
      jenis === "prm"
        ? { alamat: alamat.trim(), ketua: "" }
        : { singkatan: singkatan.trim(), ...(jenis === "ortom" ? { logo: "" } : {}) };
    const res = await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: jenis,
        title: n,
        body: deskripsi.trim(),
        meta,
        sort: nextSort(jenis),
      }),
    });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal menambah." });
      return;
    }
    setNama("");
    setSingkatan("");
    setAlamat("");
    setDeskripsi("");
    setMsg({ ok: true, text: "Unit ditambahkan." });
    router.refresh();
  }

  function startEdit(u: LembagaUnit) {
    setEditingId(u.id);
    setEditName(u.nama);
    setEditSingkatan(
      typeof u.meta.singkatan === "string" ? u.meta.singkatan : "",
    );
  }

  async function saveEdit(u: LembagaUnit) {
    const n = editName.trim();
    if (!n) return;
    setBusy(true);
    setMsg(null);
    const meta =
      u.type === "prm"
        ? u.meta
        : { ...u.meta, singkatan: editSingkatan.trim() };
    const res = await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: u.id,
        kind: u.type,
        title: n,
        body: u.deskripsi,
        meta,
        sort: u.sort,
      }),
    });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal menyimpan nama." });
      return;
    }
    setEditingId(null);
    setMsg({ ok: true, text: "Nama diperbarui." });
    router.refresh();
  }

  async function del(u: LembagaUnit) {
    if (
      !window.confirm(
        `Hapus "${u.nama}"? Akun, media, dan program kerjanya juga ikut terhapus.`,
      )
    ) {
      return;
    }
    setBusy(true);
    setMsg(null);
    await fetch(`/api/content?id=${u.id}`, { method: "DELETE" });
    setBusy(false);
    setMsg({ ok: true, text: "Unit dihapus." });
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-brand-deeper">
            Semua Unit
          </h1>
          <p className="text-sm text-zinc-500">
            Tambah, ubah nama, atau hapus unit (majelis/lembaga, PRM, ortom).
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="rounded-lg bg-brand px-3 py-2 text-xs font-bold text-white hover:bg-brand-dark"
        >
          {showAdd ? "Tutup" : "+ Tambah Unit"}
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            add();
          }}
          className="max-w-xl space-y-3 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm"
        >
          <h2 className="text-sm font-bold text-brand-deeper">Tambah Unit Baru</h2>
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Jenis
            </label>
            <select
              value={jenis}
              onChange={(e) => setJenis(e.target.value as LembagaUnit["type"])}
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            >
              <option value="majelis">Majelis / Lembaga</option>
              <option value="prm">PRM (Ranting)</option>
              <option value="ortom">Ortom</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Nama
            </label>
            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Nama unit…"
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          {jenis === "prm" ? (
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Alamat (opsional)
              </label>
              <input
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                placeholder="Desa, Kecamatan Wedi, Klaten"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          ) : (
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                Singkatan (opsional)
              </label>
              <input
                value={singkatan}
                onChange={(e) => setSingkatan(e.target.value)}
                placeholder="Contoh: LSB"
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          )}
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              Deskripsi (opsional)
            </label>
            <textarea
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              rows={2}
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <button
            type="submit"
            disabled={busy || !nama.trim()}
            className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            {busy ? "Menyimpan..." : "Simpan Unit"}
          </button>
        </form>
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

      {TYPE_ORDER.map((type) => {
        const list = units
          .filter((u) => u.type === type)
          .sort((a, b) => a.sort - b.sort || a.id - b.id);
        if (list.length === 0) return null;
        return (
          <section key={type} className="space-y-3">
            <h2 className="text-lg font-bold text-brand-deeper">
              {TYPE_LABEL[type]}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((u) => {
                const editing = editingId === u.id;
                const totalPosts =
                  u.posts.berita + u.posts.artikel + u.posts.khutbah + u.posts.kultum;
                const postParts = [
                  u.posts.berita ? `${u.posts.berita} berita` : "",
                  u.posts.artikel ? `${u.posts.artikel} artikel` : "",
                  u.posts.khutbah ? `${u.posts.khutbah} khutbah` : "",
                  u.posts.kultum ? `${u.posts.kultum} kultum` : "",
                ].filter(Boolean);
                return (
                  <div
                    key={u.id}
                    className="rounded-2xl border border-brand-mint bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-block rounded-full bg-brand-mint px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand">
                        {badgeOf(u)}
                      </span>
                      <div className="flex shrink-0 gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            editing ? saveEdit(u) : startEdit(u)
                          }
                          disabled={busy}
                          className="rounded-md px-2 py-1 text-xs font-semibold text-brand hover:bg-brand-mist"
                        >
                          {editing ? "Simpan" : "Edit Nama"}
                        </button>
                        <button
                          type="button"
                          onClick={() => del(u)}
                          disabled={busy}
                          className="rounded-md px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>

                    {editing ? (
                      <div className="mt-2 space-y-2">
                        <div className="flex gap-2">
                          <input
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            autoFocus
                            placeholder="Nama"
                            className="w-full rounded-lg border border-zinc-200 px-2 py-1.5 text-sm outline-none focus:border-brand"
                          />
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="rounded-lg px-2 py-1.5 text-xs font-semibold text-zinc-500 hover:bg-zinc-100"
                          >
                            Batal
                          </button>
                        </div>
                        {u.type !== "prm" && (
                          <input
                            value={editSingkatan}
                            onChange={(e) => setEditSingkatan(e.target.value)}
                            placeholder="Singkatan"
                            className="w-full rounded-lg border border-zinc-200 px-2 py-1.5 text-sm outline-none focus:border-brand"
                          />
                        )}
                      </div>
                    ) : (
                      <h2 className="mt-2 text-base font-bold leading-snug text-brand-deeper">
                        {u.nama}
                      </h2>
                    )}

                    {u.type === "prm" && alamatOf(u) && (
                      <p className="mt-1 text-xs text-zinc-400">{alamatOf(u)}</p>
                    )}
                    <div className="mt-3 space-y-1.5 border-t border-brand-mint/60 pt-3 text-xs text-zinc-500">
                      <p className="flex items-center gap-1.5">
                        <span>📷</span>
                        <span className="font-semibold text-zinc-600">
                          {u.eventCount} event dokumentasi
                        </span>
                        <span>·</span>
                        <span>{u.count} file</span>
                      </p>
                      {totalPosts === 0 ? (
                        <p>📝 Belum ada kiriman</p>
                      ) : (
                        <p>
                          📝 {totalPosts} kiriman: {postParts.join(" · ")}
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/admin/lembaga/${u.slug}`}
                      className="mt-3 inline-block text-xs font-semibold text-brand hover:underline"
                    >
                      Kelola →
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
