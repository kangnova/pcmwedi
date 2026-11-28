// src/lib/kultum-flag.ts
// Saklar tampilan halaman Kultum Ramadhan di situs publik.
// KULTUM_AKTIF = false  -> halaman /kultum, link menu (navbar/footer), dan
//                          sitemap disembunyikan (404). Admin tetap bisa kelola.
// Saat Ramadhan tiba: ubah jadi `true`, lalu `npm run build` + `pm2 restart pcmwedi`.
export const KULTUM_AKTIF = false;
