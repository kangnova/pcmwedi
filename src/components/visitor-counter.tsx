"use client";

import { useEffect, useState } from "react";

// Penghitung pengunjung publik. SELALU mencatat kunjungan sekali per sesi
// per halaman (sessionStorage) — terlepas dari toggle — lalu menampilkan
// angka hanya jika `show` bernilai true (toggle admin "tampilkan di publik").
export default function VisitorCounter({
  initialTotal,
  show,
}: {
  initialTotal: number;
  show: boolean;
}) {
  const [total, setTotal] = useState(initialTotal);

  useEffect(() => {
    let cancelled = false;
    try {
      const path = window.location.pathname;
      const key = `pcmwedi-visit:${path}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        fetch("/api/visits", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path }),
        })
          .then((r) => r.json())
          .then((d) => {
            if (!cancelled && typeof d?.total === "number") setTotal(d.total);
          })
          .catch(() => {});
      }
    } catch {
      /* abaikan */
    }
    return () => {
      cancelled = true;
    };
  }, []);

  if (!show) return null;

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-accent/80">
      👁 {total.toLocaleString("id-ID")} pengunjung
    </span>
  );
}
