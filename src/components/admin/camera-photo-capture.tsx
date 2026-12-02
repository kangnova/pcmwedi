"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Tombol "Ambil dari Kamera": membuka overlay live kamera, menjepret satu foto,
// lalu mengembalikan hasilnya sebagai File (untuk ditambahkan ke daftar upload).
export default function CameraPhotoButton({
  onCapture,
  disabled,
}: {
  onCapture: (file: File) => void;
  disabled?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [open, setOpen] = useState(false);
  const [facing, setFacing] = useState<"environment" | "user">("environment");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setReady(false);
  }, []);

  const start = useCallback(
    async (mode: "environment" | "user") => {
      stop();
      setError("");
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: mode },
          audio: false,
        });
        streamRef.current = stream;
        setFacing(mode);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setReady(true);
      } catch {
        setError(
          "Tidak bisa mengakses kamera. Pastikan buka lewat HTTPS dan izinkan akses kamera di browser.",
        );
      }
    },
    [stop],
  );

  // Buka/tutup overlay otomatis start/stop kamera.
  useEffect(() => {
    if (open) void start("environment");
    else stop();
  }, [open, start, stop]);

  // Pastikan stream dimatikan saat komponen unmount.
  useEffect(() => () => stop(), [stop]);

  function close() {
    stop();
    setOpen(false);
  }

  async function capture() {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    // Batasi hasil kamera ke sisi terpanjang 1920px + JPEG q0.85:
    // file unggahan jauh lebih kecil (cepat di jaringan seluler) tapi tetap tajam.
    const MAX_EDGE = 1920;
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const scale = Math.min(1, MAX_EDGE / Math.max(vw, vh));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(vw * scale);
    canvas.height = Math.round(vh * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((res) =>
      canvas.toBlob(res, "image/jpeg", 0.85),
    );
    if (blob) {
      onCapture(
        new File([blob], `kamera-${Date.now()}.jpg`, { type: "image/jpeg" }),
      );
    }
    close();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={disabled}
        className="rounded-lg border border-brand-mint bg-white px-4 py-2 text-sm font-semibold text-brand transition-colors hover:bg-brand-mist disabled:opacity-50"
      >
        📷 Ambil dari Kamera
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
          onClick={close}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <video
                ref={videoRef}
                playsInline
                muted
                className="aspect-[3/4] w-full object-cover"
              />
              {!ready && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center text-white/70">
                  <span className="text-3xl">📷</span>
                  <p className="text-sm">Mengaktifkan kamera...</p>
                  {error && <p className="text-xs text-red-300">{error}</p>}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 p-3">
              <button
                type="button"
                onClick={() =>
                  start(facing === "environment" ? "user" : "environment")
                }
                disabled={!ready}
                title="Putar kamera"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-lg text-white hover:bg-white/20 disabled:opacity-40"
              >
                🔄
              </button>

              <button
                type="button"
                onClick={capture}
                disabled={!ready}
                className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white/80 bg-white text-2xl shadow-lg transition-transform active:scale-95 disabled:opacity-40"
                title="Jepret foto"
              >
                📸
              </button>

              <button
                type="button"
                onClick={close}
                title="Tutup"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-lg text-white hover:bg-white/20"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
