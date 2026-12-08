# Rebel Works

Website branding Rebel Works — jasa komisi Roblox (map, system, dan asset). Dibangun dengan [Astro](https://astro.build) sebagai situs statis.

## Halaman

| URL | File | Isi |
|---|---|---|
| `/` | `src/pages/index.astro` | Landing page: hero, services, packages, order panel |
| `/pass` | `src/pages/pass.astro` | Generator "Rebel Pass" (isi nama, dapat tiket) |

## Menjalankan

Butuh Node.js 22.23.4 atau lebih baru (syarat Astro 7; project ini dites dengan Node 24).

```bash
npm install
npm run dev      # development di http://localhost:4321
npm run build    # hasil build ke dist/
npm run preview  # coba hasil build secara lokal
```

## Struktur

```
astro/
├── public/assets/        # gambar, logo, dan SVG (dilayani apa adanya di /assets/...)
├── src/
│   ├── assets/logos/       # SVG logo tools (di-inline oleh components/Toolkit.astro)
│   ├── components/Toolkit.astro  # logo wall "Our Toolkit"
│   ├── layouts/Base.astro  # <head>, font, favicon, dan <body> yang dipakai semua halaman
│   ├── pages/              # satu file = satu halaman
│   ├── scripts/
│   │   ├── home.js         # ilustrasi SVG (blok 3D, scene isometrik), menu mobile, order panel
│   │   └── pass.js         # logika form dan tiket Rebel Pass
│   └── styles/
│       ├── global.css      # gaya dasar dan komponen bersama
│       └── home.css        # gaya khusus halaman utama
├── astro.config.mjs
└── package.json
```

## Catatan pengembangan

- **Kurung kurawal di HTML.** Di file `.astro`, `{` dan `}` dibaca sebagai ekspresi. Karena itu contoh kode Lua di `pass.astro` memakai `&#123;` dan `&#125;`. Pakai cara yang sama kalau menambah teks berisi kurung kurawal.
- **Ilustrasi digambar lewat JavaScript.** Elemen ber-atribut `data-art` dan `data-scene` diisi SVG oleh `home.js`. Untuk menambah scene baru, tambahkan di objek `scenes` atau `arts`, lalu pakai atributnya di HTML.
- **Path aset.** Semua aset dirujuk dengan awalan `/assets/...`. Link antar halaman memakai `/pass` dan `/#bagian`, bukan `.html`.
- **Warna dan font.** Palet (`#291e2e`, `#bbf555`, `#f81f1f`, `#3770ff`) ada di `home.js` dan `global.css`. Font: Plus Jakarta Sans dari Google Fonts.

## SEO

Sudah ada: title dan description per halaman, canonical, Open Graph + Twitter card (`public/og.png`, dibuat ulang dengan `node scripts/make-og.mjs`), JSON-LD `ProfessionalService`, `sitemap-index.xml` (otomatis), dan `robots.txt`.

- **Indexing otomatis aman.** Hanya deployment *production* di Vercel yang `index, follow`. Preview deployment dan `npm run dev` otomatis `noindex` (diatur di `src/layouts/Base.astro`).
- **Domain.** Set environment variable `SITE_URL` (contoh `https://rebelworks.id`) di Vercel supaya canonical, sitemap, dan OG memakai domain asli. Tanpa itu, dipakai URL `*.vercel.app` atau placeholder `rebelworks.example`.

## Google Analytics

Situs memakai Google Analytics 4. Tag hanya dimuat di deploy production (Netlify `CONTEXT=production` / Vercel `VERCEL_ENV=production`), tidak di `npm run dev` maupun deploy preview.

1. Di analytics.google.com: Admin → Aliran data → Web → Lihat petunjuk tag. Salin ID tag Google (`GTM-XXXXXXX`), atau **Measurement ID** (`G-XXXXXXX`) di detail aliran data. Keduanya didukung.
2. Di Netlify: Site configuration → Environment variables → tambahkan `PUBLIC_GA_ID` = ID tersebut (saat ini `GTM-W6FG2K2X`). Jangan tempel snippet Google ke kode: tag sudah dipasang di `src/layouts/Base.astro`.
3. Trigger deploy ulang. Cek di GA4 → Reports → Realtime sambil membuka situs.

Tanpa `PUBLIC_GA_ID`, tidak ada tag yang dimuat. ID dengan format salah membuat build gagal. Lihat `.env.example`.

## Deploy ke Vercel

1. Push folder `astro/` ke GitHub (atau jadikan Root Directory di repo yang lebih besar).
2. Di Vercel: *Add New → Project*, pilih repo. Framework otomatis terdeteksi sebagai Astro (build `npm run build`, output `dist`). Tidak perlu adapter, karena situsnya statis.
3. Tambahkan `SITE_URL`, lalu deploy. Setelah domain terpasang, daftarkan situs di Google Search Console dan kirim `https://domainanda/sitemap-index.xml`.

Catatan: paket gratis Vercel (Hobby) hanya untuk penggunaan non-komersial menurut ketentuannya. Karena Rebel Works menerima komisi, pertimbangkan Cloudflare Pages atau Netlify (gratis, boleh komersial) untuk situs statis seperti ini.

## Logo tools

SVG ada di `src/assets/logos/`. Untuk menambah tool baru: taruh SVG-nya di folder itu, lalu tambahkan satu baris di array `tools` pada `src/components/Toolkit.astro`. Logo satu warna sebaiknya memakai `fill="currentColor"` supaya ikut warna tile.

| Logo | Sumber |
|---|---|
| Luau | Wikimedia Commons (`Luau_Logo_(Programming_Language).svg`) |
| Blender | Wikimedia Commons (`Blender_logo_no_text.svg`); blender.org memblokir unduhan otomatis |
| Azul (ransomwave) | di-trace manual jadi SVG dari logo PNG di azul.ransomwave.games (situsnya tidak menyediakan SVG) |
| ArtCraft | getartcraft.com/artcraft-icon.svg (warna diganti putih) |
| VS Code | Wikimedia Commons |
| CapCut | Wikimedia Commons (`Capcut-icon.svg`), hanya bentuk logonya |
| Roblox, Lua, Figma, Git, GitHub, Discord | [Simple Icons](https://simpleicons.org) |

Semua logo adalah merek dagang pemiliknya masing-masing. Di situs ini dipakai hanya untuk menunjukkan tool yang dipakai (bukan tanda kemitraan). Cek ketentuan logo masing-masing (misalnya blender.org/about/logo) sebelum dipakai di materi promosi.
