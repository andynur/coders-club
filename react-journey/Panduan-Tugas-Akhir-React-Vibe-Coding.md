# Panduan Tugas Akhir — React Vibe Coding Challenge

Bikin satu aplikasi React dari ide pilihanmu. Pakai AI untuk membantu merancang, memahami, dan memperbaiki kode. Saat Demo Day, kamu akan menunjukkan aplikasimu, menjelaskan bagaimana data mengalir, lalu mengubah satu fitur kecil secara mandiri.

**Format individu** · **1–3 hari** · **Output** berupa kode sumber di GitHub, demo di Vercel atau Netlify, slide deck, dan rekaman presentasi di Jam.dev.

[Final Project · Bab 11](https://andynur.github.io/coders-club/react-journey/#/bab-11) · [Deployment & Demo Day · Bab 12](https://andynur.github.io/coders-club/react-journey/#/bab-12) · [AI Learning Policy](https://andynur.github.io/coders-club/react-journey/#/ai) · [Assessment & Grading](https://andynur.github.io/coders-club/react-journey/#/asesmen)

## 1. Pilih ide proyekmu

Bayangkan kamu ingin mencatat buku yang sedang dibaca. Kamu bisa mulai dengan satu daftar buku, lalu menambah, membuka, mengedit, dan menghapus buku dari daftar itu. Setelah alur ini jalan, tambahkan fitur favorit supaya buku tertentu gampang ditemukan.

Pilih **satu masalah, satu kelompok pengguna, dan satu jenis data utama**. Siapkan 5–10 item fiktif supaya kamu bisa langsung mencoba daftar, filter, dan grafik. Kamu bebas menentukan nama dan desain aplikasimu.

| Kategori | Contoh aplikasi | Data utama | Contoh fitur unik |
|---|---|---|---|
| Sekolah | Study Planner | Tugas belajar | Tandai prioritas |
| Produktivitas | Habit Tracker | Kebiasaan | Target mingguan |
| Bisnis | Product Inventory | Produk | Peringatan stok rendah |
| Hobi | Digital Library | Buku | Tandai favorit |
| Gaya hidup | Travel Planner | Rencana kunjungan | Tandai tujuan prioritas |
| Komunitas | Event Tracker | Kegiatan | Urutkan agenda terdekat |

Kamu boleh memilih ide lain selama syarat wajibnya bisa diterapkan. Pilih **satu fitur unik** yang membantu pengguna. Setelah fitur wajib lolos uji, kamu bisa menambah fitur lain.

## 2. Lihat contoh portofolio React

Pilih contoh yang paling mirip dengan kebutuhan proyekmu. Coba satu alur di demo, lalu catat di `DESIGN.md` pola yang ingin kamu adaptasi dan alasan memilihnya.

### Buku Resep · Contoh tugas akhir

Coba tambah resep, tandai sebagai favorit, lalu refresh. Amati bagaimana koleksi lokal, grafik, dan inspirasi dari API tampil dalam satu aplikasi.

[Demo Buku Resep](https://andynur.github.io/coders-club/react-journey/sample-buku-resep/dist/) · [Kode sumber Buku Resep](https://github.com/andynur/coders-club/tree/main/react-journey/sample-buku-resep)

![Halaman Koleksi Buku Resep dengan kolom pencarian, filter kategori, dan enam kartu hidangan berfoto](./assets/referensi-tugas-akhir/buku-resep.webp)

Buku Resep · Foto membantu pengguna mengenali hidangan saat memindai koleksi.

### TodoMVC · Task Manager

Coba tambah tugas, klik dua kali untuk mengedit, lalu pindah antara **All**, **Active**, dan **Completed**. Perhatikan cara jumlah tugas tersisa berubah saat tugas ditandai selesai.

[Demo TodoMVC React](https://todomvc.com/examples/react/dist/) · [Kode sumber TodoMVC](https://github.com/tastejs/todomvc/tree/master/examples/react)

![Daftar tugas TodoMVC dengan satu tugas selesai dan filter berdasarkan status](./assets/referensi-tugas-akhir/todomvc-react.webp)

Cuplikan TodoMVC React oleh tim TodoMVC dengan data fiktif.

### Library App · Digital Library

Amati alur pencarian buku dari Open Library, cara menyimpan favorit, dan penanda buku yang sudah dibaca. Untuk proyekmu, buat alur serupa dengan `useState` dan `localStorage` sesuai stack kelas.

[Demo Library App](https://library-app-gr4r.vercel.app/) · [Repo Library App](https://github.com/Eslamalelwany/Library-App)

![Katalog Library App dengan pencarian dan kartu buku yang memiliki aksi favorit](./assets/referensi-tugas-akhir/library-app.webp)

Cuplikan Library App oleh Eslamalelwany.

### Mosaic · Dashboard

Perhatikan cara kartu statistik, grafik, dan tabel ditata. Buka di layar sempit dan lihat urutannya. Ambil pola yang cocok untuk dashboardmu, misalnya tiga kartu ringkasan di atas grafik.

[Demo Mosaic](https://mosaic.cruip.com/) · [Repo Mosaic](https://github.com/cruip/tailwind-dashboard-template)

![Dashboard Mosaic dengan kartu metrik penjualan dan beberapa grafik](./assets/referensi-tugas-akhir/mosaic-dashboard.webp)

Cuplikan Mosaic oleh Cruip.

## 3. Tech Stack

| Status | Cakupan |
|---|---|
| Wajib | React + JavaScript/JSX, Vite, Tailwind CSS, React Router DOM, Chart.js, `fetch()` bawaan browser, dan `localStorage`. |
| Opsional | Lucide React **atau** React Icons, `react-chartjs-2` sebagai pembungkus Chart.js, serta SweetAlert2 atau React Hot Toast bila diperlukan. Konsultasikan paket lain dengan mentor sebelum menambahkannya. |
| Di luar cakupan | TypeScript, Next.js, Redux, Zustand, TanStack Query, Firebase, Supabase, UI framework kompleks, backend sendiri, database eksternal, serta sistem login dan multi-user. |

Gunakan versi dan cara instalasi yang dipakai di kelas. Cek `package.json` setiap kali AI mengusulkan instalasi. Gunakan data fiktif dan API baca-saja tanpa API key. Simpan perubahan CRUD di browser menggunakan `localStorage`.

## 4. Halaman & Routing

Mulai dengan rute berikut. Kamu bisa menyesuaikan nama halaman dan URL dengan idemu. Pakai satu form untuk tambah dan edit, baik di halaman kelola maupun di modal.

| Halaman | Route contoh | Yang wajib terlihat saat diuji |
|---|---|---|
| Dashboard | `/` | Sambutan, ringkasan, minimal tiga kartu statistik, dan satu grafik Chart.js dari data proyek. |
| Explore / Directory | `/explore` | Daftar dinamis, pencarian nama/judul, dan satu filter kategori atau status. |
| Detail | `/explore/:id` | Informasi sesuai ID. ID yang tidak ditemukan mendapat pesan yang jelas. |
| Pengelolaan | `/manage` | Daftar data lokal serta aksi tambah, edit, dan hapus. |
| About | `/about` | Tujuan aplikasi dan informasi pembuat yang aman dibagikan. |
| Not Found | `*` | Pesan URL tidak ditemukan dan tautan untuk kembali. |

Gunakan React Router, beri tanda pada navigasi aktif, dan pastikan semua halaman bisa dipakai di layar ponsel dan desktop.

## 5. Fitur Wajib

| No. | Syarat | Bukti saat diperiksa |
|---|---|---|
| 1 | Dashboard dan statistik | Tiga angka ringkasan dan satu grafik sesuai isi data. Angka/grafik ikut berubah setelah data yang relevan diperbarui. |
| 2 | Daftar dinamis | Item dirender dengan `map()` dan ID stabil sebagai `key`. |
| 3 | Search | Ketik nama/judul dan lihat hasil berubah. |
| 4 | Filter | Pilih kategori/status dan lihat daftar yang sesuai. |
| 5 | Create | Masukkan data valid dan lihat item baru tampil. |
| 6 | Read | Buka daftar, lalu klik salah satu item untuk melihat detailnya. |
| 7 | Update | Edit item atau ubah statusnya. Perubahan tampil setelah disimpan. |
| 8 | Delete | Hapus item dengan konfirmasi sederhana, misalnya dialog bawaan browser. |
| 9 | Validasi form | Input wajib yang kosong atau tidak valid ditolak dengan pesan yang jelas. |
| 10 | API | Gunakan `fetch()` dan `useEffect`. Tampilkan status loading, hasil, dan pesan jika gagal. |
| 11 | Penyimpanan | Setelah tambah, edit, atau hapus, refresh halaman dan periksa hasilnya. |
| 12 | Custom hook | Buat minimal satu custom hook yang dipakai, misalnya `useLocalStorage`. |
| 13 | Routing | Coba navigasi aktif, detail dengan ID, dan URL yang tidak dikenal. |
| 14 | Responsif | Daftar, form, navbar dan grafik dapat digunakan di ponsel dan desktop. |
| 15 | Fitur unik | Tunjukkan satu fitur pilihanmu serta kegunaannya. |

> **Satu request API wajib.** Untuk Digital Library, coba tampilkan rekomendasi buku dari API di panel terpisah. Daftar koleksi, detail, CRUD, dan grafik tetap memakai data lokal. Cek respons HTTP dan pastikan pengguna masih bisa mengelola koleksi saat API gagal.

### API publik tanpa API key

Pilih satu API sesuai ide proyek. Buka contoh JSON, lihat field yang kamu perlukan, lalu coba request `GET` dengan `fetch()` dari aplikasi. Catat URL dan lokasi hasilnya di `DESIGN.md`.

- **DummyJSON Recipes** cocok untuk panel inspirasi memasak. Ambil nama, foto, dan jenis masakan dari `recipes`. [Dokumentasi DummyJSON Recipes](https://dummyjson.com/docs/recipes) · [Coba JSON · 3 resep](https://dummyjson.com/recipes?limit=3)
- **PokéAPI** cocok untuk katalog Pokémon. Mulai dari satu detail dan tampilkan nama, tipe, dan sprite. [Dokumentasi PokéAPI](https://pokeapi.co/v2) · [Coba JSON · Pikachu](https://pokeapi.co/api/v2/pokemon/pikachu)
- **Open-Meteo** cocok untuk kartu cuaca. Pakai koordinat tetap untuk mengambil suhu terkini dari `current.temperature_2m`. [Dokumentasi Open-Meteo](https://open-meteo.com/en/docs) · [Coba JSON · suhu Purworejo](https://api.open-meteo.com/v1/forecast?latitude=-7.71&longitude=110.01&current=temperature_2m)
- **Open Library** cocok untuk rekomendasi buku. Baca judul dan penulis dari hasil pencarian di `docs`. [Dokumentasi Open Library Search](https://openlibrary.org/dev/docs/api/search) · [Coba JSON · The Hobbit](https://openlibrary.org/search.json?title=the+hobbit&fields=key,title,author_name&limit=3)
- **JSONPlaceholder** cocok untuk Study Planner. Tampilkan `title` dan `completed` dari daftar tugas contoh. [Panduan JSONPlaceholder](https://jsonplaceholder.typicode.com/) · [Coba JSON · tugas pengguna 1](https://jsonplaceholder.typicode.com/todos?userId=1)

**OpenWeather** bisa dipelajari sebagai referensi tambahan. Endpoint Current Weather memerlukan API key, jadi gunakan Open-Meteo untuk proyek kelas bertema cuaca. [Dokumentasi OpenWeather Current Weather](https://openweathermap.org/api/current)

### Kualitas kode

- Gunakan functional components dan minimal lima komponen reusable di luar komponen halaman, misalnya `Navbar`, `ItemCard`, `ItemForm`, `SearchBar`, dan `StatCard`.
- Gunakan props, callback props, event handler, dan `useState`. Letakkan state bersama pada parent yang membutuhkannya, lalu kirim data dan callback ke child (*state lifting*).
- Terapkan controlled inputs dengan `value` dan `onChange`. Gunakan `filter()` untuk menyaring daftar dan `find()` untuk mencari detail yang sesuai.
- Gunakan conditional rendering untuk kondisi kosong, loading, error, atau pesan validasi. Perbarui array state tanpa mutasi langsung.
- Beri nama file, komponen, dan fungsi yang mudah dipahami. Hindari manipulasi DOM langsung pada fitur utama. Periksa console dan gunakan hanya data fiktif. Jangan memasukkan password, token, atau data pribadi ke repo, deploy, maupun prompt AI.

## 6. Rancang dulu dengan DESIGN.md

Sebelum buka editor, isi **project brief** di `DESIGN.md` pada root repo. Tentukan siapa penggunanya, seperti apa halamannya, dan siapa yang menyimpan state. Gunakan brief ini sebagai konteks saat bertanya ke AI. Perbarui saat keputusan proyekmu berubah.

### Referensi design system

Pilih satu referensi. Tulis tautannya di bagian **Sketsa tampilan**, lalu catat keputusan yang akan kamu terapkan dengan Tailwind CSS, misalnya warna tombol utama, jarak antarkartu, atau bentuk label kategori.

- **Atlassian Design System** cocok untuk dashboard dan alat pengelolaan. Lihat token warna, spasi, dan tipografi. [Atlassian Design · Foundations](https://atlassian.design/foundations)
- **Vercel Geist** cocok untuk dashboard dengan palet netral. Amati hierarki antara tombol utama dan sekunder. [Vercel Geist · Komponen Button](https://vercel.com/geist/button)
- **GitHub Primer** cocok untuk daftar, tabel, dan formulir. Amati penempatan aksi dan label status. [GitHub Primer · Product UI](https://primer.style/product/)
- **Google Material Design 3** cocok untuk katalog yang sering dibuka di ponsel. Lihat perbedaan tombol utama, tombol garis tepi, dan tombol teks. [Material Design 3 · Panduan tombol](https://m3.material.io/components/buttons/overview)

**Contoh Buku Resep.** Pilih tema **Dapur** atau **Atlassian** dari navigasi. Dapur memakai peran warna Material Design 3 dengan palet dan tipografi buku masak. Bandingkan bagaimana dua set token mengubah tombol, kartu, dan grafik pada dashboard yang sama. [Coba demo Buku Resep](https://andynur.github.io/coders-club/react-journey/sample-buku-resep/dist/) · [Buka DESIGN.md Buku Resep](./sample-buku-resep/DESIGN.md) · [Lihat screenshot Buku Resep](./sample-buku-resep/docs/dashboard.png)

### Template DESIGN.md

```markdown
# DESIGN — [Nama aplikasi]

## Masalah dan pengguna
- Masalah yang ingin saya selesaikan:
- Pengguna utama:
- Aksi utama pengguna:

## Fitur
- Fitur wajib yang akan saya buat:
- Fitur unik pilihan saya:
- Tambahan jika semua fitur wajib sudah lolos uji:

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| / | [ringkasan dan grafik] | [...] |
| /explore | [daftar, pencarian, filter] | [...] |
| /explore/:id | [detail] | [...] |
| /manage | [pengelolaan] | [...] |
| /about | [informasi] | [...] |
| * | [halaman tidak ditemukan] | [...] |

Alur utama: [mis. buka daftar → tambah buku → buka detail → edit → refresh].

## Sketsa tampilan
- Desktop: [posisi navigasi, kartu, daftar, form].
- Mobile: [urutan blok, susunan form dan tombol].
- Gaya: [warna utama, tipografi, referensi bila ada].
- Kondisi UI: [daftar kosong, input invalid, API loading/error].

## Model data
- Nama entitas utama:
- Field dan tipe data:
- Contoh satu item:
- Sumber data awal:
- Key localStorage:
- API baca-saja dan lokasi tampilannya:

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| [ItemForm] | [menerima input dan memvalidasi] | [item awal, onSave] |
| [...] | [...] | [...] |

- Pemilik state daftar:
- Setelah form disimpan:
- Hook yang dipakai:
- Angka ringkasan dan grafik dihitung dari:

## Kriteria selesai
- [ ] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [ ] Perubahan tetap ada setelah refresh.
- [ ] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [ ] Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
- [ ] Tampilan ponsel dan desktop sudah diuji.
```

**Contoh keputusan untuk Digital Library.** Data utamanya adalah buku dengan field `id`, `judul`, `genre`, `status`, dan `favorit`. `App` atau layout bersama memiliki state koleksi melalui `useLocalStorage`. `BookForm` memanggil `onSave`, lalu parent memperbarui koleksi. Dashboard menghitung total buku, sedang dibaca, dan selesai. Grafik menampilkan jumlah buku per genre. Tombol favorit menjadi fitur unik.

### Contoh struktur proyek

```text
src/
  components/    Komponen yang dipakai ulang
  pages/         Halaman sesuai route
  hooks/         Custom hook
  data/          Data awal fiktif
  App.jsx        Routing dan state bersama bila diperlukan
  main.jsx       Entry point
  index.css      Tailwind dan CSS tambahan
DESIGN.md
README.md
AI-LOG.md
```

## 7. Vibe Coding dengan AI

Mulai dari satu fitur yang bisa kamu uji. Misalnya, buat edit buku sampai jalan sebelum meminta AI membantu menambahkan filter.

1. **Tentukan target kecil.** Minta satu fitur atau satu perbaikan. Contoh, “Bantu saya menyimpan hasil edit buku melalui callback form.”
2. **Kirim konteks yang relevan.** Sertakan bagian `DESIGN.md`, file yang terlibat, versi paket jika relevan, dan pesan error persis jika ada.
3. **Jelaskan hasil yang diharapkan.** Contoh, “Judul kosong ditolak. Judul valid mengubah item lama dengan ID yang sama.”
4. **Minta perubahan terbatas.** Minta AI menyebutkan file yang akan diubah, menjelaskan aliran data, dan memberi langkah uji.
5. **Jalankan, cek, dan catat.** Uji sendiri sebelum lanjut. Simpan checkpoint lewat commit setelah satu tahap stabil.

### Setup AI agent dengan akses gratis

Harness adalah alat yang menghubungkan model dengan file proyek, editor, dan terminal. Untuk tugas ini, mulai dengan satu alat yang tersedia dan satu fitur yang bisa diuji.

**Chat AI di browser.** Jika aksesmu hanya ke chat, tempel bagian yang relevan dari `DESIGN.md` dan file yang sedang dikerjakan. Minta perubahan per file, terapkan sendiri, lalu jalankan pengujian di terminal dan browser.

**VS Code + GitHub Copilot Free.** Buka folder proyek React, ikuti setup Copilot, lalu masuk dengan akun GitHub. Mulai dari chat untuk meninjau rencana. Gunakan aksi edit jika tersedia pada akunmu, lalu baca diff sebelum menerima perubahan. [Setup Copilot di VS Code](https://code.visualstudio.com/docs/setup/copilot) · [Fitur dan batas paket Copilot](https://docs.github.com/en/copilot/get-started/plans)

**VS Code + Cline.** Jika ingin mencoba agent dengan mode rencana dan eksekusi, pasang Cline lalu ikuti panduan Free Models. Mulai dengan **Plan** dan pindah ke **Act** setelah rencananya sesuai. Periksa setiap permintaan perubahan file atau perintah terminal. Ketersediaan model dan kuota bisa berubah. [Memasang Cline](https://docs.cline.bot/getting-started/installing-cline) · [Panduan Cline Free Models](https://docs.cline.bot/getting-started/free-models)

### Beri agent aturan proyek dan cara mengecek hasil

Buat `AGENTS.md` di folder proyek jika alatmu mendukungnya. Untuk chat tanpa akses file, tempel aturan di awal sesi saat perlu. Simpan rancangan produk di `DESIGN.md`, lalu gunakan aturan ini untuk membatasi cara kerja AI.

```markdown
# AGENTS.md

- Baca DESIGN.md dan package.json. Gunakan stack dan versi yang ada.
- Kerjakan satu fitur kecil. Usulkan rencana dan file yang perlu diubah,
  lalu tunggu persetujuan sebelum mengedit.
- Pertahankan data dan fitur yang sudah berfungsi. Minta izin sebelum
  menambah paket atau mengubah konfigurasi.
- Setelah edit, tunjukkan diff dan cara menguji alur normal serta kasus gagal.
- Jalankan npm run build bila terminal tersedia. Catat hasil aktual dan
  sebutkan pengujian browser yang masih perlu dilakukan.
```

[Panduan AGENTS.md](https://agents.md/) · [Instruksi proyek di VS Code](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference) · [Panduan context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

**Cara memilih harness.** Coba tugas kecil yang sama di alat yang tersedia. Contoh, buat tombol reset yang mengosongkan kata kunci, mengembalikan filter kategori dan favorit, lalu menampilkan seluruh daftar. Beri file dan kriteria uji yang sama. Pilih yang menghasilkan diff paling mudah kamu pahami, mengikuti batas file, dan lulus uji di browser. Jika jawaban berulang kali meleset, persempit tugas dan sertakan error persis atau contoh input/hasil.

**Cek hasil sendiri.** Baca perubahan dengan `git diff`, jalankan `npm run build`, lalu coba alur normal dan kasus gagal. Gunakan tab Network untuk memeriksa request dan React DevTools untuk melihat props serta state. Simpan checkpoint yang sudah lulus dan catat hasilnya di `AI-LOG.md`. [Chrome DevTools · Network](https://developer.chrome.com/docs/devtools/network/) · [React Developer Tools](https://react.dev/learn/react-developer-tools)

Saat kuota habis, simpan checkpoint kerja terakhir yang stabil. Catat file yang sedang dikerjakan, hasil uji, dan langkah berikutnya di `AI-LOG.md` supaya sesi baru bisa dimulai dengan konteks singkat.

### Master Prompt

Isi bagian dalam kurung siku. Tempel prompt berikut dan `DESIGN.md` ke asisten AI yang kamu pilih.

```text
Bertindaklah sebagai tutor React untuk siswa pemula. Saya punya waktu
1–3 hari untuk membuat [nama aplikasi] bagi [pengguna]. Masalah yang
diselesaikan adalah [masalah]. Data utama [entitas]. Fitur unik [fitur].
Saya sertakan DESIGN.md dan, bila sudah ada, package.json serta file terkait.

Gunakan React, JavaScript/JSX, Vite, Tailwind CSS, React Router DOM,
Chart.js, native fetch() dan localStorage. Ikuti versi paket project.
Hindari TypeScript, Next.js, state library eksternal, UI framework kompleks,
backend dan database eksternal. Usulkan paket tambahan hanya jika diperlukan
dan tunggu keputusan saya sebelum menggunakannya.

Standar aplikasi:
- Dashboard dengan tiga kartu statistik dan satu grafik dari data proyek.
- Explore dengan daftar, pencarian dan filter, serta detail lewat route :id.
- Halaman kelola dengan CRUD lokal, controlled form dan validasi.
- About, navigasi aktif dan Not Found. Tampilan responsif.
- Minimal lima komponen reusable di luar halaman. Gunakan props,
  callback props, state lifting, useState, conditional rendering,
  dan map() dengan key stabil.
- Satu fetch baca-saja dengan useEffect, loading, hasil dan error.
  Simpan CRUD dengan localStorage lewat custom hook.
- Satu fitur unik pilihan saya, README, kode sumber di GitHub,
  demo di Vercel atau Netlify, slide deck, dan rekaman di Jam.dev.

Mulai dengan meninjau DESIGN.md. Berikan urutan milestone, model data,
rute, pemilik state, komponen dan kriteria uji. Jika ada keputusan penting
yang belum jelas, tanyakan secara singkat. Tunggu saya memilih milestone
sebelum menulis kode.

Saat mengerjakan milestone, sebutkan file yang berubah dan alasannya.
Berikan perubahan secukupnya dan jelaskan bagaimana data mengalir.
Sertakan langkah uji kasus normal dan kasus gagal. Jika saya melaporkan
error, bantu saya memahami penyebabnya sebelum memberi perbaikan.
Jangan mengubah fitur lain atau menambahkan paket tanpa izin saya.
```

### Prompt lanjutan per tahap

Salin prompt yang sesuai dan ganti bagian dalam kurung siku.

**1. Rancang sebelum coding**

```text
Tinjau DESIGN.md saya. Petakan syarat wajib ke halaman, komponen, dan state.
Gunakan satu entitas utama. Tunjukkan bagian rancangan yang terlalu besar
untuk dikerjakan dalam 1–3 hari. Beri saya tiga checkpoint yang dapat diuji.
Untuk tahap ini cukup beri rencana dan sketsa teks.
```

**2. Kerjakan satu fitur**

```text
Bantu saya membuat [fitur] pada [file]. Berikut kode dan rancangan saya.
Input: [contoh input]. Hasil: [perilaku yang harus terjadi].
Kasus gagal: [contoh]. Pertahankan struktur proyek.
Tunjukkan perubahan per file, jelaskan props/state yang berpindah,
dan beri dua langkah uji manual.
```

**3. Debug error**

```text
Saat saya [langkah 1, 2, 3], seharusnya [hasil yang diharapkan].
Yang terjadi: [hasil aktual]. Pesan console: [salin pesan persis].
Kode terkait: [tempel bagian yang relevan]. Saya sudah mencoba [upaya].
Bantu saya memeriksa kemungkinan penyebab dari bukti ini, lalu beri
perbaikan terkecil dan cara memverifikasi hasilnya.
```

**4. Review uji dan latihan presentasi**

```text
Periksa kode dan checklist saya. Tunjukkan syarat wajib yang belum terbukti,
file yang perlu saya lihat, dan cara menguji kasusnya. Tandai hal yang belum
bisa kamu verifikasi. Setelah itu, beri satu pertanyaan tentang state lifting
dan satu latihan modifikasi kecil. Tunggu jawaban saya sebelum memberi solusi.
```

### Aturan menggunakan AI

AI boleh dipakai untuk brainstorming, menjelaskan konsep dan error, memberi petunjuk debugging, membaca dokumentasi, dan meninjau kode. Pembuatan komponen utuh, refactor beberapa file sekaligus, atau pembuatan struktur proyek mengikuti arahan mentor. Pahami, uji, dan sesuaikan kode sebelum mengumpulkan. Coba latihan sendiri sebelum meminta solusi. Hindari mengirim data pribadi, password, token, atau kredensial ke AI.

## 8. Project Workflow

| Waktu | Prioritas | Checkpoint |
|---|---|---|
| Hari 1 | Isi `DESIGN.md`, setup Vite, rancang halaman dan rute, buat daftar serta CRUD lokal. | Tambah, lihat, edit, dan hapus satu item dari antarmuka. |
| Hari 2 | Tambahkan search/filter, detail, hook penyimpanan, API, grafik, responsivitas, dan fitur unik. | Refresh mempertahankan perubahan. Coba kondisi gagal API dan input invalid. |
| Hari 3 | Uji, perbaiki bug, lengkapi README, jalankan build, deploy, dan latihan demo. | URL produksi bisa dibuka dan alur demo berjalan dari awal sampai akhir. |

Jika mengerjakan dalam satu hari, gunakan tiga checkpoint yang sama dalam tiga blok waktu. Gunakan satu entitas sederhana, pakai ulang form tambah/edit, dan tunda tambahan setelah fitur unik sampai semua syarat wajib lolos.

## 9. Self-Assessment

Coba sendiri alur berikut. Centang setelah kamu melihat hasilnya di browser.

- [ ] Isi form dengan data valid. Item baru tampil dan dapat dibuka di halaman detail.
- [ ] Kirim input kosong atau tidak valid. Aplikasi menampilkan pesan dan tidak menyimpan perubahan.
- [ ] Edit dan hapus satu item. Periksa juga bahwa membatalkan konfirmasi hapus mempertahankan item.
- [ ] Coba search dan filter sendiri-sendiri dan bersama. Periksa pesan saat hasilnya kosong.
- [ ] Refresh setelah perubahan CRUD. Periksa daftar, kartu statistik, dan grafik.
- [ ] Uji API saat normal dan saat request gagal. Periksa pesan loading/error dan fungsi CRUD lokal.
- [ ] Buka langsung URL detail dan refresh pada URL produksi. Jika browser mendapat 404 dari server, cek konfigurasi fallback hosting ke `index.html` sesuai Bab 12.
- [ ] Buka rute yang tidak tersedia dan ID yang tidak ada. Pastikan pengguna bisa kembali.
- [ ] Coba layar ponsel dan desktop, periksa console, lalu jalankan `npm run build` dan `npm run preview`.
- [ ] Deploy ke Vercel atau Netlify dengan build command `npm run build` dan output `dist`. Buka URL produksi dari browser baru dan uji kembali alur utama.
- [ ] Pastikan repo GitHub berisi kode sumber versi demo dan dapat dibuka oleh mentor. Cantumkan URL demo di README.
- [ ] Siapkan slide deck proyek, rekam presentasi individu lewat Jam.dev, lalu pastikan mentor bisa membuka slide dan memutar rekamannya.

## 10. Deliverables

**Wajib kumpulkan repo GitHub, URL demo Vercel atau Netlify, slide deck proyek, dan tautan rekaman Jam.dev.** Setiap santri menyiapkan slide deck dan merekam presentasinya sendiri. Pastikan semua berkas dan tautan bisa dibuka oleh mentor.

1. Push kode sumber ke GitHub, termasuk folder `src/`, `package.json`, lockfile, dan dokumen proyek.
2. Impor repo GitHub ke Vercel atau Netlify. Pilih direktori proyek React, gunakan build command `npm run build` dan output directory `dist`.
3. Buka URL produksi dari jendela privat. Uji alur utama dan refresh halaman detail, lalu cantumkan tautan demo di README.

[Ikuti Bab 12 · Deployment & Demo Day](https://andynur.github.io/coders-club/react-journey/#/bab-12)

Masukkan berkas berikut di repo.

| Berkas | Isi minimum |
|---|---|
| `README.md` | Nama dan ringkasan aplikasi, fitur utama, tech stack, cara menjalankan, screenshot tampilan utama, dan tautan demo. |
| `DESIGN.md` | Project brief, masalah/pengguna, cakupan, rute, sketsa, model data, dan aliran state. |
| `AI-LOG.md` | Minimal tiga prompt yang benar-benar dipakai, hasilnya, masalah/temuan, perubahan yang kamu buat, dan cara mengujinya. |
| Slide deck proyek | Sertakan file slide atau tautannya. Cantumkan slide dan tautan rekaman Jam.dev di README. |
| Checklist self-assessment | Salin checklist uji ke README atau berkas terpisah. Centang yang sudah kamu buktikan dan tandai bagian yang masih perlu diperbaiki. |

### Template ringkas `README.md`

```markdown
# [Nama aplikasi]
[Masalah yang diselesaikan dan siapa penggunanya.]

## Fitur
- [Fitur utama dan fitur unik]

## Tech stack
[Daftar paket dan teknologi yang benar-benar dipakai]

## Cara menjalankan
1. Clone repo.
2. Jalankan npm install.
3. Jalankan npm run dev.
4. Untuk cek production build, jalankan npm run build lalu npm run preview.

## Screenshot dan demo
![Tampilan utama aplikasi](docs/screenshot.png)
[Demo online](URL-DEPLOY)
[Slide deck proyek](URL-ATAU-PATH-SLIDE)
[Rekaman presentasi](URL-JAM)

## Dokumen
- [Rancangan proyek](DESIGN.md)
- [Catatan penggunaan AI](AI-LOG.md)

## Self-assessment
[Salin checklist uji dan isi hasilnya.]
```

### Template ringkas `AI-LOG.md`

```markdown
# Catatan penggunaan AI
| Tahap | Prompt yang saya pakai | Hasil / masalah | Perubahan saya | Cara saya menguji |
|---|---|---|---|---|
| 1. [...] | [...] | [...] | [...] | [...] |
| 2. [...] | [...] | [...] | [...] | [...] |
| 3. [...] | [...] | [...] | [...] | [...] |
```

## 11. Demo Day & Penilaian

**Presentasi individu via Jam.dev · 4–5 menit.** Awali dengan slide deck, lalu buka aplikasi yang sudah di-deploy untuk menunjukkan alur utama dan fitur unik. Tunjukkan aliran data dari controlled form ke callback, state bersama, dan `localStorage`. Ceritakan satu bantuan dari AI dan cara kamu mengujinya.

Isi slide dengan nama proyek, masalah dan pengguna, fitur utama, aliran data, serta hasil uji atau pelajaran dari proyek. Putar kembali rekaman untuk memeriksa gambar dan suara sebelum membagikan tautannya ke mentor. [Jam.dev · Rekam presentasi](https://jam.dev/) · [Jam.dev · Batas durasi rekaman](https://jam.dev/pricing)

**Live modification · 5–10 menit.** Setelah presentasi, mentor akan memilih satu perubahan kecil. Kamu boleh membuka kode dan handbook. Kerjakan tanpa AI, lalu tunjukkan file yang kamu ubah dan hasil ujinya. Untuk latihan, coba tambahkan pesan daftar kosong, tombol reset filter, validasi panjang judul, atau pengurutan alfabetis.

| Aspek | Bobot | Yang diperiksa |
|---|---:|---|
| Fitur wajib | 30% | Fungsi dan hasil uji aplikasi. |
| Pemahaman React | 30% | Penjelasan komponen, props, state, events, CRUD, routing, dan penyimpanan. |
| Live modification | 15% | Menemukan kode, mengubah perilaku, dan menguji hasilnya. |
| Kualitas kode | 10% | Struktur, penamaan, komponen reusable, dan pembaruan state. |
| UI/UX dan responsivitas | 10% | Ponsel dan desktop, keterbacaan, pesan kondisi khusus, serta kemudahan penggunaan. |
| Dokumentasi dan deploy | 5% | Repo, berkas pengumpulan, demo online, slide deck, dan rekaman Jam.dev. |
| **Total** | **100%** | **Nilai internal tugas akhir.** |

Final Project & Presentation berbobot 25% dari nilai kelas. Aplikasi sederhana bisa mendapat nilai penuh dengan memenuhi rubrik tugas.

[Assessment & Grading](https://andynur.github.io/coders-club/react-journey/#/asesmen)
