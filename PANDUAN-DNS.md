# Panduan Mengaktifkan Domain pcmwedi.web.id

Server: 43.156.225.212 (VPS)
Aplikasi: /home/ubuntu/pcmwedi — berjalan di port 3011

## Kondisi sekarang
- Domain pcmwedi.web.id: AKTIF (expire 17/11/2027)
- Record DNS: masih KOSONG (belum diarahkan ke server)
- Nginx di server: SUDAH siap (reverse proxy pcmwedi.web.id → 127.0.0.1:3011)
- SSL/HTTPS: belum (dipasang otomatis setelah DNS aktif)

## Langkah 1 — Arahkan DNS ke server (kamu yang klik di panel)

Login ke tempat kamu beli domain (panel registrar .web.id, mis. Niagahoster / IDCloudHost / Dewaweb / Hostinger, dst).

Cari menu: "DNS Management" atau "Manage DNS" atau "Kelola DNS".

Tambahkan 2 record A (Address) yang menunjuk ke IP server:

| Type | Host/Name | Value/Points to | TTL |
|------|-----------|-----------------|-----|
| A    | @         | 43.156.225.212  | 3600 (default) |
| A    | www       | 43.156.225.212  | 3600 (default) |

Catatan:
- Kalau kolom "Host/Name" wajib diisi, tulis `@` untuk domain utama.
- Kalau ada pilihan "Value" vs "IP Address", pakai IP: 43.156.225.212.
- JANGAN ubah Nameserver. Domain tetap di nameserver default registrar-nya,
  cukup tambah record A di situ. (Mengganti nameserver = pindah DNS ke tempat
  lain, itu langkah yang berbeda dan tidak perlu di sini.)

Kalau panel tidak menawarkan form "A record" tapi hanya form "Nameserver",
berarti registrar memaksa pakai DNS mereka sendiri — biasanya tetap ada tombol
"Manage DNS records" terpisah.

## Langkah 2 — Tunggu propagasi

Setelah disimpan, DNS perlu waktu menyebar ke seluruh dunia. Untuk domain
.web.id biasanya 5–30 menit, paling lama 24 jam.

Cek dari browser atau terminal:

    dig +short pcmwedi.web.id A
    # Harus muncul: 43.156.225.212

## Langkah 3 — Pasang SSL (HTTPS)

Setelah record muncul, jalankan di server:

    sudo certbot --nginx -d pcmwedi.web.id -d www.pcmwedi.web.id

Ini otomatis: minta sertifikat gratis (Let's Encrypt), edit config nginx,
tambah redirect HTTP → HTTPS. Setelah itu domain bisa dibuka:

    https://pcmwedi.web.id

## Perintah berguna

  # cek record DNS
  dig +short pcmwedi.web.id A
  dig +short www.pcmwedi.web.id A

  # restart app jika mati
  cd /home/ubuntu/pcmwedi && npm run dev -- -p 3011 -H 0.0.0.0

  # cek status nginx
  sudo systemctl status nginx
  sudo nginx -t

## Rangkuman alur
1. Kamu tambah 2 record A di panel → 43.156.225.212
2. DNS menyebar (5–30 menit)
3. Aku pasang SSL → https://pcmwedi.web.id aktif
