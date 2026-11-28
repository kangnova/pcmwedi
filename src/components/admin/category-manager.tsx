"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export type CategoryItem = { id: number; name: string };

export default function CategoryManager({
  type,
  label,
  categories,
}: {
  type: string;
  label: string;
  categories: CategoryItem[];
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function add() {
    const n = name.trim();
    if (!n) return;
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, name: n }),
    });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal menambah kategori." });
      return;
    }
    setName("");
    setMsg({ ok: true, text: "Kategori ditambahkan." });
    router.refresh();
  }

  async function del(id: number) {
    if (!window.confirm("Hapus kategori ini? Postingan yang memakainya tetap tersimpan.")) {
      return;
    }
    await fetch(`/api/categories?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-brand-deeper">
          Daftar Kategori {label} ({categories.length})
        </h2>
        <p className="text-sm text-zinc-500">
          Kategori ini muncul sebagai pilihan pada form {label.toLowerCase()}.
          Menghapus kategori tidak menghapus postingan yang sudah memakainya.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
        className="flex max-w-xl gap-2"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama kategori baru…"
          className="flex-1 rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
        />
        <button
          type="submit"
          disabled={busy || !name.trim()}
          className="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {busy ? "…" : "+ Tambah"}
        </button>
      </form>

      {msg && (
        <p
          className={`rounded-lg px-3 py-2 text-sm ${
            msg.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          {msg.text}
        </p>
      )}

      {categories.length === 0 ? (
        <p className="text-sm text-zinc-500">
          Belum ada kategori. Tambahkan satu di atas.
        </p>
      ) : (
        <div className="max-w-xl divide-y divide-zinc-100 rounded-2xl border border-zinc-200 bg-white">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center justify-between px-4 py-3">
              <span className="text-sm font-semibold text-brand-deeper">{c.name}</span>
              <button
                type="button"
                onClick={() => del(c.id)}
                className="text-sm font-semibold text-red-600 hover:underline"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
