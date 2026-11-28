# PCM Muhammadiyah Wedi — Official Website

Website resmi **Pimpinan Cabang Muhammadiyah (PCM) Wedi, Klaten, Jawa Tengah** — dibangun sebagai
sebuah *content & service platform*, bukan sekadar profil organisasi: berita, artikel, khutbah,
kultum Ramadhan, profil majelis/PRM/ortom, galeri dokumentasi, saluran infaq, layanan LAUTMU
(Layanan Umat Muhammadiyah), dan panel admin (CMS) lengkap dengan alur moderasi konten.

Production: <https://pcmwedi.web.id>

> Built with Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + SQLite (`node:sqlite`).
> Single-server, zero external database — the whole site runs on one Node process.

---

## Features

### Public site
- **Home** — hero slider, ucapan & pengumuman, ayat carousel, struktur pimpinan, agenda, kontak.
- **Profil** — sejarah, visi/misi, struktur organisasi (Ketua/Sekretaris/Bendahara + majelis + lembaga).
- **Unit profiles** — dedicated pages for every Majelis, PRM (ranting), and Ortom:
  tugas & program kerja, pengurus, dokumentasi kegiatan, and approved posts per unit.
- **Kabar** — berita, artikel, and khutbah (list + detail, related posts, share buttons on
  WhatsApp/Facebook/X/Telegram + copy link).
- **Kultum Ramadhan** — a 30-day schedule (Tarawih & Bakda Subuh) with 30 full detail pages,
  gated behind a single feature flag so it disappears outside Ramadhan.
- **Galeri** — fixed 4×2 album grid with lightbox and per-unit galleries.
- **Infaq** — donation channels (bank transfer & QRIS) grouped by type, copy-to-clipboard,
  WhatsApp confirmation, and a QRIS upload path via admin.
- **LAUTMU** — ambulance / hearse / umat-service request form with map pin picker (Leaflet + OSM),
  haversine distance estimate, live "Jadwal Antar Jemput" schedule, fleet & brochure sections,
  documentation gallery, and a fully admin-editable page (10 sections) so non-developers can
  rewrite the copy without touching code.
- **SEO** — dynamic `sitemap.xml` generated from SQLite, `robots.txt`, Organization/WebSite
  JSON-LD in the root layout, `NewsArticle`/`Article` JSON-LD on post pages, canonical URLs per
  detail page, and a `sharp`-based `og:image` route (1200×630) so WhatsApp/Facebook previews
  render correctly (SVG covers are rasterized on the fly).

### Admin / CMS (`/admin`)
- **Role-based access** — `admin`, `pimpinan` (read-only dashboard + publish announcements),
  `lautmu` (LAUTMU officer only), and `majelis` (one account per unit, scoped to that unit).
- **Content editor** — hero, profile, contact, and structured content per unit (tugas, program).
- **Post workflow** — units submit posts; admin approves/rejects; public pages only ever query
  `status = 'approved'`. Per-post stats (views, shares, copies, likes) with an admin reset page.
- **Documentation moderation** — unit uploads land as `pending`; admin approves per
  (unit, event) group before they appear in the public gallery.
- **Pengurus (officers)** — CRUD plus Excel template download and replace-all import (`exceljs`).
- **Users** — create/edit/delete accounts, categories, and reset-to-default passwords.
- **Infaq & Ucapan** — manage donation channels (incl. QRIS image upload) and greetings/
  announcements (image upload, multiple active entries).
- **Visitors** — session-deduped page-view tracking, totals/today/7d/30d, 14-day chart, top pages,
  public counter toggle, and a reset endpoint.
- **LAUTMU** — request approval + driver/schedule assignment with a two-step WhatsApp hand-off
  (to requester, then to driver), operational recap (daily/weekly/monthly/yearly) with Excel export,
  documentation gallery with camera capture, and editable page content.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Styling | Tailwind CSS v4 (`@tailwindcss/turbopack`), design tokens in `globals.css` |
| Database | SQLite via built-in `node:sqlite` (`DatabaseSync`) — schema + inline migrations in `src/lib/db.ts` |
| Auth | Cookie session (httpOnly), `scrypt` password hashing (`src/lib/password.ts`) |
| Images | `sharp` (upload optimization + `og:image` rasterization) |
| Documents | `exceljs` (templates, imports, operational recap export) |
| Rich text | Tiptap + `sanitize-html` |
| Maps | Leaflet loaded from CDN (no npm dependency) |

## Getting started

Requirements: **Node.js 22.5+** (`node:sqlite`); Node 24+ recommended for a flag-free run.

```bash
npm install
npm run dev          # http://localhost:3000
```

The database is created automatically on first request at `data/pcmwedi.db` — the schema is
applied and default content/users are seeded idempotently. Uploads go to `data/uploads/`.

Prefer to start from an explicit empty database? `db/pcmwedi-empty.db` contains the **full schema
with zero rows** (no users, no posts, no sessions, no uploads):

```bash
mkdir -p data && cp db/pcmwedi-empty.db data/pcmwedi.db
```

### Environment variables

Copy `.env.example` to `.env` on the server and fill in the values — `.env` is git-ignored.

| Variable | Purpose |
| --- | --- |
| `ADMIN_USERNAME` | Bootstrap administrator username (default `admin`) |
| `ADMIN_PASSWORD` | Bootstrap administrator password — required for a fresh database |
| `MAJELIS_PASSWORD`, `LEMBAGA_PASSWORD`, `PRM_PASSWORD`, `ORTOM_PASSWORD`, `LAUTMU_PASSWORD`, `PIMPINAN_PASSWORD` | Optional default password per account category |

No password lives in the source tree. When a category variable is unset, the app
generates a random password for that category on first use and stores it in
`data/.default-passwords.json` (mode 600, git-ignored), so every installation has
its own defaults. Generated / configured passwords are shown once in
`/admin/pengguna` when an account is created or reset — rotate them from there.

## Production deployment

```bash
npm run build
pm2 start "npm run start" --name pcmwedi   # or: next start -p 3011
```

Reverse proxy with nginx (TLS via certbot/Cloudflare). Sessions are `Secure` cookies in
production, so the site must be served over HTTPS. The database, WAL files, and uploaded media
live in `data/` and are **never committed** — back that directory up separately.

## Project structure

```
src/
  app/
    (public)/        # public pages: home, profil, majelis/prm/ortom, berita, artikel,
                     # khutbah, kultum, galeri, infaq, lautmu
    admin/           # login + dashboard (content, posts, media, pengurus, infaq, ucapan,
                     # pengunjung, pengguna, lautmu, pimpinan, statistik)
    api/             # route handlers (auth, content, posts, media, uploads, infaq, ucapan,
                     # visits, lautmu/*, og-image, pengurus, admin/users, ...)
    robots.ts        # robots.txt
    sitemap.ts       # dynamic sitemap generated from SQLite
  components/        # shared public + admin components
  lib/               # db.ts (schema/CRUD), content seeds, auth, templates, recap, helpers
public/              # static assets, covers, per-unit imagery, LAUTMU media
docs/                # user guides (Indonesian)
db/                  # pcmwedi-empty.db — schema-only database for fresh installs
data/                # runtime SQLite DB + uploads (git-ignored)
```

## Notes on data

- Production data is **not** part of this repository. Only `db/pcmwedi-empty.db`, an empty
  schema-only SQLite file, is included.
- Seed content (majelis/PRM/ortom profiles, sample posts, LAUTMU defaults) is code in
  `src/lib/content*.ts`, so a fresh install renders a complete site immediately.
- `data/` is git-ignored: the live database, WAL/SHM files, optimized image cache, and all
  uploaded media stay on the server.

## License

MIT — see [LICENSE](LICENSE).