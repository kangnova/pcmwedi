"use client";

import { useEffect, useRef } from "react";

// Pusat peta default: area Klaten (sekitar PCM Wedi).
const DEFAULT_CENTER: [number, number] = [-7.739966, 110.60675];

let leafletPromise: Promise<boolean> | null = null;

// Muat Leaflet (JS + CSS) dari CDN sekali saja, tanpa dependensi npm.
function ensureLeaflet(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if ((window as unknown as { L?: unknown }).L) return Promise.resolve(true);
  if (!leafletPromise) {
    leafletPromise = new Promise((resolve) => {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(css);

      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = () => resolve(true);
      script.onerror = () => {
        leafletPromise = null;
        resolve(false);
      };
      document.head.appendChild(script);
    });
  }
  return leafletPromise;
}

// Peta interaktif (OpenStreetMap via Leaflet) untuk memilih titik koordinat.
// Geser pin / klik peta → otomatis memanggil onChange(lat, lng).
export default function MapPicker({
  lat,
  lng,
  onChange,
}: {
  lat: string;
  lng: string;
  onChange: (lat: string, lng: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const markerRef = useRef<unknown>(null);

  useEffect(() => {
    let cancelled = false;
    if (!containerRef.current) return;

    ensureLeaflet().then((ok) => {
      if (cancelled || !ok || mapRef.current || !containerRef.current) return;
      const L = (window as unknown as { L?: LeafletNamespace }).L;
      if (!L) return;

      const startLat = Number.parseFloat(lat) || DEFAULT_CENTER[0];
      const startLng = Number.parseFloat(lng) || DEFAULT_CENTER[1];

      const map = L.map(containerRef.current!, {
        attributionControl: false,
      }).setView([startLat, startLng], 15);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap",
      }).addTo(map);

      const marker = L.marker([startLat, startLng], { draggable: true }).addTo(
        map,
      );

      const emit = () => {
        const p = marker.getLatLng();
        onChange(p.lat.toFixed(6), p.lng.toFixed(6));
      };
      marker.on("dragend", emit);
      map.on("click", (e: LeafletMouseEvent) => {
        marker.setLatLng(e.latlng);
        emit();
      });

      mapRef.current = map;
      markerRef.current = marker;
    });

    return () => {
      cancelled = true;
      const map = mapRef.current as LeafletMap | null;
      if (map) {
        map.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sinkronkan pin bila lat/lng berubah dari luar (input manual / geolocation).
  useEffect(() => {
    const L = (window as unknown as { L?: LeafletNamespace }).L;
    const map = mapRef.current as LeafletMap | null;
    const marker = markerRef.current as LeafletMarker | null;
    if (!L || !map || !marker) return;
    const la = Number.parseFloat(lat);
    const ln = Number.parseFloat(lng);
    if (Number.isFinite(la) && Number.isFinite(ln)) {
      const p = L.latLng(la, ln);
      marker.setLatLng(p);
      map.setView(p, map.getZoom());
    }
  }, [lat, lng]);

  return (
    <div>
      <div
        ref={containerRef}
        className="z-0 h-64 w-full overflow-hidden rounded-xl border border-zinc-200"
        aria-label="Peta pilih titik koordinat"
      />
      <p className="mt-1.5 text-xs text-zinc-400">
        Geser pin / klik peta untuk mengisi titik koordinat tujuan secara
        otomatis.
      </p>
    </div>
  );
}

// Tipe minimal Leaflet (dipanggil lewat window.L, tanpa @types/leaflet).
interface LeafletNamespace {
  map(el: HTMLElement, opts?: { attributionControl?: boolean }): LeafletMap;
  tileLayer(url: string, opts?: Record<string, unknown>): LeafletTileLayer;
  marker(
    latlng: [number, number],
    opts?: { draggable?: boolean },
  ): LeafletMarker;
  latLng(lat: number, lng: number): LeafletLatLng;
}
interface LeafletMap {
  setView(center: LeafletLatLng | [number, number], zoom: number): this;
  getZoom(): number;
  on(event: string, cb: (e: LeafletMouseEvent) => void): this;
  remove(): void;
}
interface LeafletTileLayer {
  addTo(map: LeafletMap): unknown;
}
interface LeafletMarker {
  getLatLng(): LeafletLatLng;
  setLatLng(p: LeafletLatLng): this;
  on(event: string, cb: () => void): this;
  addTo(map: LeafletMap): this;
}
interface LeafletLatLng {
  lat: number;
  lng: number;
}
interface LeafletMouseEvent {
  latlng: LeafletLatLng;
}
