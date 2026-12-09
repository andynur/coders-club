# Buku Resep

Koleksi resep pribadi untuk mencatat bahan dan langkah, menandai favorit, dan menemukan inspirasi memasak. Dikembangkan sebagai contoh tugas akhir [React Journey](../Panduan-Tugas-Akhir-React-Vibe-Coding.md).

[Buka demo di GitHub Pages](https://andynur.github.io/coders-club/react-journey/sample-buku-resep/dist/)

![Dashboard Buku Resep dengan tiga kartu statistik, grafik kategori, daftar favorit, dan inspirasi memasak](docs/dashboard.png)

## Cara menjalankan

Gunakan Node.js 22 (minimal 22.12) atau Node.js 24 dan npm. Dari folder `react-journey`:

```bash
cd sample-buku-resep
npm ci
npm run dev
```

Buka [demo lokal](http://localhost:5173) atau alamat yang ditampilkan Vite. Koleksi sudah berisi enam contoh resep. Untuk melihat hasil build, jalankan `npm run build` lalu `npm run preview`.

## Fitur dan kode

| Yang dicoba | Tempat membaca kode |
|---|---|
| Dashboard dengan total resep, jumlah favorit, rata-rata durasi, dan grafik kategori | [Dashboard.jsx](src/pages/Dashboard.jsx), [CategoryChart.jsx](src/components/CategoryChart.jsx) |
| Cari nama atau bahan, lalu buka detail dan centang bahan yang sudah siap | [Explore.jsx](src/pages/Explore.jsx), [RecipeDetail.jsx](src/pages/RecipeDetail.jsx) |
| Tambah, edit, atau hapus dengan konfirmasi | [ManageRecipes.jsx](src/pages/ManageRecipes.jsx), [RecipeForm.jsx](src/components/RecipeForm.jsx) |
| Coba pratinjau URL foto HTTPS dan tampilan saat foto gagal dimuat | [RecipeForm.jsx](src/components/RecipeForm.jsx), [RecipePhoto.jsx](src/components/RecipePhoto.jsx) |
| Lihat asal state dan penyimpanan | [App.jsx](src/App.jsx), [useLocalStorage.js](src/hooks/useLocalStorage.js) |
| Muat rekomendasi, tangani kegagalan, lalu coba lagi | [RecipeRecommendations.jsx](src/components/RecipeRecommendations.jsx) |
| Ganti tema Dapur dan Atlassian dari navigasi. Pilihan tersimpan di browser | [Navbar.jsx](src/components/Navbar.jsx), [App.jsx](src/App.jsx) |
| Lihat token warna, spasi, dan aturan layout responsif | [index.css](src/index.css) |

Stack yang dipakai adalah React dan JavaScript/JSX, Vite, Tailwind CSS, React Router DOM, Chart.js, Lucide React, `fetch()`, dan `localStorage`. Lihat [DESIGN.md](DESIGN.md) untuk rancangan dan [AI-LOG.md](AI-LOG.md) untuk contoh prompt pengajaran.

Tema bawaan **Dapur** terinspirasi Material Design 3 dengan warna hangat dan tipografi buku masak. Pilih **Atlassian** dari menu tema untuk melihat tampilan biru versi awal. [Material Design 3 · Color roles](https://m3.material.io/styles/color/roles) · [Atlassian Design Tokens](https://atlassian.design/foundations/tokens/design-tokens)

Rekomendasi menggunakan `GET https://dummyjson.com/recipes?limit=3`. Kamu tetap bisa mengelola resep saat rekomendasi gagal dimuat. [DummyJSON Recipes](https://dummyjson.com/docs/recipes)

## Alur demo

1. Buka dashboard. Tunjukkan tiga angka ringkasan, grafik, dan satu resep inspirasi.
2. Buka **Kelola resep**. Coba simpan form kosong, lalu isi nama, kategori, durasi, bahan, dan langkah. Buka detail resep dari daftar.
3. Tandai resep baru sebagai favorit lalu refresh. Buka **Koleksi** dan gabungkan kata kunci, kategori, dan **Favorit saja**.
4. Edit durasi dan kembali ke dashboard. Cocokkan angka rata-rata dengan perubahan. Uji batal hapus, lalu hapus dan buka lagi URL detail yang sama.
5. Buka `RecipeForm.jsx` dan ikuti alur `draft` → `onSave` → `App` → `useLocalStorage`. Tanyakan ke siswa mengapa nama resep dan durasi di halaman lain ikut berubah.

**Latihan live.** Urutkan hasil pencarian berdasarkan nama di halaman Koleksi. Coba pergantian urutan memakai kata kunci atau kategori tanpa mengubah urutan resep di halaman Kelola.

Untuk demo loading dan error, blokir `*dummyjson.com/recipes*` di DevTools **Network request blocking**, lalu refresh dashboard. Coba tambah resep, buka dashboard lagi, lepaskan blokir, dan pilih **Coba lagi**. Untuk mengulang dari data awal, hapus key `buku-resep.collection.v1` dari Local Storage pada origin demo, lalu refresh.

## Checklist verifikasi demo

- [x] CRUD, batal hapus, validasi, dan refresh.
- [x] Pencarian, filter gabungan, dan favorit yang bertahan setelah refresh.
- [x] Statistik dan grafik berubah mengikuti koleksi.
- [x] API live, loading, gagal, dan coba lagi. CRUD tetap jalan saat API gagal.
- [x] Rute detail valid dan invalid, navigasi aktif, serta halaman tidak ditemukan.
- [x] Chrome desktop dan emulasi ponsel, build produksi lokal, serta refresh detail ketika build disajikan dari subfolder.

## Deployment

GitHub Pages menyajikan folder `dist/` dari branch `main`. Setelah mengubah kode, jalankan `npm run build` dan commit hasil build bersama perubahan sumber. Vite menghasilkan path aset relatif dan React Router memakai rute hash agar tautan seperti `dist/#/explore/nasi-goreng` tetap berjalan saat dibuka langsung atau di-refresh.

Untuk Vercel atau Netlify, pilih `react-journey/sample-buku-resep` sebagai direktori proyek, `npm run build` sebagai build command, dan `dist` sebagai output directory.
