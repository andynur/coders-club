# BAB 5 — Forms & Controlled Inputs

## Student Registration Form

Bahan referensi guru untuk mengajar siswa. Materi ini mengembangkan BAB 5 di React Journey: controlled input, `onChange`, `onSubmit`, `preventDefault()`, validasi, dan feedback setelah data berhasil dikirim.

## Tujuan pembelajaran

Pada akhir pembelajaran, siswa dapat:

- Menjelaskan hubungan antara input dan React state.
- Membuat input teks, pilihan kelas, pilihan bahasa, dan textarea.
- Menangani perubahan nilai dengan `onChange`.
- Mencegah reload halaman saat submit menggunakan `event.preventDefault()`.
- Memvalidasi data serta menampilkan pesan error.
- Menampilkan ringkasan data siswa dan mereset form.

## Gambaran aplikasi

Aplikasi menerima lima data: nama lengkap, kelas, email, bahasa pemrograman favorit, dan motivasi belajar coding. Semua field wajib diisi. Nama minimal tiga karakter dan email harus memiliki format yang wajar. Setelah valid, data ditampilkan sebagai kartu konfirmasi. Tombol Reset mengosongkan form dan hasil sebelumnya.

> Contoh ini menyimpan data hanya di state browser. Data tidak dikirim ke server dan akan hilang saat halaman dimuat ulang.

## Persiapan proyek

Materi ini melanjutkan proyek `hsi-react-app` yang sudah digunakan di kelas. Buka proyek tersebut, lalu jalankan:

```bash
cd /Users/mac/Dev/HSI/hsi-react-app
npm run dev
```

Pada proyek ini, `App.jsx` sudah menampilkan hero, sapaan, `StudentList`, dan `StudentForm`. Kita mengembangkan `src/components/StudentForm.jsx` yang semula hanya memiliki satu input nama menjadi form pendaftaran lengkap. Tambahkan `StudentForm.css` di folder yang sama.

```text
src/
├── assets/
├── components/
│   ├── StudentList.jsx
│   ├── StudentForm.jsx      # Kembangkan form satu input di sini
│   ├── StudentForm.css      # Tambahkan style khusus form
│   └── ...                  # Komponen pelajaran sebelumnya
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

`StudentForm.jsx` mengimpor `./StudentForm.css`. `App.jsx` tetap menggunakan `./components/StudentForm` dan menampilkannya setelah `<StudentList />`. Berikut contoh integrasi lengkap sesuai konteks proyek kelas.

## Kode lengkap

### `src/main.jsx`

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### `src/App.jsx`

```jsx
import heroImg from "./assets/hero.png";
import viteLogo from "./assets/vite.svg";
import hsiLogo from "./assets/hsi-logo.jpg";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import "./App.css";

function App() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={hsiLogo} className="framework" alt="HSI BS logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Assalamu'alaikum! 👋</h1>
          <h2>Welcome to HSI-BS React Class</h2>
          <p>My first React application.</p>
        </div>
        {/* call components */}
        <StudentList />
        <StudentForm />
      </section>

      <section id="spacer"></section>
      <section id="spacer"></section>
      <section id="spacer"></section>
    </>
  );
}

export default App;
```

### `src/components/StudentForm.jsx`

```jsx
import { useState } from "react";
import "./StudentForm.css";

const INITIAL_FORM = {
  fullName: "",
  grade: "",
  email: "",
  language: "",
  motivation: "",
};

function validateForm(form) {
  const errors = {};

  if (!form.fullName.trim()) errors.fullName = "Nama wajib diisi.";
  else if (form.fullName.trim().length < 3) errors.fullName = "Nama minimal tiga karakter.";

  if (!form.grade) errors.grade = "Silakan pilih kelas.";

  if (!form.email.trim()) errors.email = "Email wajib diisi.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Masukkan alamat email dengan format yang benar.";
  }

  if (!form.language) errors.language = "Silakan pilih bahasa pemrograman.";
  if (!form.motivation.trim()) errors.motivation = "Motivasi wajib diisi.";

  return errors;
}

function StudentField({ id, label, error, children }) {
  return (
    <div className="student-form__field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="student-form__error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

function RegistrationResult({ student }) {
  return (
    <section className="student-form__result" aria-labelledby="student-result-title">
      <p className="student-form__success">✓ Pendaftaran berhasil</p>
      <h2 id="student-result-title">Data siswa</h2>
      <dl className="student-form__data">
        <div><dt>Nama</dt><dd>{student.fullName}</dd></div>
        <div><dt>Kelas</dt><dd>{student.grade}</dd></div>
        <div><dt>Email</dt><dd>{student.email}</dd></div>
        <div><dt>Bahasa favorit</dt><dd>{student.language}</dd></div>
        <div><dt>Motivasi</dt><dd>{student.motivation}</dd></div>
      </dl>
    </section>
  );
}

export default function StudentForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedStudent, setSubmittedStudent] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: "" }));
    setSubmittedStudent(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedStudent(null);
      return;
    }

    setSubmittedStudent({
      ...form,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      motivation: form.motivation.trim(),
    });
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedStudent(null);
  }

  return (
    <section className="student-form" aria-labelledby="student-form-title">
      <header className="student-form__header">
        <div>
          <p className="student-form__eyebrow">React Journey · BAB 5</p>
          <h1 id="student-form-title">Student Registration Form</h1>
        </div>
        <span className="student-form__live"><span aria-hidden="true" /> Live</span>
      </header>

      <div className="student-form__content">
        <form className="student-form__fields" onSubmit={handleSubmit} noValidate>
          <StudentField id="fullName" label="Full Name" error={errors.fullName}>
            <input id="fullName" name="fullName" type="text" autoComplete="name"
              placeholder="mis. Ahmad Fauzan" value={form.fullName} onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined} />
          </StudentField>

          <StudentField id="grade" label="Class" error={errors.grade}>
            <select id="grade" name="grade" value={form.grade} onChange={handleChange}
              aria-invalid={Boolean(errors.grade)}
              aria-describedby={errors.grade ? "grade-error" : undefined}>
              <option value="">— Pilih kelas —</option>
              <option value="X">X</option>
              <option value="XI">XI</option>
              <option value="XII">XII</option>
            </select>
          </StudentField>

          <StudentField id="email" label="Email" error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email"
              placeholder="nama@email.com" value={form.email} onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined} />
          </StudentField>

          <StudentField id="language" label="Favorite Programming Language" error={errors.language}>
            <select id="language" name="language" value={form.language} onChange={handleChange}
              aria-invalid={Boolean(errors.language)}
              aria-describedby={errors.language ? "language-error" : undefined}>
              <option value="">— Pilih bahasa —</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Python">Python</option>
              <option value="PHP">PHP</option>
              <option value="Dart">Dart</option>
              <option value="Go">Go</option>
            </select>
          </StudentField>

          <StudentField id="motivation" label="Motivation to Learn Coding" error={errors.motivation}>
            <textarea id="motivation" name="motivation" rows="4"
              placeholder="Kenapa ingin belajar coding?" value={form.motivation}
              onChange={handleChange} aria-invalid={Boolean(errors.motivation)}
              aria-describedby={errors.motivation ? "motivation-error" : undefined} />
          </StudentField>

          <div className="student-form__actions">
            <button className="student-form__button student-form__button--primary" type="submit">
              ✓ Submit
            </button>
            <button className="student-form__button student-form__button--secondary"
              type="button" onClick={handleReset}>
              ↺ Reset
            </button>
          </div>
        </form>

        <aside className="student-form__side" aria-label="Status form">
          <section className="student-form__state" aria-live="polite">
            <h2>Controlled state (live)</h2>
            <pre>{Object.entries(form).map(([key, value]) =>
              `${key}: ${JSON.stringify(value)}`,
            ).join("\n")}</pre>
          </section>
          {submittedStudent ? (
            <RegistrationResult student={submittedStudent} />
          ) : (
            <p className="student-form__hint">Isi form, lalu tekan Submit untuk melihat kartu pendaftaran.</p>
          )}
        </aside>
      </div>
    </section>
  );
}
```

### `src/components/StudentForm.css`

```css
.student-form {
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #292b30;
  background: #fff;
  border: 1px solid #e7e5e1;
  border-radius: 22px;
  box-shadow: 0 3px 10px #2424240c;
  color-scheme: light;
  text-align: left;
  width: 100%;
  min-width: 0;
  margin: 12px 0;
  max-width: 1080px;
  overflow: hidden;
}
.student-form *, .student-form *::before, .student-form *::after { box-sizing: border-box; }
.student-form h1, .student-form h2, .student-form p { margin-top: 0; }
.student-form h1, .student-form h2 { color: #292b30; letter-spacing: normal; }
.student-form__header { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 22px 28px; background: #f7f6f4; border-bottom: 1px solid #e7e5e1; }
.student-form__eyebrow { margin-bottom: 5px; color: #77736d; font-size: .78rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.student-form__header h1 { margin-bottom: 0; font-size: clamp(1.35rem, 3vw, 1.8rem); }
.student-form__live { display: flex; align-items: center; gap: 8px; color: #20864b; font-weight: 700; }
.student-form__live span { width: 10px; height: 10px; background: #259653; border-radius: 50%; }
.student-form__content { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, .9fr); gap: 28px; padding: 28px; }
.student-form__fields { display: grid; align-content: start; gap: 20px; }
.student-form__field { display: grid; gap: 8px; }
.student-form__field label { color: #55545a; font-weight: 650; }
.student-form__field input, .student-form__field select, .student-form__field textarea { width: 100%; min-height: 48px; padding: 11px 14px; color: #292b30; background: #fff; border: 1px solid #d8d6d1; border-radius: 9px; font: inherit; outline: none; }
.student-form__field textarea { min-height: 104px; resize: vertical; }
.student-form__field input:focus, .student-form__field select:focus, .student-form__field textarea:focus { border-color: #2864e8; box-shadow: 0 0 0 3px #2864e826; }
.student-form__field [aria-invalid="true"] { border-color: #c33434; }
.student-form__error { margin: 0; color: #b42318; font-size: .9rem; }
.student-form__actions { display: flex; flex-wrap: wrap; gap: 10px; }
.student-form__button { min-height: 44px; padding: 9px 16px; border: 1px solid transparent; border-radius: 9px; font: inherit; font-weight: 700; cursor: pointer; }
.student-form__button:focus-visible { outline: 3px solid #2864e866; outline-offset: 2px; }
.student-form__button--primary { color: #fff; background: #2864e8; }
.student-form__button--primary:hover { background: #1e50c4; }
.student-form__button--secondary { color: #333; background: #fff; border-color: #d8d6d1; }
.student-form__button--secondary:hover { background: #f5f4f1; }
.student-form__side { display: grid; align-content: start; gap: 16px; }
.student-form__state, .student-form__result { padding: 20px; background: #f7f6f4; border: 1px solid #e7e5e1; border-radius: 14px; }
.student-form__state h2 { margin-bottom: 12px; color: #77736d; font-size: .9rem; letter-spacing: .07em; text-transform: uppercase; }
.student-form__state pre { overflow-wrap: anywhere; margin: 0; color: #35446a; font: 500 .94rem/1.8 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre-wrap; }
.student-form__hint { margin: 0; color: #6a6870; line-height: 1.6; }
.student-form__result { background: #f2f8f3; border-color: #d5e9d9; }
.student-form__success { margin-bottom: 8px; color: #20864b; font-weight: 750; }
.student-form__result h2 { margin-bottom: 14px; font-size: 1.15rem; }
.student-form__data { display: grid; gap: 12px; margin: 0; }
.student-form__data div { display: grid; gap: 3px; }
.student-form__data dt { color: #66636a; font-size: .82rem; font-weight: 650; }
.student-form__data dd { overflow-wrap: anywhere; margin: 0; line-height: 1.5; }

@media (max-width: 760px) {
  .student-form { margin: 12px 0; }
  .student-form__header, .student-form__content { padding: 18px; }
  .student-form__content { grid-template-columns: 1fr; gap: 24px; }
}
```

### Mengapa CSS form perlu selector khusus?

Proyek kelas sudah memiliki `index.css` untuk tema, judul, dan layout `#root`, serta `App.css` untuk hero dan komponen sebelumnya. Root aplikasi memiliki teks rata tengah dan tema gelap otomatis. Karena itu, `.student-form` mengatur `text-align: left`, lebar, dan `color-scheme: light` untuk area form, serta warna judulnya sendiri. Aturan ini menjaga form tetap terbaca dalam tema proyek.

Semua style form memakai class berawalan `student-form`. `font: inherit` hanya diberikan pada input, select, textarea, dan tombol milik form tersebut. Komponen kecil `StudentField` dan `RegistrationResult` tetap berada di file `StudentForm.jsx`; nama `RegistrationResult` membedakannya dari `StudentCard.jsx` yang sudah ada dari pelajaran sebelumnya.

## Alur mengajar yang disarankan

Durasi: sekitar 90 menit. Sesuaikan dengan kemampuan kelas.

| Waktu | Kegiatan guru dan siswa | Fokus |
|---|---|---|
| 0–10 menit | Tunjukkan form pada screenshot. Minta siswa menyebutkan data apa yang harus ditampung dan apa yang terjadi ketika Submit ditekan. | Menghubungkan UI dengan kebutuhan data. |
| 10–20 menit | Bahas `useState`, objek `INITIAL_FORM`, serta konsep controlled input. Tunjukkan nilai `value` pada input dan state live di panel kanan. | State sebagai sumber nilai input. |
| 20–40 menit | Ketik bersama satu field. Telusuri siklus `onChange` → `event.target.name/value` → `setForm` → render ulang → `value`. | Event dan pembaruan state. |
| 40–55 menit | Bahas `onSubmit`, `preventDefault()`, fungsi validasi, dan pesan error. Minta siswa mencoba submit saat form kosong. | Submit dan validasi. |
| 55–70 menit | Isi data valid, amati kartu hasil, ubah data, lalu tekan Reset. | Feedback sukses dan reset state. |
| 70–85 menit | Siswa mengerjakan tantangan pengembangan secara berpasangan atau mandiri. | Transfer konsep. |
| 85–90 menit | Minta siswa menjelaskan satu bagian kode dan lakukan refleksi singkat. | Cek pemahaman. |

## Penjelasan konsep untuk disampaikan

### 1. Controlled input

Pada input controlled, nilai yang tampil berasal dari state React. Contoh:

```jsx
<input name="fullName" value={form.fullName} onChange={handleChange} />
```

`value` menghubungkan input ke state. `onChange` mengirim perubahan dari siswa kembali ke state. Jika salah satu bagian hilang, input tidak bekerja seperti yang diharapkan.

Analogi BAB 5: sekretaris kelas mencatat setiap perubahan di buku notulen. Tampilan input adalah papan yang selalu menampilkan isi buku tersebut.

### 2. Satu handler untuk banyak input

Setiap field memiliki atribut `name` yang sama dengan key pada objek state. Karena itu, satu `handleChange` dapat menangani semuanya:

```jsx
const { name, value } = event.target;
setForm((currentForm) => ({ ...currentForm, [name]: value }));
```

`...currentForm` menyalin field yang sudah ada. `[name]: value` memperbarui field yang berubah saja. Bentuk `[name]` disebut computed property name.

### 3. Mencegah reload saat submit

Browser biasanya mengirim form dengan perilaku bawaan yang dapat memuat ulang halaman. Pemanggilan `event.preventDefault()` mencegahnya agar React dapat memvalidasi dan memproses data tanpa kehilangan state.

### 4. Validasi dan feedback

`validateForm` menerima data form lalu mengembalikan objek error. Jika objek itu memiliki isi, form belum valid. Pesan ditampilkan tepat di bawah field terkait. Jika tidak ada error, data disalin ke `submittedStudent` dan komponen kartu hasil dirender.

### 5. Reset

Reset memperbarui tiga state: isi form, error, dan data hasil. Tombol menggunakan `type="button"` agar klik Reset tidak ikut men-submit form.

## Demo kelas

1. Tekan Submit dalam keadaan kosong. Minta siswa membaca semua pesan error.
2. Isi nama hanya dengan dua karakter, lalu periksa validasi nama.
3. Isi email dengan format salah, misalnya `siswa@`, kemudian coba lagi dengan format yang wajar.
4. Lengkapi seluruh field. Perhatikan panel state berubah setiap kali siswa mengetik atau memilih opsi.
5. Tekan Submit dan temukan data yang sama pada kartu hasil.
6. Ubah satu field untuk melihat bahwa hasil lama dibersihkan.
7. Tekan Reset dan pastikan input, pesan error, serta kartu hasil kembali ke keadaan awal.

## Pertanyaan pemantik

- Mengapa `value` perlu dihubungkan ke state?
- Apa isi `event.target.name` dan `event.target.value`?
- Mengapa object lama perlu disalin ketika memperbarui satu field?
- Apa yang mungkin terjadi jika `preventDefault()` dihapus?
- Mengapa tombol Reset diberi `type="button"`?
- Apa perbedaan error validasi dengan feedback pendaftaran berhasil?

## Tantangan lanjutan

Urutkan dari yang paling mudah:

1. Tambahkan pilihan kelas lain atau bahasa pemrograman lain.
2. Tambahkan batas minimal 10 karakter untuk motivasi.
3. Tambahkan penghitung karakter motivasi yang diperbarui langsung.
4. Tampilkan waktu pendaftaran pada kartu hasil.
5. Pindahkan state pendaftaran ke `App.jsx`, lalu kirim data dan callback ke `StudentForm` melalui props. Diskusikan kapan state perlu diletakkan di parent agar dapat digunakan oleh beberapa komponen.

## Rubrik penilaian

| Kriteria | 0 poin | 1 poin | 2 poin |
|---|---|---|---|
| Controlled inputs | Belum memakai state untuk nilai input. | Sebagian input terhubung ke state. | Semua field memakai `value` dan `onChange`. |
| Submit | Submit belum ditangani. | Ada handler tetapi reload atau alurnya belum benar. | `onSubmit` dan `preventDefault()` bekerja. |
| Validasi | Belum ada validasi. | Sebagian aturan diperiksa atau feedback kurang jelas. | Semua field wajib, nama dan email divalidasi dengan pesan yang jelas. |
| Hasil dan reset | Kartu atau reset belum berfungsi. | Salah satunya berfungsi. | Data valid tampil dan Reset mengosongkan seluruh state terkait. |
| Kerapian dan aksesibilitas | Label atau struktur sulit digunakan. | Sebagian field memiliki label yang sesuai. | Label terhubung, error terbaca, dan tampilan tetap nyaman di layar kecil. |

Skor maksimal: 10. Guru dapat menilai proses penjelasan siswa, tidak hanya tampilan akhirnya.

## Catatan pengajar

- Validasi email pada contoh ini adalah pemeriksaan format dasar untuk latihan, bukan pemeriksaan lengkap semua alamat email yang mungkin.
- `<form noValidate>` menonaktifkan popup validasi bawaan browser agar siswa dapat melihat pesan yang dibuat React. Validasi aplikasi tetap dilakukan di `validateForm`.
- Data pribadi siswa tidak dikirim maupun disimpan ke layanan eksternal oleh contoh ini. Gunakan data contoh saat demonstrasi kelas.
- Cocokkan pembelajaran ini dengan bagian **BAB 5 — Forms & Controlled Inputs** di React Journey. Challenge di aplikasi meminta field, validasi, kartu hasil, serta tombol reset yang sama.
