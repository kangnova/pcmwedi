"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Capture = {
  id: number;
  type: string;
  url: string;
  event: string | null;
  status: string;
};

export default function CameraCapture({ majelisSlug }: { majelisSlug: string }) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [eventName, setEventName] = useState("");
  const [facing, setFacing] = useState<"environment" | "user">("environment");
  const [streamOn, setStreamOn] = useState(false);
  const [recording, setRecording] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [cameraError, setCameraError] = useState("");
  const [captures, setCaptures] = useState<Capture[]>([]);

  const stopStream = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setStreamOn(false);
    setRecording(false);
  }, []);

  useEffect(() => () => stopStream(), [stopStream]);

  const loadCaptures = useCallback(async () => {
    const res = await fetch(`/api/media?majelis=${majelisSlug}`);
    const data = await res.json().catch(() => null);
    if (data?.ok) {
      setCaptures(
        data.data.map((m: { id: number; type: string; filename: string; event: string | null; status: string }) => ({
          id: m.id,
          type: m.type,
          url: "/api" + m.filename,
          event: m.event,
          status: m.status,
        })),
      );
    }
  }, [majelisSlug]);

  useEffect(() => {
    loadCaptures();
  }, [loadCaptures]);

  async function startCamera(nextFacing?: "environment" | "user") {
    setCameraError("");
    stopStream();
    const mode = nextFacing ?? facing;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode },
        audio: true,
      });
      streamRef.current = stream;
      setFacing(mode);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setStreamOn(true);
    } catch {
      setCameraError(
        "Tidak bisa mengakses kamera. Pastikan kamu membuka lewat HTTPS dan mengizinkan akses kamera/mikrofon.",
      );
    }
  }

  async function upload(blob: Blob, filename: string) {
    if (!eventName.trim()) {
      setMsg({ ok: false, text: "Isi nama event/kegiatan terlebih dahulu." });
      return;
    }
    setBusy(true);
    setMsg(null);
    const fd = new FormData();
    fd.append("file", blob, filename);
    fd.append("event", eventName.trim());
    try {
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      setBusy(false);
      if (!res.ok || !data?.ok) {
        setMsg({ ok: false, text: data?.error || "Gagal menyimpan." });
        return;
      }
      setMsg({ ok: true, text: "Tersimpan otomatis ✓" });
      await loadCaptures();
      router.refresh();
    } catch {
      setBusy(false);
      setMsg({
        ok: false,
        text: "Gagal menyimpan. Video mungkin terlalu besar atau koneksi terputus — coba lagi.",
      });
    }
  }

  async function takePhoto() {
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
    if (blob) await upload(blob, `foto-${Date.now()}.jpg`);
  }

  function startRecording() {
    const stream = streamRef.current;
    if (!stream || !eventName.trim()) {
      if (!eventName.trim()) setMsg({ ok: false, text: "Isi nama event/kegiatan terlebih dahulu." });
      return;
    }
    const mime =
      ["video/webm;codecs=vp9", "video/webm", "video/mp4"].find((m) =>
        MediaRecorder.isTypeSupported(m),
      ) ?? "";
    const recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    chunksRef.current = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorder.onstop = async () => {
      const type = recorder.mimeType || "video/webm";
      const ext = type.includes("mp4") ? "mp4" : "webm";
      const blob = new Blob(chunksRef.current, { type });
      await upload(blob, `video-${Date.now()}.${ext}`);
    };
    recorderRef.current = recorder;
    recorder.start();
    setRecording(true);
  }

  function stopRecording() {
    recorderRef.current?.stop();
    setRecording(false);
  }

  async function del(id: number) {
    if (!window.confirm("Hapus foto/video ini?")) return;
    await fetch(`/api/media?id=${id}`, { method: "DELETE" });
    await loadCaptures();
    router.refresh();
  }

  const eventNames = Array.from(
    new Set(captures.map((c) => c.event).filter((c): c is string => !!c)),
  );
  const shown = captures.filter(
    (c) => !eventName.trim() || c.event === eventName.trim(),
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Kiri: kamera */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-brand-mint bg-white p-5 shadow-sm">
          <label className="mb-1 block text-xs font-semibold text-zinc-500">
            Nama Event / Kegiatan
          </label>
          <input
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
            list="event-list"
            placeholder="mis. Pengajian Ahad, 18 Nov 2026"
            className="w-full rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
          <datalist id="event-list">
            {eventNames.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
          {eventNames.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {eventNames.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setEventName(n)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    eventName === n
                      ? "bg-brand text-white"
                      : "bg-brand-mist text-brand hover:bg-brand-mint"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-zinc-900 shadow-sm">
          <video
            ref={videoRef}
            playsInline
            muted
            className="aspect-[3/4] w-full object-cover sm:aspect-[4/3]"
          />
          {!streamOn && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white/70">
              <span className="text-3xl">📷</span>
              <p className="text-sm">Kamera belum aktif.</p>
              {cameraError && (
                <p className="text-xs text-red-300">{cameraError}</p>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {!streamOn ? (
            <button
              type="button"
              onClick={() => startCamera()}
              className="flex-1 rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
            >
              Buka Kamera
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={takePhoto}
                disabled={busy}
                className="flex-1 rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
              >
                {busy ? "Menyimpan..." : "📸 Ambil Foto"}
              </button>
              {recording ? (
                <button
                  type="button"
                  onClick={stopRecording}
                  className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white hover:bg-red-700"
                >
                  ⏹ Selesai Rekam
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startRecording}
                  disabled={busy}
                  className="flex-1 rounded-xl bg-accent px-4 py-3 text-sm font-bold text-white hover:bg-accent-600 disabled:opacity-60"
                >
                  🎥 Rekam Video
                </button>
              )}
              <button
                type="button"
                onClick={() => startCamera(facing === "environment" ? "user" : "environment")}
                className="rounded-xl border border-zinc-200 bg-white px-3 py-3 text-sm font-semibold text-zinc-600"
                title="Putar kamera"
              >
                🔄
              </button>
              <button
                type="button"
                onClick={stopStream}
                className="rounded-xl border border-zinc-200 bg-white px-3 py-3 text-sm font-semibold text-zinc-600"
                title="Matikan kamera"
              >
                ✕
              </button>
            </>
          )}
        </div>

        {recording && (
          <p className="animate-pulse text-center text-sm font-semibold text-red-600">
            ● Sedang merekam...
          </p>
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
      </div>

      {/* Kanan: hasil event ini */}
      <div>
        <h3 className="mb-3 text-lg font-bold text-brand-deeper">
          Dokumentasi {eventName ? `— "${eventName}"` : ""} ({shown.length})
        </h3>
        {shown.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-center text-sm text-zinc-400">
            {captures.length === 0
              ? "Belum ada dokumentasi. Aktifkan kamera dan mulai ambil foto/video."
              : "Tidak ada dokumentasi untuk event ini."}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {shown.map((c) => (
              <div
                key={c.id}
                className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white"
              >
                {c.type === "video" ? (
                  <video
                    src={c.url}
                    controls
                    preload="metadata"
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.url}
                    alt={c.event ?? ""}
                    className="aspect-[4/3] w-full object-cover"
                  />
                )}
                <span
                  className={`absolute left-1.5 top-1.5 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                    c.status === "approved"
                      ? "bg-green-600/90 text-white"
                      : c.status === "rejected"
                        ? "bg-red-600/90 text-white"
                        : "bg-amber-500/90 text-white"
                  }`}
                >
                  {c.status === "approved"
                    ? "Lolos"
                    : c.status === "rejected"
                      ? "Ditolak"
                      : "Menunggu"}
                </span>
                <button
                  type="button"
                  onClick={() => del(c.id)}
                  className="absolute right-1.5 top-1.5 rounded-lg bg-black/60 px-2 py-1 text-xs font-bold text-white hover:bg-red-600"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
