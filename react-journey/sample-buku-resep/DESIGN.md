# DESIGN — Buku Resep

## Masalah dan pengguna

Siswa yang baru belajar masak butuh tempat menyimpan resep yang ingin dicoba lagi. Mereka dapat menemukan resep sendiri, mencatat bahan dan langkah, dan melihat inspirasi dari resep publik.

## Fitur dan checkpoint

1. Buat rute, enam contoh resep, dan CRUD koleksi. Buktikan satu resep baru dapat dibuka dan diedit dengan ID yang sama.
2. Lengkapi pencarian, filter, favorit, statistik, dan fetch rekomendasi. Buktikan koleksi bertahan setelah refresh dan masih bisa diedit saat request rekomendasi gagal.
3. Uji layar kecil dan besar, dokumentasikan cara demo, dan siapkan build statis.

Fitur uniknya adalah **favorit**. Pengguna bisa menandai resep dari daftar atau detail dan memfilter koleksi untuk melihat favorit saja.

## Halaman dan alur

| Rute | Isi | Aksi utama |
|---|---|---|
| `/` | Statistik koleksi, grafik kategori, favorit, inspirasi | Buka koleksi atau resep favorit |
| `/explore` | Kartu resep lokal, input pencarian, filter kategori dan favorit | Temukan lalu buka satu resep |
| `/explore/:id` | Nama, waktu, bahan dan langkah sesuai ID | Baca, tandai favorit, atau buka halaman edit |
| `/manage` | Daftar koleksi dan satu form tambah/edit | Tambah, edit, hapus dengan konfirmasi |
| `/about` | Tujuan aplikasi dan penjelasan penyimpanan | Pahami cara kerja koleksi personal |
| `*` | Pesan halaman tidak ditemukan | Kembali ke beranda |

Alur demo: Dashboard → Tambah resep → Simpan → Buka detail → Tandai favorit → Refresh → Lihat statistik.

## Sketsa tampilan

- Desktop: navigasi atas menyatukan akses ke koleksi, pengelolaan, dan aksi tambah resep. Beranda menampilkan hero, tiga kartu ringkasan, grafik, favorit, dan inspirasi memasak.
- Ponsel: navigasi turun ke baris kedua. Kartu resep, grafik, daftar, dan form mengalir vertikal.
- **Dapur**, tema bawaan, memakai peran warna [Material Design 3](https://m3.material.io/styles/color/roles) dengan palet hijau zaitun dan krem, sudut lebih lembut, serta judul serif. Permukaan hangat mendampingi foto masakan dan membedakan tampilan koleksi pribadi dari dashboard kerja.
- **Atlassian** mempertahankan teks navy, permukaan putih dan abu muda, dan tombol biru dari tampilan awal. Kedua tema menggunakan token CSS pada elemen yang sama, termasuk dialog dan grafik. Hero memakai ilustrasi fotografis nasi goreng yang dibuat dengan ImageGen. [Atlassian Design Foundations](https://atlassian.design/foundations)
- Kondisi khusus: daftar kosong, pencarian tanpa hasil, validasi di tiap kolom, detail tidak ditemukan, dan loading/error rekomendasi. Dialog hapus memakai elemen `dialog` bawaan. Pengguna dapat memulihkan hasil pencarian dengan reset filter dan mengulangi permintaan rekomendasi saat gagal.
- Foto menonjol di kartu koleksi dan detail, sementara thumbnail membantu mengenali resep pada daftar favorit dan kelola. Foto contoh dikirim sebagai WebP lokal lewat Vite. Untuk resep pengguna, form menyediakan URL HTTPS opsional dengan pratinjau setelah selesai mengisi kolom. Foto yang gagal dimuat kembali ke foto contoh atau ikon.
- Di detail, pengguna dapat mencentang bahan yang sudah siap dan melihat jumlahnya. Checklist berlaku selama detail resep terbuka. Label yang dapat diketuk dan langkah bernomor membantu membaca resep dari ponsel.
- Efek masuk halaman, pembesaran foto saat hover, dan respons ikon favorit berumur singkat dan mengikuti `prefers-reduced-motion`.

### Referensi interaksi

- Foto untuk mengenali hidangan dan instruksi yang mudah diikuti saat memasak. [Kitchen Stories](https://pages.kitchenstories.com/en/app)
- Thumbnail dalam pengelolaan resep dan checklist bahan saat memasak. [Paprika User Guide](https://paprikaapp.com/help/v3/ios/)

## Model data

Entitas utama adalah resep lokal. Field wajib terdiri atas `id` string stabil, `name` string, `category` string, `minutes` bilangan bulat positif, `ingredients` string multiline, `instructions` string multiline, dan `favorite` boolean. Field `imageUrl` opsional. Foto bawaan dipetakan berdasarkan ID sehingga koleksi yang sudah tersimpan juga mendapat foto. Contoh awal ada di `src/data/recipes.js`.

Key penyimpanan `buku-resep.collection.v1`. Koleksi diawali enam item fiktif. Dashboard mengambil tiga item inspirasi melalui [GET /recipes?limit=3](https://dummyjson.com/docs/recipes). Foto, nama, jenis masakan, bahan, dan langkah tersedia dari respons. Data inspirasi dapat dibaca dari dashboard dan tidak masuk ke penyimpanan koleksi.

## Komponen dan state

| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| `Navbar` | Navigasi dengan penanda rute aktif dan pemilih tema | `theme`, `onThemeChange` |
| `RecipeCard` | Ringkasan satu resep koleksi | `recipe`, `onToggleFavorite` |
| `RecipeForm` | Kelola draft dan validasi field | `recipe`, `onSave`, `onCancel` |
| `RecipeFilters` | Pencarian, kategori, dan filter favorit | Nilai input dan callback perubahan |
| `StatCard` | Tampilkan satu angka ringkasan | `label`, `value`, `unit`, `icon`, `tone` |
| `CategoryChart` | Tampilkan jumlah resep per kategori dalam palet aktif | `recipes`, `theme` |
| `RecipeRecommendations` | Ambil dan tampilkan inspirasi API | State fetch dalam komponen |

`App` memegang koleksi lewat `useLocalStorage`. Form terkontrol memanggil `onSave`; `App` menambah atau mengganti item secara immutable. Halaman lain mendapat koleksi yang sama lewat props. Kartu, favorit, total, rata-rata waktu, dan grafik dihitung dari koleksi pada render. Navigasi berbasis hash mendukung buka langsung dan refresh di hosting statis.

Pilihan tema disimpan di `buku-resep.theme`. `App` mengatur atribut `data-theme` pada dokumen, lalu CSS menyediakan token sesuai tema. Grafik membaca token CSS lagi saat tema berubah. Jika penyimpanan browser diblokir, pemilih tetap bekerja selama aplikasi terbuka.

## Kriteria selesai

Jalankan skenario CRUD, validasi, refresh, filter gabungan, favorit, dashboard kosong, API normal/gagal, detail invalid, rute asing, dan cek layout ponsel/desktop. Cara menjalankan dan status bukti ada di README.
