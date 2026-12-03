# Jelajah Lampung Weh

Jelajahi alam, destinasi, dan warisan budaya Lampung melalui sebuah landing page wisata interaktif. Desain editorialnya memadukan fotografi destinasi, nuansa pesisir, dan aksen yang terinspirasi dari Siger serta kain Tapis.

## Latar Belakang dan Konsep Desain

Situs ini menyajikan pengenalan wisata Lampung dalam satu halaman, dari destinasi alam hingga budaya dan informasi perjalanan. Palet biru laut gelap, krem, dan emas memberi kontras antara suasana pesisir dengan aksen budaya. Tipografi editorial menggunakan Cormorant Garamond untuk judul dan Plus Jakarta Sans untuk teks antarmuka. Motif Tapis dan kontur topografi digunakan sebagai elemen visual pendukung.

## Halaman dan Fitur

Aplikasi saat ini berupa satu halaman, dengan bagian-bagian berikut:

- **Beranda**: hero fotografi dengan efek parallax dan animasi Ken Burns, pengantar, serta tombol menuju destinasi dan rencana perjalanan.
- **Destinasi**: kartu destinasi dengan pencarian nama atau wilayah, filter kategori, tampilan detail, dan opsi menyimpan destinasi ke rencana perjalanan.
- **Tentang Lampung**: informasi alam, budaya, dan kuliner yang ditampilkan melalui tab interaktif.
- **Pengalaman**: pilihan tema perjalanan yang mengarahkan pengunjung ke konten terkait.
- **Galeri**: foto destinasi dengan tampilan lightbox.
- **Kontak dan akses**: informasi akses perjalanan serta formulir pertanyaan dengan umpan balik antarmuka.
- **Rencana perjalanan**: panel untuk melihat, menambah, atau menghapus destinasi dan menyalin daftar rencana.
- **Bahasa Indonesia dan Inggris**: tombol pergantian bahasa; pilihan bahasa disimpan di `localStorage`.
- **Responsif dan animasi**: tata letak untuk ukuran layar berbeda, menu navigasi mobile, animasi reveal saat scroll, dan dukungan `prefers-reduced-motion`.

Formulir kontak dan rencana perjalanan berjalan di sisi frontend. Formulir menampilkan status berhasil pada antarmuka, tetapi belum mengirim data ke layanan atau backend.

## Teknologi

- React 19 dan JavaScript (ES modules)
- Vite 8 sebagai development server dan bundler
- Tailwind CSS 3, PostCSS, dan Autoprefixer
- Lucide React untuk ikon
- Google Fonts: Cormorant Garamond dan Plus Jakarta Sans

Foto destinasi dimuat dari Unsplash, sedangkan logo dan favicon tersedia sebagai aset lokal. Koneksi internet diperlukan untuk memuat font dan foto eksternal.

## Menjalankan Secara Lokal

Pastikan Node.js dan npm tersedia, kemudian jalankan:

```bash
npm install
npm run dev
```

Server development dikonfigurasi untuk berjalan pada port `8000` dan menerima koneksi jaringan lokal:

- Di komputer yang menjalankan aplikasi: `http://localhost:8000`
- Dari perangkat lain di jaringan yang sama: `http://<IP-komputer>:8000`

Perintah lain yang tersedia:

```bash
npm run build    # Membuat build produksi di dist/
npm run preview  # Menjalankan preview build produksi
```

## Struktur Folder

```text
.
├── index.html
├── public/
│   └── favicon.png
├── src/
│   ├── assets/brand/
│   │   └── lampung-logo.png
│   ├── components/branding/
│   │   └── LampungLogo.jsx
│   ├── features/home/
│   │   ├── HomePage.jsx
│   │   ├── home.css
│   │   └── translations.js
│   ├── main.jsx
│   └── styles.css
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Identitas Karya

- Kreator atau tim: `[Nama Kreator/Tim]`
- Lomba: `[Nama Lomba]`
