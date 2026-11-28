// src/lib/content-config.ts
// Konfigurasi field untuk editor konten generik di halaman admin.

export type FieldDef = {
  key: string; // "title" | "body" | key dalam meta
  label: string;
  type: "text" | "textarea" | "list" | "file" | "image" | "number" | "range";
};

export type KindDef = {
  label: string;
  singleton: boolean;
  titleLabel?: string;
  bodyLabel?: string;
  hasBody: boolean;
  metaFields: FieldDef[];
  hidden?: boolean;
};

// Jenis konten sederhana (hero, kontak, pilar, struktur, agenda, profil)
export const CONTENT_KINDS: Record<string, KindDef> = {
  hero: {
    label: "Hero Section",
    singleton: true,
    titleLabel: "Judul utama (baris pertama)",
    bodyLabel: "Subjudul / deskripsi",
    hasBody: true,
    metaFields: [
      { key: "eyebrow", label: "Teks kecil di atas judul", type: "text" },
      { key: "accent", label: "Kata kedua judul (warna emas) — mis. 'Nahi Munkar'", type: "text" },
      { key: "btn1Label", label: "Tombol 1 — label", type: "text" },
      { key: "btn1Href", label: "Tombol 1 — tautan", type: "text" },
      { key: "btn2Label", label: "Tombol 2 — label", type: "text" },
      { key: "btn2Href", label: "Tombol 2 — tautan", type: "text" },
      { key: "chips", label: "Poin (pisahkan dengan koma)", type: "text" },
      { key: "slideOpacity", label: "Transparansi gambar slide hero (0–100%)", type: "range" },
    ],
  },
  kontak: {
    label: "Kontak",
    singleton: true,
    titleLabel: "Judul",
    bodyLabel: "Deskripsi",
    hasBody: true,
    metaFields: [
      { key: "alamat", label: "Alamat", type: "textarea" },
      { key: "email", label: "Email", type: "text" },
      { key: "fotoGedung", label: "Foto Gedung / Kantor Dakwah", type: "image" },
    ],
  },
  pilar: {
    label: "Pilar Dakwah (Amal Usaha)",
    singleton: false,
    titleLabel: "Nama pilar",
    bodyLabel: "Deskripsi",
    hasBody: true,
    metaFields: [],
  },
  struktur: {
    label: "Struktur Pengurus",
    singleton: false,
    titleLabel: "Jabatan",
    bodyLabel: "Nama",
    hasBody: true,
    metaFields: [],
  },
  agenda: {
    label: "Agenda Kegiatan",
    singleton: false,
    titleLabel: "Nama kegiatan",
    hasBody: false,
    metaFields: [
      { key: "hari", label: "Hari / label", type: "text" },
      { key: "waktu", label: "Waktu", type: "text" },
    ],
  },
  sejarah: {
    label: "Sejarah Berdiri",
    singleton: false,
    titleLabel: "Judul tonggak",
    bodyLabel: "Isi",
    hasBody: true,
    metaFields: [{ key: "tahun", label: "Tahun", type: "text" }],
  },
  visimisi: {
    label: "Visi & Misi",
    singleton: false,
    titleLabel: "Judul (Visi/Misi)",
    bodyLabel: "Isi",
    hasBody: true,
    metaFields: [],
  },
  identitas: {
    label: "Identitas Organisasi",
    singleton: false,
    titleLabel: "Label",
    bodyLabel: "Nilai",
    hasBody: true,
    metaFields: [],
  },
  dokumen: {
    label: "Dokumen & Unduhan",
    singleton: false,
    titleLabel: "Nama dokumen",
    hasBody: false,
    metaFields: [
      { key: "kategori", label: "Kategori", type: "text" },
      { key: "file", label: "File dokumen (PDF/DOC/XLS)", type: "file" },
    ],
  },
  ayat: {
    label: "Ayat Al-Qur'an (Carousel)",
    singleton: false,
    titleLabel: "Referensi (mis. Q.S. Āli 'Imrān · 110)",
    bodyLabel: "Terjemahan (arti)",
    hasBody: true,
    metaFields: [
      { key: "arab", label: "Teks Arab", type: "textarea" },
    ],
  },
  majelis: {
    label: "Majelis & Lembaga",
    singleton: false,
    titleLabel: "Nama lengkap",
    bodyLabel: "Deskripsi",
    hasBody: true,
    metaFields: [
      { key: "singkatan", label: "Singkatan", type: "text" },
      { key: "tugas", label: "Tugas Pokok (satu per baris)", type: "list" },
      { key: "program", label: "Program (satu per baris)", type: "list" },
    ],
  },
  prm: {
    label: "PRM (Pimpinan Ranting)",
    singleton: false,
    titleLabel: "Nama Ranting (mis. PRM Wedi)",
    bodyLabel: "Deskripsi",
    hasBody: true,
    metaFields: [
      { key: "alamat", label: "Alamat", type: "text" },
      { key: "ketua", label: "Ketua", type: "text" },
    ],
  },
  ortom: {
    label: "Ortom (Organisasi Otonom)",
    singleton: false,
    titleLabel: "Nama Ortom (mis. Pemuda Muhammadiyah)",
    bodyLabel: "Deskripsi",
    hasBody: true,
    metaFields: [
      { key: "singkatan", label: "Singkatan", type: "text" },
      { key: "logo", label: "Logo", type: "image" },
    ],
  },
  heroslide: {
    label: "Slide Gambar Hero (Beranda)",
    singleton: false,
    hidden: true,
    titleLabel: "Nama / keterangan gambar",
    hasBody: false,
    metaFields: [
      { key: "gambar", label: "Gambar (JPG/PNG/SVG — otomatis transparan)", type: "image" },
    ],
  },
};

export const CONTENT_MENU = Object.entries(CONTENT_KINDS).map(([key, v]) => ({
  key,
  label: v.label,
}));
