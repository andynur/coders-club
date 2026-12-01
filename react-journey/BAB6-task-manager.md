# BAB 6 — State Lifting & CRUD Fundamentals

## Student Task Manager

Bahan ajar untuk guru dan siswa, melanjutkan proyek `hsi-react-app` dan form di BAB 5. Kali ini kita mengelola **daftar tugas**, bukan hanya satu objek isian.

## Tujuan pembelajaran

Setelah berlatih, kamu dapat menambah, menampilkan, mengedit, menandai selesai, menghapus, serta memfilter tugas. Kamu juga dapat menjelaskan mengapa state daftar tugas disimpan di parent dan diperbarui tanpa mengubah data lama secara langsung.

## Persiapan dan struktur file

Buka proyek kelas dan jalankan server development:

```bash
cd /Users/mac/Dev/HSI/hsi-react-app
npm run dev
```

Tambahkan dua file di folder `src/components/`:

```text
src/
├── components/
│   ├── StudentList.jsx
│   ├── StudentForm.jsx
│   ├── TaskManager.jsx    # Komponen utama dan komponen anak
│   ├── TaskManager.css    # Style khusus area daftar tugas
│   └── ...
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

Komponen anak ditulis dalam file yang sama agar mudah dipelajari bersama. Nantinya kamu bisa memindahkannya ke file terpisah. `App.jsx` menambahkan `<TaskManager />` setelah `<StudentForm />`.

> Data hanya disimpan di state selama aplikasi terbuka. Refresh halaman akan mengosongkan daftar. Contoh ini belum memakai API atau penyimpanan permanen.

## 1. What is CRUD?

CRUD adalah empat operasi dasar untuk mengelola data.

| Operasi | Makna | Contoh pada aplikasi |
|---|---|---|
| Create | Menambah data | Menambahkan “Latihan React” |
| Read | Membaca data | Menampilkan daftar tugas |
| Update | Mengubah data | Mengedit judul atau menandai selesai |
| Delete | Menghapus data | Menghapus tugas yang dipilih |

Filter mengubah tugas mana yang terlihat. Filter tidak menghapus tugas dari state.

## 2. State di parent, interaksi di child

Bayangkan **wali kelas** memegang daftar tugas utama. Siswa melaporkan tugas baru atau perubahan, lalu wali kelas membagikan daftar terbaru. Di React, parent memegang state dan child melapor melalui callback.

```text
TaskManager — memiliki state tasks dan filter
├── TaskForm — mengirim judul lewat onAddTask
├── TaskFilters — menerima filter dan onFilterChange
└── TaskList — menerima daftar hasil filter dan callback
    └── TaskItem — menampilkan dan mengedit satu tugas
```

Data turun melalui **props**. Permintaan perubahan naik melalui **callback**. State `title` pada `TaskForm` dan state edit pada `TaskItem` cukup lokal karena hanya dipakai oleh komponen tersebut.

## 3. Bentuk data dan pembaruan array

Setiap tugas memiliki ID yang stabil, judul, dan status selesai:

```js
{
  id: "id-unik",
  title: "Latihan React",
  completed: false,
}
```

| Kebutuhan | Cara memperbarui state |
|---|---|
| Tambah | `[...previous, newTask]` menghasilkan array baru |
| Edit judul atau status | `map()` menghasilkan daftar dengan tugas yang dipilih diperbarui |
| Hapus | `filter()` menghasilkan daftar tanpa ID yang dipilih |

Seperti **Save As**: buat salinan yang sudah diperbarui, kemudian berikan ke React. Hindari `tasks.push()`, `tasks.splice()`, atau mengubah `task.completed` secara langsung pada objek state.

## Kode lengkap

### `src/components/TaskManager.jsx`

```jsx
import { useState } from "react";
import "./TaskManager.css";

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setError("Judul tugas wajib diisi.");
      return;
    }

    onAddTask(cleanTitle);
    setTitle("");
    setError("");
  }

  return (
    <form className="task-manager__form" onSubmit={handleSubmit}>
      <label htmlFor="new-task-title">Tugas baru</label>
      <div className="task-manager__row">
        <input id="new-task-title" value={title}
          placeholder="mis. Latihan React"
          onChange={(event) => {
            setTitle(event.target.value);
            setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "new-task-error" : undefined} />
        <button className="task-manager__primary" type="submit">Tambah</button>
      </div>
      {error && <p className="task-manager__error" id="new-task-error" role="alert">{error}</p>}
    </form>
  );
}

function TaskFilters({ filter, onFilterChange }) {
  const options = [
    { value: "all", label: "Semua" },
    { value: "active", label: "Belum selesai" },
    { value: "completed", label: "Selesai" },
  ];

  return (
    <div className="task-manager__filters" role="group" aria-label="Filter tugas">
      {options.map((option) => (
        <button key={option.value} type="button"
          aria-pressed={filter === option.value}
          onClick={() => onFilterChange(option.value)}>
          {option.label}
        </button>
      ))}
    </div>
  );
}

function TaskItem({ task, onEditTask, onToggleTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const [error, setError] = useState("");
  const inputId = `edit-task-${task.id}`;

  function startEditing() {
    setDraftTitle(task.title);
    setError("");
    setIsEditing(true);
  }

  function saveEditing(event) {
    event.preventDefault();
    const cleanTitle = draftTitle.trim();

    if (!cleanTitle) {
      setError("Judul tugas wajib diisi.");
      return;
    }

    onEditTask(task.id, cleanTitle);
    setIsEditing(false);
  }

  return (
    <li className="task-manager__item">
      {isEditing ? (
        <form className="task-manager__edit" onSubmit={saveEditing}>
          <label htmlFor={inputId}>Edit judul tugas</label>
          <input id={inputId} value={draftTitle}
            onChange={(event) => {
              setDraftTitle(event.target.value);
              setError("");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined} />
          {error && <p className="task-manager__error" id={`${inputId}-error`} role="alert">{error}</p>}
          <div className="task-manager__actions">
            <button className="task-manager__primary" type="submit">Simpan</button>
            <button type="button" onClick={() => setIsEditing(false)}>Batal</button>
          </div>
        </form>
      ) : (
        <>
          <label className="task-manager__task">
            <input type="checkbox" checked={task.completed}
              onChange={() => onToggleTask(task.id)} />
            <span className={task.completed ? "task-manager__title--completed" : ""}>
              {task.title}
            </span>
          </label>
          <div className="task-manager__actions">
            <button type="button" onClick={startEditing} aria-label={`Edit tugas ${task.title}`}>Edit</button>
            <button className="task-manager__danger" type="button"
              onClick={() => onDeleteTask(task.id)} aria-label={`Hapus tugas ${task.title}`}>Hapus</button>
          </div>
        </>
      )}
    </li>
  );
}

function TaskList({ tasks, onEditTask, onToggleTask, onDeleteTask }) {
  if (tasks.length === 0) {
    return <p className="task-manager__empty">Belum ada tugas pada tampilan ini.</p>;
  }

  return (
    <ul className="task-manager__list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onEditTask={onEditTask}
          onToggleTask={onToggleTask} onDeleteTask={onDeleteTask} />
      ))}
    </ul>
  );
}

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  function addTask(title) {
    const newTask = { id: crypto.randomUUID(), title, completed: false };
    setTasks((previous) => [...previous, newTask]);
  }

  function editTask(id, title) {
    setTasks((previous) => previous.map((task) =>
      task.id === id ? { ...task, title } : task,
    ));
  }

  function toggleTask(id) {
    setTasks((previous) => previous.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    ));
  }

  function deleteTask(id) {
    setTasks((previous) => previous.filter((task) => task.id !== id));
  }

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <section className="task-manager" aria-labelledby="task-manager-title">
      <header className="task-manager__header">
        <h2 id="task-manager-title">Student Task Manager</h2>
        <p>Catat tugasmu, kerjakan, lalu tandai selesai.</p>
      </header>
      <TaskForm onAddTask={addTask} />
      <p className="task-manager__summary" role="status">
        {completedCount} dari {tasks.length} tugas selesai.
      </p>
      <TaskFilters filter={filter} onFilterChange={setFilter} />
      <TaskList tasks={visibleTasks} onEditTask={editTask}
        onToggleTask={toggleTask} onDeleteTask={deleteTask} />
    </section>
  );
}
```

### `src/components/TaskManager.css`

```css
.task-manager {
  box-sizing: border-box;
  width: 100%;
  max-width: 1080px;
  min-width: 0;
  margin: 12px 0;
  padding: 24px;
  color: #292b30;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  text-align: left;
  color-scheme: light;
}
.task-manager *, .task-manager *::before, .task-manager *::after { box-sizing: border-box; }
.task-manager__header h2 { margin: 0 0 8px; color: #111827; font-size: 1.4rem; letter-spacing: normal; }
.task-manager__header p { margin: 0 0 20px; color: #6b7280; }
.task-manager__form, .task-manager__edit { display: grid; gap: 8px; width: 100%; }
.task-manager__row, .task-manager__actions, .task-manager__filters { display: flex; flex-wrap: wrap; gap: 8px; }
.task-manager input:not([type="checkbox"]) { min-width: 0; width: 100%; padding: 10px 12px; font: inherit; color: #292b30; background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; }
.task-manager__row input { flex: 1 1 180px; }
.task-manager button { padding: 9px 14px; font: inherit; color: #374151; background: #fff; border: 1px solid #cbd5e1; border-radius: 8px; cursor: pointer; }
.task-manager button:hover { background: #f3f4f6; }
.task-manager button.task-manager__primary, .task-manager__filters button[aria-pressed="true"] { color: #fff; background: #2563eb; border-color: #2563eb; }
.task-manager button.task-manager__primary:hover { background: #1d4ed8; }
.task-manager button.task-manager__danger { color: #b42318; }
.task-manager button:focus-visible, .task-manager input:focus-visible { outline: 3px solid #93c5fd; outline-offset: 2px; }
.task-manager input[aria-invalid="true"] { border-color: #b42318; }
.task-manager__error { margin: 0; color: #b42318; font-size: .9rem; }
.task-manager__summary { margin: 16px 0; }
.task-manager__list { display: grid; gap: 12px; padding: 0; margin: 16px 0 0; list-style: none; }
.task-manager__item { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 14px; border: 1px solid #e5e7eb; border-radius: 10px; }
.task-manager__task { display: flex; flex: 1 1 180px; align-items: center; gap: 10px; min-width: 0; }
.task-manager__task input { width: 18px; height: 18px; flex-shrink: 0; }
.task-manager__task span { overflow-wrap: anywhere; }
.task-manager__title--completed { text-decoration: line-through; color: #6b7280; }
.task-manager__empty { margin: 16px 0 0; padding: 16px; color: #6b7280; background: #f9fafb; border-radius: 8px; }
@media (max-width: 600px) {
  .task-manager { padding: 16px; }
}
```

Style hanya menargetkan area `.task-manager` agar sesuai konteks proyek kelas yang sudah memiliki CSS global. `text-align: left` dan `color-scheme: light` menjaga area tugas tetap terbaca dalam layout dan tema bawaan aplikasi.

### `src/App.jsx`

Tambahkan import dan pemanggilan `TaskManager` pada konteks aplikasi yang sudah ada:

```jsx
import heroImg from "./assets/hero.png";
import viteLogo from "./assets/vite.svg";
import hsiLogo from "./assets/hsi-logo.jpg";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import TaskManager from "./components/TaskManager";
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
        <TaskManager />
      </section>

      <section id="spacer"></section>
      <section id="spacer"></section>
      <section id="spacer"></section>
    </>
  );
}

export default App;
```

`main.jsx` tetap merender `App` dan mengimpor `index.css` seperti pada proyek kelas.

## Penjelasan alur untuk siswa

### Create: form melapor ke parent

Saat siswa menekan Tambah, `TaskForm` mencegah reload, memeriksa `title.trim()`, lalu memanggil `onAddTask(cleanTitle)`. Parent menjalankan `addTask`, membuat ID satu kali saat tugas dibuat, dan menambahkan objek baru ke array. Input dikosongkan setelah penambahan.

`crypto.randomUUID()` dapat digunakan pada localhost atau HTTPS. ID tersebut dipakai sebagai `key` agar React mengenali tugas yang sama saat daftar berubah.

### Read: daftar berasal dari props

Parent mengirim `visibleTasks` melalui prop `tasks`. `TaskList` melakukan `map()` untuk menampilkan tiap tugas, atau menampilkan empty state jika hasilnya kosong. Gunakan `task.id` sebagai key agar state edit tidak tertukar saat tugas dihapus atau difilter.

### Update: judul dan status

Klik Edit membuka input lokal `draftTitle`. Mengetik belum mengubah judul di parent. Simpan mengirim judul baru melalui `onEditTask`; Batal menutup editor tanpa menyimpan. Input kosong atau hanya spasi ditolak.

Checkbox memakai `checked`, bukan `value`, karena statusnya berupa boolean. Klik checkbox memanggil `onToggleTask`. Parent memakai `map()` dan menyalin objek tugas yang berubah dengan `{ ...task, completed: !task.completed }`.

### Delete: pilih berdasarkan ID

Tombol Hapus mengirim ID ke parent. `filter()` membuat array baru yang tidak menyertakan tugas tersebut. Tugas lain tetap ada.

### Filter dan counter: hitung dari state

`visibleTasks` dan `completedCount` dihitung dari `tasks` saat render. Keduanya tidak perlu state sendiri. Jika counter disimpan terpisah, kamu harus ingat memperbaruinya setiap kali tugas ditambah, diubah, atau dihapus.

Filter aktif bisa membuat tugas baru belum terlihat, misalnya ketika tampilan Selesai sedang dipilih. Tugas baru memiliki `completed: false`; pilih Semua atau Belum selesai untuk melihatnya. Mengganti filter juga menutup editor tugas yang keluar dari tampilan karena komponen item tersebut dilepas.

## Alur mengajar 90 menit

| Waktu | Aktivitas | Pemahaman yang diperiksa |
|---|---|---|
| 0–10 menit | Hubungkan form BAB 5 dengan daftar tugas BAB 6. | Perbedaan objek form dan array tugas. |
| 10–25 menit | Buat Create dan Read terlebih dahulu. | Callback form, spread array, dan key ID. |
| 25–45 menit | Tambahkan edit judul dan checkbox selesai. | State lokal untuk draft, props, dan `map()`. |
| 45–55 menit | Implementasikan Delete. | Menghapus berdasarkan ID dengan `filter()`. |
| 55–70 menit | Tambahkan filter, counter, dan empty state. | Data yang dapat dihitung tidak perlu state baru. |
| 70–85 menit | Siswa mencoba skenario dan tantangan. | Perubahan immutable dan hubungan parent–child. |
| 85–90 menit | Minta siswa menjelaskan alur satu tombol. | Data turun dan callback naik. |

## Skenario latihan

1. Tambah dua tugas berbeda. Pastikan keduanya tampil.
2. Coba judul kosong atau hanya spasi. Pesan error harus tampil tanpa menambah tugas.
3. Edit judul tugas pertama, lalu Simpan. Hanya tugas itu yang berubah.
4. Edit lagi, ketik judul lain, lalu Batal. Judul tersimpan harus tetap sama.
5. Centang satu tugas. Periksa judul dicoret dan counter bertambah. Lepaskan centang untuk membatalkannya.
6. Pilih Semua, Belum selesai, dan Selesai. Pastikan tugas tidak hilang ketika kembali ke Semua.
7. Hapus satu tugas. Periksa tugas lain tetap ada dan counter mengikuti data terbaru.
8. Hapus semua tugas. Empty state harus tampil.

## Pertanyaan pemantik

- Mengapa `TaskForm` tidak memiliki salinan state daftar tugas sendiri?
- Apa perbedaan `filter()` untuk tampilan dengan `filter()` di dalam `setTasks`?
- Mengapa checkbox menggunakan `checked`?
- Mengapa judul yang sedang diedit perlu draft sebelum disimpan?
- Mengapa ID dibuat saat menambah tugas, bukan setiap render?
- Bagaimana counter tetap benar setelah tugas yang selesai dihapus?

## Tantangan lanjutan

1. Tambahkan prioritas Low, Medium, dan High pada objek tugas dan form.
2. Tampilkan pesan khusus jika daftar keseluruhan masih kosong atau hasil filter kosong.
3. Pisahkan komponen anak ke file masing-masing di `components/` dan sesuaikan import-nya.
4. Tambahkan tombol Hapus tugas selesai dengan `filter()`, tetap memakai functional state update.

## Rubrik penilaian

| Kriteria | Poin maksimal | Bukti |
|---|---|---|
| Create dan Read | 2 | Tugas valid ditambahkan dan tampil dengan key stabil. |
| Update | 2 | Edit, Simpan, Batal, dan status selesai bekerja. |
| Delete | 1 | Menghapus tugas yang dipilih berdasarkan ID. |
| Filter dan feedback | 2 | Filter, counter, validasi, dan empty state sesuai data. |
| State dan komponen | 2 | Parent memiliki tasks, child memakai props dan callback, update immutable. |
| Integrasi | 1 | TaskManager tampil bersama komponen sebelumnya dengan CSS khusus. |

Skor maksimal: 10. Minta siswa menjelaskan perubahan state untuk memastikan mereka memahami kode yang dibuat.

## Ringkasan kilat

- CRUD berarti Create, Read, Update, Delete.
- Gunakan spread untuk menambah, `map()` untuk mengubah, dan `filter()` untuk menghapus.
- Simpan state bersama di parent terdekat; kirim data melalui props dan perubahan melalui callback.
- Simpan draft input di komponen yang mengeditnya.
- Hitung daftar hasil filter dan jumlah selesai dari state utama.
