# TP6 — Student Voting App

> Bab 04 · Events & `useState` · Tugas Praktik 6

Tutorial ini melanjutkan project `react-journey-app`. Kita membuat aplikasi voting dua kandidat dengan memakai komponen `StudentProfile` yang sudah dibuat di bab sebelumnya.

## Fitur

1. Dua kandidat (diambil dari data siswa yang sudah ada).
2. Tombol vote untuk setiap kandidat.
3. Total vote.
4. Reset vote.
5. Menampilkan kandidat dengan vote tertinggi.

## Tantangan

1. Vote tidak boleh negatif.
2. Indikator ketika skor sama (seri).
3. Memakai dua komponen atau lebih.
4. **Tambahan:** progress bar perbandingan vote.

## Konsep yang dipakai

| Konsep | Dipakai untuk |
| --- | --- |
| `useState` | Menyimpan jumlah vote tiap kandidat. |
| Event `onClick` | Menjalankan vote, undo, dan reset. |
| Updater function `prev => ...` | Memperbarui state berdasarkan nilai sebelumnya. |
| Spread operator `...` | Membuat object state baru tanpa mengubah yang lama. |
| Props | Mengirim data dan function dari induk ke anak. |
| Lifting state up | Menyimpan state di satu komponen induk. |
| Derived state | Menghitung total dan pemenang tanpa state tambahan. |
| Conditional rendering | Menampilkan pesan "Seri" atau "Tertinggi". |

## Struktur komponen

```plaintext
App
└── StudentVoting        ← memegang state `votes`
    ├── CandidateCard    ← memakai StudentProfile + tombol Vote/Undo (x2)
    │   └── StudentProfile (sudah ada)
    ├── VoteBar          ← progress bar perbandingan
    └── VoteSummary      ← total, pemenang/seri, tombol Reset
```

State hanya ada di `StudentVoting`. Komponen anak hanya menerima props. Pola ini disebut **lifting state up**.

Data kandidat berasal dari `src/data/studentData.js`. Dua siswa pertama (Ahmad dan Zaid) dijadikan kandidat.

---

## Langkah 1 — Rencanakan bentuk state

Kita butuh menyimpan jumlah vote tiap kandidat. Bentuk yang dipilih adalah object dengan `id` siswa sebagai key:

```js
{ 1: 0, 2: 0 }   // { idAhmad: jumlahVote, idZaid: jumlahVote }
```

Alasan: update lebih mudah dan tidak bergantung pada urutan array.

Nilai turunan seperti total dan pemenang **tidak disimpan di state**. Nilai itu dihitung ulang dari `votes` setiap render, sehingga tidak mungkin tidak sinkron.

## Langkah 2 — Buat `CandidateCard`

File: `src/components/CandidateCard.jsx`

Komponen ini menampilkan satu kandidat. Ia memakai ulang `StudentProfile`, lalu menambahkan jumlah vote dan dua tombol.

```jsx
import StudentProfile from "./StudentProfile";

function CandidateCard({ student, votes, isLeading, onVote, onUnvote }) {
  return (
    <div className={`candidate ${isLeading ? "candidate-leading" : ""}`}>
      <StudentProfile
        name={student.name}
        grade={student.grade}
        role={student.role}
        skills={student.skills}
        avatar={student.avatar}
        isActive={student.isActive}
      />
      <p className="vote-count">{votes} vote</p>
      <div className="vote-actions">
        <button onClick={() => onVote(student.id)}>👍 Vote</button>
        {/* challenge: tidak boleh negatif */}
        <button onClick={() => onUnvote(student.id)} disabled={votes === 0}>
          − Undo
        </button>
      </div>
    </div>
  );
}

export default CandidateCard;
```

Poin penting:

- `onClick={() => onVote(student.id)}` memakai arrow function karena kita perlu mengirim argumen `id`. Menulis `onClick={onVote(student.id)}` salah, karena function langsung dijalankan saat render.
- `disabled={votes === 0}` mencegah vote negatif dari sisi tampilan. Pengamanan sebenarnya ada di `Math.max(0, ...)` pada Langkah 5.
- Komponen ini tidak punya state. Semua data datang lewat props.

## Langkah 3 — Buat `VoteBar`

File: `src/components/VoteBar.jsx`

Progress bar dua warna. Lebar bagian biru adalah persentase vote kandidat pertama. Bagian kuning mengisi sisanya.

```jsx
function VoteBar({ votesA, votesB }) {
  const total = votesA + votesB;
  // belum ada vote: bar terbagi rata 50/50
  const percentA = total === 0 ? 50 : (votesA / total) * 100;

  return (
    <div
      className="vote-bar"
      role="progressbar"
      aria-valuenow={Math.round(percentA)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="vote-bar-a" style={{ width: `${percentA}%` }} />
      <div className="vote-bar-b" />
    </div>
  );
}

export default VoteBar;
```

Poin penting:

- Jika `total === 0`, pembagian `0 / 0` menghasilkan `NaN`. Karena itu kasus ini ditangani lebih dulu dengan nilai 50.
- `style={{ width: ... }}` memakai dua kurung kurawal: yang luar untuk JSX, yang dalam untuk object JavaScript.
- Atribut `role` dan `aria-*` membantu pembaca layar (screen reader).

## Langkah 4 — Buat `VoteSummary`

File: `src/components/VoteSummary.jsx`

Menampilkan total vote, status pemenang atau seri, dan tombol Reset.

```jsx
function VoteSummary({ total, leaders, onReset }) {
  let message;
  if (total === 0) {
    message = "Belum ada vote.";
  } else if (leaders.length > 1) {
    message = `🤝 Seri! ${leaders.map((s) => s.name).join(" & ")}`;
  } else {
    message = `🏆 Tertinggi: ${leaders[0].name}`;
  }

  return (
    <div className="vote-summary">
      <p>Total vote: <strong>{total}</strong></p>
      <p>{message}</p>
      <button onClick={onReset} disabled={total === 0}>Reset</button>
    </div>
  );
}

export default VoteSummary;
```

Poin penting:

- `leaders` adalah array kandidat dengan skor tertinggi. Jika isinya lebih dari satu, berarti seri.
- Urutan pengecekan penting: cek `total === 0` dulu, sebab pada 0 vote semua kandidat "seri" di skor 0.
- Tombol Reset dinonaktifkan saat belum ada vote.

## Langkah 5 — Buat `StudentVoting` (pemilik state)

File: `src/components/StudentVoting.jsx`

Ini komponen utama. Di sini `useState` dipakai dan semua logika berada.

```jsx
import { useState } from "react";
import { students } from "../data/studentData";
import CandidateCard from "./CandidateCard";
import VoteBar from "./VoteBar";
import VoteSummary from "./VoteSummary";

// dua kandidat pertama dari data yang sudah ada
const candidates = students.slice(0, 2);
const initialVotes = Object.fromEntries(candidates.map((s) => [s.id, 0]));

function StudentVoting() {
  const [votes, setVotes] = useState(initialVotes);

  function handleVote(id) {
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  }

  function handleUnvote(id) {
    setVotes((prev) => ({ ...prev, [id]: Math.max(0, prev[id] - 1) }));
  }

  function handleReset() {
    setVotes(initialVotes);
  }

  const total = Object.values(votes).reduce((sum, n) => sum + n, 0);
  const topScore = Math.max(...Object.values(votes));
  const leaders = candidates.filter((s) => votes[s.id] === topScore);
  const hasLeader = total > 0;

  return (
    <div className="voting">
      <h2>🗳️ Student Voting</h2>
      <div className="voting-candidates">
        {candidates.map((student) => (
          <CandidateCard
            key={student.id}
            student={student}
            votes={votes[student.id]}
            isLeading={hasLeader && leaders.length === 1 && leaders[0].id === student.id}
            onVote={handleVote}
            onUnvote={handleUnvote}
          />
        ))}
      </div>
      <VoteBar votesA={votes[candidates[0].id]} votesB={votes[candidates[1].id]} />
      <VoteSummary total={total} leaders={leaders} onReset={handleReset} />
    </div>
  );
}

export default StudentVoting;
```

Penjelasan bagian per bagian:

- **Data di luar komponen.** `candidates` dan `initialVotes` dibuat di luar function karena nilainya tidak berubah. Dengan begitu keduanya tidak dibuat ulang di setiap render.
- **`Object.fromEntries`.** Mengubah array `[[1, 0], [2, 0]]` menjadi object `{ 1: 0, 2: 0 }`.
- **Update berdasarkan nilai sebelumnya.** `setVotes((prev) => ...)` selalu memakai nilai terbaru. Ini cara yang aman, terutama jika beberapa update terjadi berurutan.
- **Jangan mengubah state langsung.** `prev[id] += 1` adalah kesalahan karena mengubah object lama. Buat object baru dengan spread: `{ ...prev, [id]: prev[id] + 1 }`. React hanya merender ulang jika menerima referensi baru.
- **`[id]` dalam kurung siku.** Disebut *computed key*. Isi variabel `id` dipakai sebagai nama properti.
- **Tidak boleh negatif.** `Math.max(0, prev[id] - 1)` memastikan hasil minimal 0.
- **Derived state.** `total`, `topScore`, `leaders`, dan `hasLeader` dihitung langsung di body komponen. Tidak perlu `useState` tambahan.
- **Highlight pemenang.** `isLeading` bernilai `true` hanya jika sudah ada vote dan hanya ada satu pemimpin. Saat seri atau belum ada vote, tidak ada kartu yang di-highlight.

## Langkah 6 — Pasang di `App.jsx`

Tambahkan import dan render `<StudentVoting />` di bawah `<StudentList />`.

```jsx
import heroImg from "./assets/hero.png";
import viteLogo from "./assets/vite.svg";
import hsiLogo from "./assets/hsi-logo.jpg";
import StudentList from "./components/StudentList";
import StudentVoting from "./components/StudentVoting";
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

        {/* call StudentList component */}
        <StudentList />
        <StudentVoting />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
```

## Langkah 7 — Styling

Tambahkan CSS berikut di akhir `src/App.css`. Warna biru `#3b63e8` dan kuning `#e8b84b` mengikuti contoh di handbook.

```css
/* StudentVoting */
.voting { width: 100%; }
.voting-candidates { display: flex; justify-content: center; gap: 24px; flex-wrap: wrap; }
.candidate { text-align: center; padding: 8px; border-radius: 16px; border: 2px solid transparent; }
.candidate-leading { border-color: gold; }
.vote-count { font-size: 1.5rem; font-weight: 700; margin: 12px 0 8px; }
.vote-actions { display: flex; gap: 8px; justify-content: center; }

/* tombol: dasar (outline) */
.vote-actions button, .vote-summary button {
  font: inherit; font-weight: 600; font-size: 0.9rem;
  padding: 8px 18px; border-radius: 8px; cursor: pointer;
  color: #374151; background: #fff; border: 1px solid #e5e7eb;
  transition: background 0.2s, border-color 0.2s, box-shadow 0.2s, transform 0.1s;
}
.vote-actions button:hover:not(:disabled), .vote-summary button:hover:not(:disabled) {
  background: #f3f4f6; border-color: #d1d5db;
}
.vote-actions button:active:not(:disabled), .vote-summary button:active:not(:disabled) { transform: translateY(1px); }
.vote-actions button:focus-visible, .vote-summary button:focus-visible { outline: 2px solid #3b63e8; outline-offset: 2px; }

/* tombol Vote = primary */
.vote-actions button:first-child { color: #fff; background: #3b63e8; border-color: #3b63e8; }
.vote-actions button:first-child:hover:not(:disabled) { background: #2f52cc; border-color: #2f52cc; }

/* tombol disabled */
.vote-actions button:disabled, .vote-summary button:disabled { opacity: 0.45; cursor: not-allowed; }

.vote-summary { text-align: center; margin-top: 20px; }

/* VoteBar */
.vote-bar { display: flex; height: 12px; width: 100%; max-width: 680px; margin: 20px auto 0; border-radius: 999px; overflow: hidden; background: #e8b84b; }
.vote-bar-a { background: #3b63e8; transition: width 0.4s ease; }
.vote-bar-b { flex: 1; background: #e8b84b; }
```

Catatan CSS:

- `.vote-actions button:first-child` memilih tombol pertama (Vote) sebagai tombol primary. Tombol Undo dan Reset memakai gaya outline.
- `:hover:not(:disabled)` mencegah efek hover pada tombol yang tidak aktif.
- `.vote-bar` memakai `overflow: hidden` agar ujung bar ikut membulat.
- `transition: width` membuat bar bergerak halus saat vote berubah.

## Langkah 8 — Jalankan dan uji

```bash
npm run dev
```

Checklist pengujian:

- [ ] Klik **Vote** pada Ahmad: angka naik, bar biru memanjang, total bertambah.
- [ ] Klik **Vote** pada Zaid sampai sama dengan Ahmad: muncul pesan "Seri!", tidak ada kartu ber-border emas.
- [ ] Klik **Undo** sampai 0: tombol Undo nonaktif, angka tidak pernah negatif.
- [ ] Klik **Reset**: semua kembali ke 0, bar kembali 50/50, tombol Reset nonaktif.
- [ ] Kandidat dengan vote terbanyak mendapat border emas dan namanya muncul di "Tertinggi".

---

## Kesalahan umum

| Kesalahan | Akibat | Perbaikan |
| --- | --- | --- |
| `onClick={onVote(student.id)}` | Function langsung jalan saat render, bisa infinite loop. | `onClick={() => onVote(student.id)}` |
| `prev[id] += 1; return prev;` | Object lama diubah, React tidak merender ulang. | `{ ...prev, [id]: prev[id] + 1 }` |
| `setVotes({ ...votes, [id]: votes[id] + 1 })` berulang | Klik beruntun bisa memakai nilai lama. | Pakai updater: `setVotes((prev) => ...)` |
| Menyimpan `total` di `useState` | Total bisa tidak sinkron dengan `votes`. | Hitung langsung dari `votes` setiap render. |
| `(votesA / total) * 100` tanpa cek | `0 / 0` menghasilkan `NaN`, bar rusak. | Cek `total === 0` lebih dulu. |
| Cek seri sebelum cek `total === 0` | Saat belum ada vote, muncul pesan "Seri". | Cek `total === 0` paling awal. |
| `style="width: 50%"` | Error: `style` di JSX harus object. | `style={{ width: "50%" }}` |

## Ide pengembangan

- Ubah menjadi tiga kandidat atau lebih. `VoteBar` perlu diubah menjadi bar multi-segmen.
- Simpan vote di `localStorage` agar tidak hilang saat halaman di-refresh (materi bab berikutnya: `useEffect`).
- Tampilkan persentase di samping setiap kandidat.
- Pilih kandidat dari daftar siswa lewat dropdown.

## Ringkasan

- State disimpan di satu komponen (`StudentVoting`) dan dibagikan lewat props.
- Update state memakai bentuk `prev => ...` dan tidak pernah mengubah state langsung.
- Nilai yang bisa dihitung dari state (total, pemenang, persentase) tidak perlu disimpan sebagai state.
- Komponen yang sudah ada (`StudentProfile`) dipakai ulang tanpa diubah.
