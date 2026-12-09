# Catatan penggunaan AI — Buku Resep

## Permintaan yang digunakan

> buatkan saya 1 sample projek di folder baru untuk demo ke siswa mengikuti sample prompt yg ada di [Panduan-Tugas-Akhir-React-Vibe-Coding.md](../Panduan-Tugas-Akhir-React-Vibe-Coding.md), untuk design system saya akan pake atlassian design, untuk api pake [https://dummyjson.com/docs/recipes](https://dummyjson.com/docs/recipes)

Dari permintaan tersebut, Codex mengisi brief, membuat aplikasi, dan menyiapkan demo lokal. Pilihan contoh adalah satu entitas resep dengan fitur favorit. Koleksi lokal dapat dipakai saat panel Inspirasi mengalami kegagalan API. Hasil uji dicatat di README.

## Contoh Master Prompt yang bisa dipakai siswa

```text
Bertindaklah sebagai tutor React untuk siswa pemula. Saya punya waktu
1–3 hari untuk membuat Buku Resep bagi siswa yang belajar masak.
Masalahnya adalah resep yang sudah dicoba sulit ditemukan lagi.
Data utama adalah resep. Fitur uniknya adalah penanda favorit.

Baca DESIGN.md dan package.json. Gunakan React, JavaScript/JSX, Vite,
Tailwind CSS, React Router DOM, Chart.js, fetch() dan localStorage.
Pakai fondasi Atlassian Design System untuk warna, spacing, dan pola
komponen. Gunakan GET /recipes dari DummyJSON untuk panel inspirasi.
Hindari backend, TypeScript, state library, dan penambahan paket tanpa izin.

Buat rencana milestone untuk dashboard dan grafik, jelajah dan detail,
CRUD lokal dengan satu controlled form, navigasi, status request, serta
uji build. Petakan setiap tahap ke rute, pemilik state, dan komponen.
Tunggu saya memilih tahap sebelum menulis kode. Setelah satu tahap
selesai, jelaskan aliran data dan langkah uji normal serta kasus gagal.
```

## Contoh tiga prompt lanjutan

Gunakan tabel ini sebagai bahan latihan. Catat prompt dan hasil dari sesi siswa sendiri saat mengerjakan proyeknya.

| Tahap | Contoh prompt untuk siswa | Keputusan atau hasil pada demo | Cara memeriksa |
|---|---|---|---|
| Rancang | “Tinjau DESIGN.md Buku Resep. Petakan syarat wajib ke rute dan state. Beri tiga checkpoint yang dapat diuji.” | `App` memiliki koleksi. Dashboard, Jelajahi, Detail, dan Kelola menerima data dari state tersebut. | Ikuti rute pada tabel di DESIGN.md. |
| Kerjakan satu fitur | “Bantu saya memakai RecipeForm untuk tambah dan edit. Nama kosong dan durasi pecahan harus ditolak. Simpan edit dengan ID lama.” | Form mengirim draft valid melalui `onSave`. Parent mengganti resep yang ID-nya cocok. | Simpan input kosong dan durasi 1,5. Edit resep valid, refresh, lalu buka URL detail awal. |
| Uji kegagalan | “Panel Inspirasi perlu menampilkan pesan saat GET /recipes mendapat HTTP 503. Bagaimana saya membuktikan bahwa CRUD tetap bisa dipakai?” | Status rekomendasi berada di komponen fetch. Koleksi memakai hook penyimpanan di `App`. | Blokir request, tambah resep, refresh, lepaskan blokir, lalu coba lagi. |

## Aset hero portofolio

Foto hero dibuat dengan alat ImageGen bawaan. Aset akhir ada di [nasi-goreng-hero.webp](src/assets/nasi-goreng-hero.webp).

> Photorealistic editorial food photography for the hero banner of an Indonesian personal recipe organizer. Wide landscape composition. A large warm ivory handmade ceramic plate of nasi goreng kampung with a crisp-edged sunny-side-up egg, saturated red chili, cucumber slices and lime, on a dark slate-blue table. Top-down with slight angle. Place the plate slightly right of center in the right two-thirds, leave the left third empty dark navy table with naturally dark shadows to fade into a navy web background. A few subtle scallion pieces, no props crowding the plate. Soft directional daylight, rich but natural colors, high-end cookbook photography, appetizing, clear detail. No text, logos, borders or watermarks.

## Foto koleksi

ImageGen membuat lima foto hidangan contoh dan satu foto suasana dapur dalam satu lembar 3 × 2. Prompt menetapkan subjek tiap panel di tengah, pencahayaan alami, dan gaya fotografi buku masak. Panel diekspor ke WebP terpisah, bersama crop foto hero untuk sampul nasi goreng. [Aset foto koleksi](src/assets/recipes/)
