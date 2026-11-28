"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { KindDef } from "@/lib/content-config";

export type ContentRow = {
  id: number;
  title: string;
  body: string;
  meta: string;
  sort: number;
};

function normalizeMeta(raw: Record<string, unknown>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    out[k] = Array.isArray(v) ? v.join("\n") : typeof v === "string" ? v : "";
  }
  return out;
}

function FileField({
  value,
  onUploaded,
}: {
  value: string;
  onUploaded: (path: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setMsg(null);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/dokumen", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setMsg({ ok: false, text: data?.error || "Gagal unggah file." });
        return;
      }
      onUploaded(data.path);
      setMsg({ ok: true, text: "File terunggah. Klik Simpan untuk menyimpan." });
    } catch {
      setMsg({ ok: false, text: "Gagal unggah file." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-1.5">
      {value && (
        <a
          href={value}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
        >
          📎 {value.split("/").pop()}
        </a>
      )}
      <input
        type="file"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.odt,.ods"
        onChange={onFile}
        disabled={busy}
        className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
      />
      {busy && <p className="text-xs text-zinc-500">Mengunggah...</p>}
      {msg && (
        <p className={`text-xs ${msg.ok ? "text-green-600" : "text-red-600"}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}

function ImageField({
  value,
  onUploaded,
}: {
  value: string;
  onUploaded: (path: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setMsg(null);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/logo", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setMsg({ ok: false, text: data?.error || "Gagal unggah logo." });
        return;
      }
      onUploaded(data.path);
      setMsg({ ok: true, text: "Logo terunggah. Klik Simpan untuk menyimpan." });
    } catch {
      setMsg({ ok: false, text: "Gagal unggah logo." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-1.5">
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={value}
          alt="Logo"
          className="h-16 w-16 rounded-xl border border-zinc-200 bg-white object-contain p-1"
        />
      )}
      <input
        type="file"
        accept=".png,.jpg,.jpeg,.webp,.svg"
        onChange={onFile}
        disabled={busy}
        className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-mint file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand"
      />
      {busy && <p className="text-xs text-zinc-500">Mengunggah...</p>}
      {msg && (
        <p className={`text-xs ${msg.ok ? "text-green-600" : "text-red-600"}`}>
          {msg.text}
        </p>
      )}
    </div>
  );
}

export default function ContentEditor({
  kind,
  def,
  items,
}: {
  kind: string;
  def: KindDef;
  items: ContentRow[];
}) {
  const router = useRouter();
  const initial = def.singleton ? items[0] ?? null : null;

  const [editingId, setEditingId] = useState<number | "new" | null>(
    initial ? initial.id : null,
  );
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [meta, setMeta] = useState<Record<string, string>>(
    initial ? normalizeMeta(JSON.parse(initial.meta || "{}")) : {},
  );
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function startEdit(row: ContentRow) {
    setEditingId(row.id);
    setTitle(row.title);
    setBody(row.body);
    setMeta(normalizeMeta(JSON.parse(row.meta || "{}")));
    setMsg(null);
  }

  function startNew() {
    setEditingId("new");
    setTitle("");
    setBody("");
    setMeta({});
    setMsg(null);
  }

  async function save() {
    setBusy(true);
    setMsg(null);
    const finalMeta: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(meta)) finalMeta[k] = v;
    for (const f of def.metaFields) {
      if (f.type === "list") {
        finalMeta[f.key] = (meta[f.key] ?? "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }

    const res = await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingId === "new" ? undefined : editingId,
        kind,
        slug: def.singleton ? kind : null,
        title,
        body,
        meta: finalMeta,
      }),
    });
    const data = await res.json().catch(() => null);
    setBusy(false);
    if (!res.ok || !data?.ok) {
      setMsg({ ok: false, text: data?.error || "Gagal menyimpan." });
      return;
    }
    setMsg({ ok: true, text: "Tersimpan." });
    if (def.singleton) {
      router.refresh();
    } else {
      setEditingId(null);
      router.refresh();
    }
  }

  async function del(id: number) {
    if (!window.confirm("Hapus item ini?")) return;
    await fetch(`/api/content?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  const editing = editingId !== null;

  return (
    <div className="space-y-6">
      {!def.singleton && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-brand-deeper">
              Daftar ({items.length})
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
                    <th className="px-4 py-3">{def.titleLabel ?? "Judul"}</th>
                    {def.hasBody && (
                      <th className="px-4 py-3">{def.bodyLabel ?? "Isi"}</th>
                    )}
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it) => (
                    <tr key={it.id} className="border-b border-zinc-50 last:border-0">
                      <td className="px-4 py-3 font-semibold text-brand-deeper">
                        {it.title}
                      </td>
                      {def.hasBody && (
                        <td className="max-w-xs truncate px-4 py-3 text-zinc-500">
                          {it.body}
                        </td>
                      )}
                      <td className="space-x-3 px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => startEdit(it)}
                          className="font-semibold text-brand hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => del(it.id)}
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
        </div>
      )}

      {editing && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
          className="max-w-xl space-y-4 rounded-2xl border border-brand-mint bg-white p-5 shadow-sm"
        >
          <h3 className="text-sm font-bold text-brand-deeper">
            {editingId === "new" ? "Tambah Baru" : "Edit"}
          </h3>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-500">
              {def.titleLabel ?? "Judul"}
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>

          {def.hasBody && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                {def.bodyLabel ?? "Isi"}
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
              />
            </div>
          )}

          {def.metaFields.map((f) => (
            <div key={f.key}>
              <label className="mb-1 block text-xs font-semibold text-zinc-500">
                {f.label}
              </label>
              {f.type === "textarea" || f.type === "list" ? (
                <textarea
                  value={meta[f.key] ?? ""}
                  onChange={(e) =>
                    setMeta({ ...meta, [f.key]: e.target.value })
                  }
                  rows={f.type === "list" ? 4 : 2}
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
              ) : f.type === "file" ? (
                <FileField
                  value={meta[f.key] ?? ""}
                  onUploaded={(p) => setMeta({ ...meta, [f.key]: p })}
                />
              ) : f.type === "image" ? (
                <ImageField
                  value={meta[f.key] ?? ""}
                  onUploaded={(p) => setMeta({ ...meta, [f.key]: p })}
                />
              ) : f.type === "range" ? (
                <div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={meta[f.key] ?? "30"}
                    onChange={(e) =>
                      setMeta({ ...meta, [f.key]: e.target.value })
                    }
                    className="w-full accent-[#0e7a52]"
                  />
                  <div className="mt-1 flex justify-between text-xs text-zinc-400">
                    <span>0% transparan</span>
                    <span className="font-semibold text-brand">
                      {meta[f.key] ?? "30"}%
                    </span>
                    <span>100% pekat</span>
                  </div>
                </div>
              ) : (
                <input
                  type={f.type === "number" ? "number" : "text"}
                  min={f.type === "number" ? 0 : undefined}
                  max={f.type === "number" ? 100 : undefined}
                  value={meta[f.key] ?? ""}
                  onChange={(e) =>
                    setMeta({ ...meta, [f.key]: e.target.value })
                  }
                  className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
              )}
            </div>
          ))}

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
            {!def.singleton && (
              <button
                type="button"
                onClick={() => setEditingId(null)}
                className="rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-600 hover:bg-zinc-50"
              >
                Batal
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
