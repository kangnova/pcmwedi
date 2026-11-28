"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  KATEGORI_LABEL,
  KATEGORI_ORDER,
  type UserKategori,
} from "@/lib/user-categories";

type UnitKategori = "majelis" | "lembaga" | "prm" | "ortom";

type U = {
  id: number;
  username: string;
  role: string;
  majelis_slug: string | null;
  kategori: UserKategori;
  nama: string;
};

type UnitOption = {
  slug: string;
  nama: string;
  kategori: UnitKategori;
};

const SELECTABLE: UserKategori[] = [
  "admin",
  "lautmu",
  "pimpinan",
  "majelis",
  "lembaga",
  "prm",
  "ortom",
];

const KATEGORI_BADGE: Record<UserKategori, string> = {
  admin: "bg-accent/20 text-accent-600",
  lautmu: "bg-cyan-50 text-cyan-700",
  pimpinan: "bg-violet-50 text-violet-700",
  majelis: "bg-brand-mint text-brand",
  lembaga: "bg-accent-soft text-accent-600",
  prm: "bg-brand/15 text-brand-deeper",
  ortom: "bg-blue-50 text-blue-700",
  unknown: "bg-zinc-100 text-zinc-500",
};

const inp =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-800 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";
const lbl = "mb-1 block text-xs font-semibold text-zinc-600";

function needsUnit(k: UserKategori): k is UnitKategori {
  return k === "majelis" || k === "lembaga" || k === "prm" || k === "ortom";
}

export default function UsersManager({
  users,
  units,
  defaults,
}: {
  users: U[];
  units: UnitOption[];
  defaults: Record<string, string>;
}) {
  const router = useRouter();
  const [modal, setModal] = useState<null | { mode: "add" } | { mode: "edit"; user: U }>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const grouped = useMemo(
    () =>
      KATEGORI_ORDER.map((k) => ({
        kategori: k,
        label: KATEGORI_LABEL[k],
        items: users
          .filter((u) => u.kategori === k)
          .sort((a, b) => (a.nama || a.username).localeCompare(b.nama || b.username)),
      })).filter((g) => g.items.length > 0),
    [users],
  );

  async function post(
    body: Record<string, unknown>,
  ): Promise<Record<string, unknown> | null> {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setMsg({ ok: false, text: data?.error || "Gagal menyimpan." });
        return null;
      }
      return data as Record<string, unknown>;
    } catch {
      setMsg({ ok: false, text: "Terjadi kesalahan jaringan." });
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword(u: U) {
    const label = KATEGORI_LABEL[u.kategori];
    if (!confirm(`Reset password "${u.username}" ke password default ${label}?`)) {
      return;
    }
    const data = await post({ action: "reset", id: u.id });
    if (data) {
      setMsg({
        ok: true,
        text: `Password baru "${u.username}": ${String(data.password ?? "")}`,
      });
    }
    router.refresh();
  }

  async function hapus(u: U) {
    if (!confirm(`Hapus pengguna "${u.username}"?`)) return;
    setBusy(true);
    setMsg(null);
    const res = await fetch(`/api/admin/users?id=${u.id}`, { method: "DELETE" });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal menghapus." });
      return;
    }
    setMsg({ ok: true, text: `Pengguna "${u.username}" dihapus.` });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      {/* Ringkasan per kategori */}
      <div className="flex flex-wrap gap-2">
        {grouped.map((g) => (
          <span
            key={g.kategori}
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${KATEGORI_BADGE[g.kategori]}`}
          >
            {g.label}
            <span className="font-extrabold">{g.items.length}</span>
          </span>
        ))}
        <span className="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-500">
          Total {users.length}
        </span>
      </div>

      {msg && (
        <p
          className={`rounded-lg px-4 py-2.5 text-sm ${
            msg.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          {msg.text}
        </p>
      )}

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-zinc-500">
          Password default saat ini (hanya di server, tidak di repo): Lautmu{" "}
          <code>{defaults.lautmu}</code> · Pimpinan <code>{defaults.pimpinan}</code>{" "}
          · Majelis <code>{defaults.majelis}</code> · Lembaga{" "}
          <code>{defaults.lembaga}</code> · PRM <code>{defaults.prm}</code> ·
          Ortom <code>{defaults.ortom}</code>. Password admin diatur di{" "}
          <code>.env</code> server.
        </p>
        <button
          type="button"
          onClick={() => setModal({ mode: "add" })}
          className="shrink-0 rounded-lg bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-deeper"
        >
          + Tambah Pengguna
        </button>
      </div>

      {/* Tabel pengguna */}
      <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-100 text-left text-xs uppercase tracking-wider text-zinc-400">
              <th className="px-4 py-3">Username</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Unit</th>
              <th className="px-4 py-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {grouped.map((g) => (
              <GroupRows
                key={g.kategori}
                kategori={g.kategori}
                label={g.label}
                items={g.items}
                onEdit={(u) => setModal({ mode: "edit", user: u })}
                onReset={resetPassword}
                onDelete={hapus}
                busy={busy}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal tambah / edit */}
      {modal && (
        <UserModal
          modal={modal}
          units={units}
          busy={busy}
          onClose={() => setModal(null)}
          onSaved={async (body, isCreate) => {
            const data = await post(body);
            if (data) {
              setModal(null);
              setMsg({
                ok: true,
                text: isCreate
                  ? `Pengguna dibuat. Password: ${String(data.password ?? "")}`
                  : "Pengguna diperbarui.",
              });
              router.refresh();
            }
          }}
        />
      )}
    </div>
  );
}

function GroupRows({
  kategori,
  label,
  items,
  onEdit,
  onReset,
  onDelete,
  busy,
}: {
  kategori: UserKategori;
  label: string;
  items: U[];
  onEdit: (u: U) => void;
  onReset: (u: U) => void;
  onDelete: (u: U) => void;
  busy: boolean;
}) {
  return (
    <>
      <tr className="border-b border-zinc-100 bg-zinc-50/60">
        <td
          colSpan={4}
          className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-500"
        >
          {label} ({items.length})
        </td>
      </tr>
      {items.map((u) => (
        <tr key={u.id} className="border-b border-zinc-50 last:border-0">
          <td className="px-4 py-3 font-semibold text-brand-deeper">
            {u.username}
          </td>
          <td className="px-4 py-3">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${KATEGORI_BADGE[u.kategori]}`}
            >
              {KATEGORI_LABEL[u.kategori]}
            </span>
          </td>
          <td className="px-4 py-3 text-zinc-500">
            {needsUnit(u.kategori) ? (u.nama || u.majelis_slug || "—") : "—"}
          </td>
          <td className="px-4 py-3">
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => onEdit(u)}
                disabled={busy}
                className="rounded border border-zinc-300 px-2.5 py-1 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 disabled:opacity-50"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onReset(u)}
                disabled={busy}
                className="rounded border border-brand-mint px-2.5 py-1 text-xs font-semibold text-brand hover:bg-brand-mist disabled:opacity-50"
              >
                Reset Password
              </button>
              <button
                type="button"
                onClick={() => onDelete(u)}
                disabled={busy}
                className="rounded bg-red-500 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-600 disabled:opacity-50"
              >
                Hapus
              </button>
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}

function UserModal({
  modal,
  units,
  busy,
  onClose,
  onSaved,
}: {
  modal: { mode: "add" } | { mode: "edit"; user: U };
  units: UnitOption[];
  busy: boolean;
  onClose: () => void;
  onSaved: (body: Record<string, unknown>, isCreate: boolean) => void;
}) {
  const editing = modal.mode === "edit" ? modal.user : null;
  const [username, setUsername] = useState(editing?.username ?? "");
  const [kategori, setKategori] = useState<UserKategori>(
    editing?.kategori ?? "admin",
  );
  const [unitSlug, setUnitSlug] = useState(editing?.majelis_slug ?? "");

  const unitOptions = needsUnit(kategori)
    ? units.filter((u) => u.kategori === kategori)
    : [];

  function submit(e: FormEvent) {
    e.preventDefault();
    const isCreate = modal.mode === "add";
    onSaved(
      {
        action: isCreate ? "create" : "update",
        ...(isCreate ? {} : { id: editing!.id }),
        username: username.trim(),
        kategori,
        unit_slug: needsUnit(kategori) ? unitSlug : null,
      },
      isCreate,
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="my-8 w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-brand-deeper">
            {editing ? `Edit Pengguna` : "Tambah Pengguna"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          >
            ✕
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className={lbl}>Username</label>
            <input
              className={inp}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="mis. lautmu / majelis-tabligh"
              required
            />
          </div>

          <div>
            <label className={lbl}>Kategori</label>
            <select
              className={inp}
              value={kategori}
              onChange={(e) => {
                setKategori(e.target.value as UserKategori);
                setUnitSlug("");
              }}
            >
              {SELECTABLE.map((k) => (
                <option key={k} value={k}>
                  {KATEGORI_LABEL[k]}
                </option>
              ))}
            </select>
          </div>

          {needsUnit(kategori) && (
            <div>
              <label className={lbl}>Unit</label>
              <select
                className={inp}
                value={unitSlug}
                onChange={(e) => setUnitSlug(e.target.value)}
                required
              >
                <option value="" disabled>
                  — Pilih unit —
                </option>
                {unitOptions.map((u) => (
                  <option key={u.slug} value={u.slug}>
                    {u.nama}
                  </option>
                ))}
              </select>
              {unitOptions.length === 0 && (
                <p className="mt-1 text-xs text-zinc-400">
                  Tidak ada unit kategori ini. Tambahkan unit dulu di menu Lembaga.
                </p>
              )}
            </div>
          )}

          <p className="rounded-lg bg-zinc-50 px-3 py-2 text-xs text-zinc-500">
            Password dibuat otomatis sesuai kategori (diatur di server) dan
            ditampilkan setelah akun disimpan.
          </p>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={busy}
              className="rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-deeper disabled:opacity-50"
            >
              {busy ? "Menyimpan..." : editing ? "Simpan" : "Tambah"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
