# Khutbah Jumat Desember 2026 — jadwal tayang

Empat naskah dari folder `docs/` sudah dimasukkan ke menu **Admin → Khutbah Jum'at**
(`/admin/posts/khutbah`) dan dijadwalkan tayang otomatis **sehari sebelum Jumat, yaitu Kamis pukul 15.00 WIB (sekitar waktu ashar)** — supaya khatib dan jamaah sudah bisa membaca/menyiapkan naskah sebelum salat Jumat.
Sumber asli (3 `.docx` + 1 `.pdf`) tidak diubah; versi siap-tayang (HTML 2 bagian:
Khutbah Pertama & Kedua) ada di `scripts/khutbah-desember-2026.mjs`.

| # | Mulai tayang (WIB) | Untuk Jumat | Judul | Tema | Khatib |
|---|---|---|---|---|---|
| 1 | Kamis, 3 Des 2026 pukul 15.00 | 4 Desember 2026 | Mencintai Allah dan Rasul-Nya Harus Dibuktikan dengan Ketaatan | Aqidah | Dr. Muhammad Nasri Dini |
| 2 | Kamis, 10 Des 2026 pukul 15.00 | 11 Desember 2026 | Pentingnya Menjaga Amanah dalam Islam | Amanah | Dr. Muhammad Nasri Dini |
| 3 | Kamis, 17 Des 2026 pukul 15.00 | 18 Desember 2026 | Bahaya Dosa di Kala Sendiri | Akhlak | Ahmad Yusup, S.Pd., M.Pd. |
| 4 | Kamis, 24 Des 2026 pukul 15.00 | 25 Desember 2026 | Muhasabah Akhir Tahun: Hisablah Diri Sebelum Dihisab Allah | Muhasabah | Dr. Muhammad Nasri Dini |

## Cara kerja "jadwal tayang"

Kolom baru `posts.publish_at` (tanggal + jam, format `YYYY-MM-DDTHH:MM`, jam WIB; boleh tanggal saja = tayang mulai 00.00). Halaman publik (`/khutbah`, `/khutbah/[slug]`,
sitemap, kartu di halaman unit) hanya menampilkan postingan `status = approved` **dan**
`publish_at` kosong atau sudah lewat (dibandingkan dengan jam WIB saat ini, bukan hanya tanggal). Admin tetap melihat
semua postingan, dengan badge **⏳ Terjadwal <tanggal>**.

Artinya: Kamis 3 Desember pukul 15.00 WIB halaman
`/khutbah/mencintai-allah-rasul-dengan-ketaatan` otomatis hidup tanpa perlu klik apa pun.

## Mengubah jadwal / isi

1. Buka `/admin/posts/khutbah` → **Edit** pada postingan yang dimaksud.
2. Ubah field **Jadwal tayang (opsional)** — isi tanggal **dan jam** (WIB); kosongkan = langsung tayang.
   Untuk khutbah Jumat: Kamis 15:00 hari sebelum Jumatnya.
3. Simpan.

Catatan: teks Arab di PDF asli rusak saat diekstrak (urutan huruf acak akibat font PDF),
sehingga pada naskah #3 potongan Arab (pembuka khutbah, QS Al-Mulk 12, Al-Hadid 4,
An-Nur 30, Az-Zumar 53, hadis Tihamah, dan doa khutbah kedua) disusun ulang memakai teks
baku; teks Indonesia tetap sesuai aslinya. Mohon dicek ulang sebelum dibacakan.

## Skrip

- `node scripts/post-khutbah.mjs` — tempel/ulang 4 naskah ke DB lewat API (idempotent
  per slug: yang sudah ada akan diperbarui). Jalankan dari folder repo setelah build.
