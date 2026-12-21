# Portfolio — Tegar Putu Satria

Next.js (App Router) + CSS biasa. Font: Plus Jakarta Sans (via `next/font`).

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm start        # jalankan hasil build
```

## Mengedit isi

Semua teks, proyek, skill, dan link ada di **`lib/data.js`**. Yang perlu diisi:

- `profile.links` — ganti `"#"` dengan link GitHub, LinkedIn, `mailto:...`, dan resume.
- `projects[].href` — link tiap proyek.
- Thumbnail proyek masih ilustrasi (`components/Thumb.js`). Ganti dengan screenshot asli
  (taruh di `public/`, pakai `next/image`) kalau sudah ada.

## Struktur

```
app/          layout, halaman, globals.css (semua gaya + animasi)
components/   Hero, Band, About, Work, Experience, Skills, Contact
lib/data.js   konten
```

## Catatan animasi

Efek berbasis scroll (teks terisi saat di-scroll, garis tergambar, bar progres, lingkaran di
Contact) memakai CSS scroll-driven animation: aktif di Chrome/Edge terbaru, di browser lain
halaman tampil normal tanpa efek itu. Semua animasi dimatikan jika sistem memakai
`prefers-reduced-motion`.
