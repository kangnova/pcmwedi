"use client";

import { useState } from "react";

export type LazismuDonasiItem = {
  id: number;
  nama: string;
  metode: string;
  bank: string;
  no_rekening: string;
  atas_nama: string;
  no_wa: string;
  qris: string;
  catatan: string;
};

function waLink(noWa: string, nama: string): string {
  const digits = noWa.replace(/\D/g, "");
  const intl = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  const text = `Assalamu'alaikum, saya ingin menyalurkan ZIS (zakat/infaq/sedekah) melalui Lazismu Wedi — ${nama}`;
  return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
}

export default function LazismuDonasi({ items }: { items: LazismuDonasiItem[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {items.map((item) => (
        <LazismuDonasiCard key={item.id} item={item} />
      ))}
    </div>
  );
}

function LazismuDonasiCard({ item }: { item: LazismuDonasiItem }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const val = item.no_rekening;
    if (!val) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(val);
      ok = true;
    } catch {
      const v = window.prompt("Salin nomor rekening:", val);
      ok = v !== null;
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  const waHref = item.no_wa ? waLink(item.no_wa, item.nama) : "";

  if (item.metode === "qris") {
    return (
      <div className="flex h-full flex-col rounded-2xl border border-lazismu-soft bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-lazismu-deeper">{item.nama}</h3>
        <div className="mt-4 flex flex-1 items-center justify-center rounded-xl bg-white p-2">
          {item.qris ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.qris}
              alt={`QRIS ${item.nama}`}
              className="h-auto w-full max-w-[240px] object-contain"
            />
          ) : (
            <span className="text-sm text-zinc-400">QRIS belum diunggah</span>
          )}
        </div>
        <p className="mt-3 text-center text-xs text-zinc-400">
          Scan QRIS lewat aplikasi mobile banking / e-wallet
        </p>
        {item.catatan && (
          <p className="mt-2 text-center text-xs text-zinc-500">{item.catatan}</p>
        )}
        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1ebe5b]"
          >
            Konfirmasi via WhatsApp
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-lazismu-soft bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-lazismu-deeper">{item.nama}</h3>
      <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-lazismu-mist px-4 py-3">
        <div className="min-w-0">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            {item.bank || "Rekening"}
          </span>
          <span className="block truncate font-mono text-lg font-bold tracking-tight text-lazismu-deeper">
            {item.no_rekening}
          </span>
        </div>
        {item.no_rekening && (
          <button
            type="button"
            onClick={copy}
            className="shrink-0 rounded-full bg-lazismu px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-lazismu-dark"
          >
            {copied ? "✓ Tersalin" : "Salin"}
          </button>
        )}
      </div>

      {item.atas_nama && (
        <p className="mt-2 text-sm text-zinc-500">
          a.n. <span className="font-semibold text-zinc-700">{item.atas_nama}</span>
        </p>
      )}
      {item.catatan && <p className="mt-1 text-xs text-zinc-500">{item.catatan}</p>}

      <div className="mt-auto pt-4">
        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1ebe5b]"
          >
            Konfirmasi via WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}
