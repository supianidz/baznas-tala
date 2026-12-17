# Website BAZNAS Kabupaten Tanah Laut

Website statis resmi BAZNAS Kabupaten Tanah Laut untuk domain **baznastanahlaut.or.id**.
Dibangun dengan Astro, TypeScript, dan Tailwind CSS, dengan halaman admin Sveltia CMS di `/admin`,
dan disiapkan untuk Cloudflare Pages tanpa server atau database.

> **Status:** siap deploy, tetapi seluruh data lembaga, rekening, QRIS, pengurus, berita, dan program
> masih placeholder atau contoh. Lihat [DAFTAR-MATERI-KLIEN.md](DAFTAR-MATERI-KLIEN.md) sebelum peluncuran.

## Teknologi

| Bagian            | Pilihan                                                                 |
| ----------------- | ----------------------------------------------------------------------- |
| Framework         | Astro 7 (output statis), TypeScript strict                              |
| Styling           | Tailwind CSS 4 dan `@tailwindcss/typography`                            |
| Font              | Plus Jakarta Sans untuk isi, Reem Kufi untuk judul (di-host sendiri lewat Fontsource) |
| Ornamen           | Pola bintang delapan dan garis sasirangan, SVG di `public/patterns/`    |
| Ikon              | Lucide (ISC) dan Simple Icons (CC0) untuk logo media sosial, dirender saat build |
| Konten            | Astro Content Collections (`berita`, `program`) dalam Markdown          |
| CMS               | Sveltia CMS 5 di `/admin`, backend GitHub                               |
| Hosting           | Cloudflare Pages                                                        |
| Package manager   | pnpm 10, Node.js 22 (lihat `.node-version`)                             |

## Menjalankan project

```bash
pnpm install
pnpm dev        # server pengembangan di http://localhost:4321
pnpm build      # cek tipe (astro check) lalu build production ke dist/
pnpm preview    # melihat hasil build di http://localhost:4321
```

Build akan gagal bila ada konten atau pengaturan yang tidak valid (misalnya slug ganda, kategori salah,
nomor WhatsApp tidak diawali 62). Ini disengaja agar konten rusak tidak ikut terbit.

## Struktur folder

```
.
├── public/
│   ├── admin/                # Sveltia CMS: index.html dan config.yml
│   ├── uploads/              # Semua gambar yang dipakai konten dan pengaturan
│   │   ├── contoh/           # Gambar contoh untuk berita dan program contoh
│   │   └── placeholder/      # Logo, QRIS, dan foto pengurus placeholder
│   ├── _headers              # Header HTTP Cloudflare Pages (cache dan keamanan)
│   ├── favicon.svg
│   └── og-default.png        # Gambar bawaan saat tautan dibagikan di media sosial
├── scripts/
│   └── generate-placeholders.mjs   # Pembuat gambar placeholder (sekali jalan)
├── src/
│   ├── components/           # Header, footer, kartu, breadcrumb, tombol WhatsApp, dll.
│   ├── content/
│   │   ├── berita/           # Satu file Markdown per berita
│   │   └── program/          # Satu file Markdown per program
│   ├── data/
│   │   ├── site.json         # Identitas lembaga dan kontak
│   │   ├── donation.json     # Rekening donasi dan QRIS
│   │   ├── profile.json      # Tentang, visi, misi, pengurus
│   │   └── zakat.json        # Tarif, nisab, dan harga emas untuk kalkulator zakat
│   ├── layouts/BaseLayout.astro    # Kerangka halaman, metadata SEO, Open Graph
│   ├── lib/                  # Validasi pengaturan, helper konten, kategori, hitungan zakat
│   ├── pages/                # Rute halaman (lihat tabel di bawah)
│   ├── styles/global.css     # Tema warna, tipografi, komponen dasar
│   └── content.config.ts     # Skema dan validasi berita serta program
├── astro.config.mjs
├── wrangler.toml             # Konfigurasi Cloudflare Pages
├── PANDUAN-ADMIN.md          # Panduan admin BAZNAS
└── DAFTAR-MATERI-KLIEN.md    # Materi yang masih harus diminta dari BAZNAS
```

## Halaman

| URL                               | Isi                                                        |
| --------------------------------- | ---------------------------------------------------------- |
| `/`                               | Beranda: hero, program unggulan, berita terbaru, ajakan donasi, kontak singkat |
| `/profil`                         | Tentang lembaga, visi dan misi, pengurus                   |
| `/program`                        | Daftar program dengan filter kategori                      |
| `/program/kategori/{kategori}`    | Program per kategori: pendidikan, kesehatan, ekonomi, kemanusiaan, dakwah |
| `/program/{slug}`                 | Detail program dan tombol donasi                           |
| `/berita`, `/berita/halaman/{n}`  | Daftar berita, 9 per halaman                               |
| `/berita/{slug}`                  | Detail berita                                              |
| `/donasi`                         | Rekening, QRIS, tombol salin, konfirmasi via WhatsApp      |
| `/kalkulator-zakat`               | Perkiraan zakat penghasilan, maal, dan emas (bisa dimatikan di CMS) |
| `/kontak`                         | Alamat, WhatsApp, telepon, email, jam layanan, media sosial |
| `/admin`                          | Sveltia CMS (tidak diindeks mesin pencari)                 |
| `/sitemap-index.xml`, `/robots.txt` | Dibuat otomatis saat build                               |

URL tanpa garis miring di akhir (`build.format: 'file'`), misalnya `/program/beasiswa-pelajar`.

## Mengganti placeholder

Semua teks placeholder ditulis di dalam kurung siku, misalnya `[Nama Ketua]`, sehingga mudah dicari.
Konten contoh memakai `sample: true` dan tampil dengan label **Contoh** serta pemberitahuan kuning.

Cara termudah adalah lewat CMS di `/admin` (lihat [PANDUAN-ADMIN.md](PANDUAN-ADMIN.md)).
Bila diedit langsung di kode:

| Yang diganti                          | Lokasi                                                   |
| ------------------------------------- | -------------------------------------------------------- |
| Nama, slogan, alamat, kontak, medsos  | `src/data/site.json`                                     |
| Tautan dan peta lokasi kantor         | `mapsUrl` dan `mapsEmbedUrl` di `src/data/site.json` (hanya embed Google Maps) |
| Logo                                  | Unggah ke `public/uploads/`, lalu ubah `logo` di `site.json` |
| Rekening dan QRIS                     | `src/data/donation.json` dan gambar di `public/uploads/` |
| Tentang, visi, misi, pengurus         | `src/data/profile.json`                                  |
| Tarif, nisab, harga emas kalkulator   | `src/data/zakat.json` (`sample: true` selama angka masih contoh) |
| Berita dan program contoh             | Hapus file di `src/content/berita/` dan `src/content/program/` |
| Banner "Versi pratinjau"              | `previewBanner: false` di `site.json`                    |
| Favicon dan gambar berbagi            | `public/favicon.svg` dan `public/og-default.png` (1200 x 630 px) |
| Domain                                | `SITE_URL` di `astro.config.mjs` dan `site_url` di `public/admin/config.yml` |

Nomor WhatsApp `6280000000000` adalah placeholder dan tampil sebagai `[Nomor WhatsApp admin]`.
Email dan telepon yang masih dalam kurung siku tidak dijadikan tautan.

Untuk mencari sisa placeholder: `grep -rn "\[" src/data` dan `grep -rln "sample: true" src/content`.

## Menyiapkan login CMS

CMS menyimpan perubahan sebagai commit ke repo GitHub `supianidz/baznas-tala` (cabang `main`).
Admin masuk dengan tombol **Sign In with GitHub**, yang memakai
[Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) sebagai Cloudflare Worker.

Langkah lengkapnya ada di [`cms-auth/README.md`](cms-auth/README.md):

1. Deploy worker `baznas-cms-auth` ke akun Cloudflare dengan `cms-auth/wrangler.toml`.
2. Buat GitHub OAuth App dengan callback `<URL worker>/callback`.
3. Simpan `GITHUB_CLIENT_ID` dan `GITHUB_CLIENT_SECRET` sebagai secret worker lewat `wrangler secret put`.
   `ALLOWED_DOMAINS` sudah diisi di `wrangler.toml` untuk domain resmi, `baznas-tala.pages.dev`, dan `baznas.octopy.dev`.
4. Ganti `ganti-subdomain` pada `base_url` di `public/admin/config.yml` dengan alamat worker.
5. Undang satu akun GitHub BAZNAS (email resmi lembaga) sebagai collaborator di repo ini saja.

Client Secret hanya disimpan di worker Cloudflare, tidak pernah di repo ini, sehingga project tidak
membutuhkan file `.env`. Jangan menempelnya di chat atau email.

Sebelum worker siap, pengelola teknis tetap bisa masuk dengan **Sign In Using Access Token**: buat
fine-grained token di GitHub (Settings > Developer settings > Fine-grained tokens) yang hanya mengakses
repo `supianidz/baznas-tala` dengan izin **Contents: Read and write**.

## Deploy ke Cloudflare Pages

Project ini belum di-deploy dan DNS belum diubah. Langkah saat siap:

1. Cloudflare Dashboard > **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
2. Pilih repo `supianidz/baznas-tala`, cabang produksi `main`.
3. Pengaturan build:
   - Framework preset: **Astro**
   - Build command: `pnpm build`
   - Build output directory: `dist`
   - Versi Node dibaca dari `.node-version` (22.23.5).
4. Simpan dan tunggu build pertama selesai. Situs tersedia di `*.pages.dev`.
5. Setelah materi resmi lengkap, tambahkan domain di **Custom domains**: `baznastanahlaut.or.id`
   (dan `www` bila perlu), lalu ikuti petunjuk DNS dari Cloudflare.

Setelah terhubung, setiap commit ke `main` (termasuk simpanan dari CMS) otomatis membangun ulang dan
menerbitkan website dalam beberapa menit. Cabang lain mendapat preview deploy tersendiri.

Alternatif tanpa Git: `pnpm build && npx wrangler pages deploy dist` (membutuhkan login Wrangler).

## Catatan teknis

- **Validasi konten.** Skema di `src/content.config.ts` dan `src/lib/site.ts` mewajibkan judul, slug
  berformat benar, kategori yang dikenal, gambar dari `/uploads`, ringkasan 20 sampai 220 karakter,
  dan menolak slug ganda. Aturan yang sama dipasang di `public/admin/config.yml` agar admin langsung
  diberi peringatan di CMS.
- **Gambar.** Foto yang diunggah lewat CMS otomatis diubah ke WebP dengan sisi terpanjang maksimal
  1600 px. Semua gambar non-utama memakai `loading="lazy"` serta `width` dan `height` agar tata letak
  tidak bergeser.
- **Tanpa JavaScript berat.** Hanya ada skrip kecil untuk menu seluler, tombol salin, dan penyusun pesan
  WhatsApp di halaman donasi. Ikon dirender menjadi SVG saat build.
- **Form donasi** hanya menyusun teks pesan WhatsApp. Tidak ada data yang dikirim atau disimpan.
- **Kategori** program dan berita ditetapkan di `src/lib/categories.ts`. Bila menambah kategori,
  ubah juga daftar `options` di `public/admin/config.yml`.
- **Gambar placeholder** dibuat ulang dengan `node scripts/generate-placeholders.mjs`.
- **Memperbarui Sveltia CMS:** ganti nomor versi di `public/admin/index.html`.

## Lisensi pihak ketiga

- Ikon [Lucide](https://lucide.dev) berlisensi ISC.
- Logo media sosial dari [Simple Icons](https://simpleicons.org) berlisensi CC0.
- Font Plus Jakarta Sans dan Reem Kufi berlisensi SIL Open Font License 1.1.
- Pola bintang delapan dan garis sasirangan digambar khusus untuk website ini.
