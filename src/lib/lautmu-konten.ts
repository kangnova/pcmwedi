// Skema konten halaman /lautmu (plain module — diimpor server & client).
// Default di sini = nilai hardcode lama di page.tsx. DB hanya menyimpan
// OVERRIDE; kalau sebuah section belum pernah diedit, default dipakai.
import { EMERGENCY_PHONE, CALL_CENTER } from "@/lib/lautmu";

export type LayananItem = {
  icon: string;
  t: string;
  d: string;
  nomor: string;
};

export type ArmadaCard = {
  nama: string;
  ket: string;
};

export type FotoItem = {
  src: string;
  alt: string;
};

export type KontakItem = {
  nama: string;
  no: string;
};

export type LautmuKonten = {
  hero: {
    logo: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    desc: string;
    btn1: string;
    btn2: string;
    footnote: string;
  };
  layanan: {
    eyebrow: string;
    title: string;
    items: LayananItem[];
  };
  tentang: {
    eyebrow: string;
    title: string;
    paragraf: string;
    items: ArmadaCard[];
  };
  armada: {
    eyebrow: string;
    title: string;
    items: FotoItem[];
  };
  brosur: {
    eyebrow: string;
    title: string;
    desc: string;
    gambar: string;
  };
  galeri: {
    eyebrow: string;
    desc: string;
  };
  permohonan: {
    eyebrow: string;
    title: string;
    desc: string;
    operator_wa: string;
  };
  syarat: {
    eyebrow: string;
    title: string;
    warning: string;
    items: string[];
  };
  kontak: {
    eyebrow: string;
    title: string;
    emergency_label: string;
    emergency_no: string;
    callcenter_label: string;
    callcenter_no: string;
    items: KontakItem[];
  };
  dukung: {
    eyebrow: string;
    title: string;
    desc: string;
    qris: string;
    caption: string;
    caption2: string;
  };
};

export type LautmuSectionKey = keyof LautmuKonten;

export const LAUTMU_SECTIONS: { key: LautmuSectionKey; label: string }[] = [
  { key: "hero", label: "Hero" },
  { key: "layanan", label: "Layanan Kami" },
  { key: "tentang", label: "Tentang LAUTMU" },
  { key: "armada", label: "Armada Kami" },
  { key: "brosur", label: "Brosur Resmi" },
  { key: "galeri", label: "Galeri Dokumentasi" },
  { key: "permohonan", label: "Permohonan Layanan" },
  { key: "syarat", label: "Syarat & Ketentuan" },
  { key: "kontak", label: "Hubungi Kami" },
  { key: "dukung", label: "Dukung Layanan Ini" },
];

export const DEFAULT_KONTEN: LautmuKonten = {
  hero: {
    logo: "/lautmu/logo.png",
    eyebrow: "Layanan Umat Muhammadiyah",
    title: "LAUTMU",
    subtitle: "1912 — PCM Wedi",
    desc: "Layanan antar jemput pasien & jenazah — melayani siapa pun, warga Kecamatan Wedi dan sekitarnya.",
    btn1: "Ajukan Permohonan",
    btn2: "☎ Emergency",
    footnote:
      "Di bawah naungan PCM Wedi — Pimpinan Cabang Muhammadiyah Kecamatan Wedi, Klaten",
  },
  layanan: {
    eyebrow: "Layanan Kami",
    title: "Melayani",
    items: [
      {
        icon: "🚑",
        t: "Emergency / Respon 33",
        d: "Tanggap darurat untuk kondisi yang membutuhkan respon cepat.",
        nomor: EMERGENCY_PHONE,
      },
      {
        icon: "🚙",
        t: "Antar Jemput Pasien",
        d: "Antar jemput pasien ke rumah sakit, pengobatan, atau antar lokasi.",
        nomor: "",
      },
      {
        icon: "🤲",
        t: "Pasien Dhuafa",
        d: "Layanan bagi pasien dhuafa, tanpa dipungut biaya.",
        nomor: "",
      },
      {
        icon: "🕊️",
        t: "Layanan Jenazah / Kedukaan",
        d: "Pengantaran jenazah dan pendampingan warga yang berduka.",
        nomor: "",
      },
    ],
  },
  tentang: {
    eyebrow: "Tentang LAUTMU",
    title: "Layanan Umat",
    paragraf:
      "LAUTMU (Layanan Umat Muhammadiyah) Wedi adalah layanan pengantaran pasien yang berawal dari kepedulian warga Muhammadiyah saat masa pandemi Covid-19. Kini LAUTMU mengelola tiga armada untuk melayani warga Muhammadiyah khususnya dan warga Kecamatan Wedi serta sekitarnya pada umumnya.",
    items: [
      {
        nama: "Ambulan Transport",
        ket: "Dilengkapi stretcher (tandu) untuk pasien berbaring.",
      },
      {
        nama: "Armada Layanan Umat",
        ket: "Untuk keperluan layanan umat dan kegiatan warga.",
      },
      {
        nama: "Armada Pickup",
        ket: "Untuk angkut barang, logistik, dan penunjang.",
      },
    ],
  },
  armada: {
    eyebrow: "Armada Kami",
    title: "Dokumentasi Armada",
    items: [
      { src: "/lautmu/ambulance.jpg", alt: "Armada ambulans LAUTMU Wedi" },
      { src: "/lautmu/ambulance1.jpg", alt: "Armada ambulans LAUTMU Wedi" },
      { src: "/lautmu/ambulance2.jpg", alt: "Armada ambulans LAUTMU Wedi" },
    ],
  },
  brosur: {
    eyebrow: "Brosur Resmi",
    title: "Info Layanan dalam Satu Gambar",
    desc: "Brosur resmi LAUTMU Wedi berisi layanan dan nomor darurat. Klik gambar untuk melihat ukuran penuh, atau unduh untuk dibagikan ke grup warga.",
    gambar: "/lautmu/brosur.jpg",
  },
  galeri: {
    eyebrow: "Galeri Dokumentasi Lautmu",
    desc: "Foto-foto kegiatan LAUTMU Wedi di lapangan.",
  },
  permohonan: {
    eyebrow: "Permohonan Layanan",
    title: "Ajukan Permohonan",
    desc: "Isi formulir di bawah ini. Data dikirim ke WhatsApp operator LAUTMU untuk konfirmasi ketersediaan armada.",
    operator_wa: "0855-2481-8545",
  },
  syarat: {
    eyebrow: "Perlu Dipahami",
    title: "Syarat & Ketentuan",
    warning:
      "⚠️ Layanan LAUTMU Wedi hanya bersifat ambulans transport (bukan ambulans medis).",
    items: [
      "Layanan ambulan dan mobil jenazah tergantung pada ketersediaan unit mobil pada saat pemohon mengajukan permohonan.",
      "Layanan ambulan disediakan untuk segala sesuatu yang berhubungan dengan orang sakit, antara lain: antar jemput pasien ke rumah sakit, antar pasien dari satu lokasi ke lokasi lainnya, menjemput korban kecelakaan, dan lain sebagainya.",
      "Pengelola dan operator LAUTMU Wedi terlepas dan tidak bertanggung jawab atas segala bentuk kejadian yang di luar kendali kami.",
      "Dalam kondisi tertentu, kami mungkin tidak bisa diandalkan untuk kondisi pasien yang membutuhkan penanganan darurat yang cepat seperti serangan jantung dan sejenisnya. Untuk kondisi tersebut, diharapkan pemohon mencari bantuan terdekat terlebih dahulu.",
    ],
  },
  kontak: {
    eyebrow: "Hubungi Kami",
    title: "Kontak LAUTMU Wedi",
    emergency_label: "🚨 Emergency (Driver)",
    emergency_no: EMERGENCY_PHONE,
    callcenter_label: "Call Center",
    callcenter_no: CALL_CENTER,
    items: [
      { nama: "Ust. Warsito", no: "0851-6108-5148" },
      { nama: "Beny Rosario", no: "0815-7811-8088" },
      { nama: "Tomy", no: "0855-2481-8545" },
    ],
  },
  dukung: {
    eyebrow: "Dukung Layanan Ini",
    title: "Infak & Donasi",
    desc: "Infak dan donasi dapat disalurkan melalui QRIS di bawah ini. Dana digunakan untuk operasional armada (BBM, perawatan, dan kebutuhan layanan umat).",
    qris: "/lautmu/qris.jpeg",
    caption: "Scan QRIS untuk berinfak",
    caption2: "Jazakumullahu khairan katsira 🙏",
  },
};

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// Deep-merge: object → merge per-key; array/string/number → override (array
// TIDAK digabung, melainkan diganti utuh). Kunci yang tidak ada di override
// tetap memakai default.
function deepMerge(base: unknown, override: unknown): unknown {
  if (Array.isArray(override)) return override;
  if (isPlainObject(base) && isPlainObject(override)) {
    const out: Record<string, unknown> = { ...base };
    for (const k of Object.keys(override)) {
      out[k] = deepMerge(base[k], override[k]);
    }
    return out;
  }
  return override === undefined ? base : override;
}

export function mergeKonten(stored: Record<string, unknown>): LautmuKonten {
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(DEFAULT_KONTEN) as LautmuSectionKey[]) {
    out[key] = deepMerge(DEFAULT_KONTEN[key], stored[key]);
  }
  return out as unknown as LautmuKonten;
}
