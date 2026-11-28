// Konstanta & helper LAUTMU (dipakai server & client — bukan "use client").
export const CALL_CENTER = "0855-2481-8545";
export const OPERATOR_WA = "6285524818545";
export const EMERGENCY_PHONE = "083100677491"; // Driver — hubungi untuk darurat
export const EMERGENCY_WA = "6283100677491";

// Pesan otomatis saat menghubungi kontak LAUTMU Wedi via WhatsApp.
export const WA_PESAN_UMUM =
  "Assalamu'alaikum, saya menghubungi LAUTMU Wedi (Layanan Umat Muhammadiyah). Mohon info layanan antar jemput pasien/jenazah. Terima kasih.";

// Nomor WA dalam format wa.me (62xxx, tanpa 0 di depan / tanda hubung).
export function waNumber(no: string): string {
  return `62${no.replace(/^0/, "").replace(/[^0-9]/g, "")}`;
}

export function waLink(no: string, text?: string): string {
  const base = `https://wa.me/${waNumber(no)}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
