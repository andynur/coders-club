/* ==========================================================
   HSI-BS React Journey — Handbook content
   Sumber: HANDBOOK.md — React.js Fundamental, Student Learning Handbook
   Format teks: `kode`, **tebal**, *miring* (diformat oleh app.js)
   ========================================================== */

const HANDBOOK = {
  meta: {
    school: "HSI Boarding School Purworejo",
    program: "Kelas IT — Web Development",
    year: "2026/2027",
    mentor: "Kak Andy",
    duration: "12 Meetings × 120 Minutes",
    prerequisite: "JavaScript Fundamentals",
  },

  outcomes: [
    "Memahami konsep React dan component-based architecture.",
    "Membuat serta menjalankan proyek React menggunakan Vite.",
    "Menggunakan JSX untuk membangun antarmuka.",
    "Membuat reusable components dan mengirim data melalui props.",
    "Mengelola data dan interaksi menggunakan `useState`.",
    "Membuat form, validasi sederhana, dan fitur CRUD.",
    "Mengambil serta menampilkan data dari REST API.",
    "Membuat navigasi menggunakan React Router.",
    "Menyimpan data sederhana menggunakan Local Storage.",
    "Mendesain aplikasi responsif menggunakan Tailwind CSS.",
    "Melakukan deployment aplikasi.",
    "Menjelaskan kode dan mempresentasikan proyek.",
  ],

  phases: [
    { id: 1, icon: "layers", name: "Foundations", meetings: "1–3", topics: "React, JSX, Components, Props", milestone: "Student Directory" },
    { id: 2, icon: "zap", name: "Interactivity", meetings: "4–6", topics: "Events, State, Forms, CRUD", milestone: "Task Manager" },
    { id: 3, icon: "globe", name: "Real-World React", meetings: "7–9", topics: "API, Effects, Router, Local Storage", milestone: "API Explorer & Notes" },
    { id: 4, icon: "rocket", name: "Build & Ship", meetings: "10–12", topics: "Tailwind, Integration, Deployment", milestone: "HSI-BS School Dashboard" },
  ],

  prerequisites: [
    "`let`, `const`, dan JavaScript data types.",
    "Regular functions dan arrow functions.",
    "Arrays dan objects.",
    "Destructuring dan spread operator.",
    "`map()`, `filter()`, dan `find()`.",
    "Conditional statements.",
    "ES Modules (`import` dan `export`).",
    "Promises dan `async/await`.",
    "Dasar HTML, CSS, dan DOM.",
  ],

  chapters: [
    /* ---------------------------------------------------- 01 */
    {
      num: 1, phase: 1, icon: "rocket",
      part: "Part 2 — React Foundations",
      title: "Introduction to React & Environment Setup",
      short: "Introduction to React & Setup",
      meeting: "Meeting 01 | React Fundamentals",
      objective: "Siswa mampu menjelaskan apa itu React, alasan penggunaannya, dan cara membuat proyek React.",
      blocks: [
        { h: "1.1 What is React?" },
        { p: "React adalah JavaScript library untuk membangun **User Interfaces (UI)**." },
        { p: "Bayangkan kalian sedang membangun sebuah dashboard sekolah yang memiliki:" },
        { list: ["Navbar", "Sidebar", "Profile Card", "Student List", "Statistics Card", "Footer"], cols: true },
        { p: "Pada HTML biasa, kita dapat membuat semuanya dalam satu dokumen panjang. Tetapi semakin kompleks aplikasi, semakin sulit mengelola dan menggunakan kembali bagian-bagian UI tersebut." },
        { p: "Dengan React, kita bisa membaginya menjadi komponen kecil." },
        { analogy: "Bayangkan React seperti main **LEGO**. Kamu tidak memahat satu patung besar sekaligus. Kamu membuat balok-balok kecil (komponen), lalu menyusunnya menjadi rumah, mobil, atau apa saja. Balok yang sama bisa dipakai berkali-kali.", title: "React = LEGO untuk tampilan website", icon: "🧱" },
        { code: `App
├── Navbar
├── Sidebar
├── Dashboard
│   ├── StatisticsCard
│   ├── StudentList
│   └── TaskList
└── Footer`, lang: "plaintext", title: "Component Tree" },
        { p: "Setiap komponen dapat memiliki tampilan dan logikanya sendiri." },
        { viz: "uiTree" },

        { h: "1.2 React vs Vanilla JavaScript" },
        { compare: [
          { label: "Vanilla JavaScript", lang: "javascript", code: `const button = document.querySelector("#button");
const counter = document.querySelector("#counter");

let count = 0;

button.addEventListener("click", () => {
  count++;
  counter.textContent = count;
});` },
          { label: "React", lang: "javascript", code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}

export default Counter;`, run: "counter" },
        ] },
        { p: "Pada React, kita mendeskripsikan tampilan berdasarkan data. Ketika state diperbarui, React membantu memperbarui tampilan." },
        { analogy: "Vanilla JS itu seperti memandu teman memasak: *ambil wajan, nyalakan kompor, tuang minyak…* satu per satu. React itu seperti **memesan dari menu**: kamu cukup bilang hasil akhirnya (\"nasi goreng, pedas\"), dapurnya yang mengurus langkah-langkahnya.", title: "Menyuruh langkah vs memesan hasil", icon: "🍳" },
        { tip: "**Key Concept:** UI = Function of State.", kind: "key" },
        { viz: "uiFormula" },

        { h: "1.3 Development Tools" },
        { p: "Tools yang digunakan:" },
        { tools: [
          ["code", "VS Code", "Code Editor."],
          ["hard-drive", "Node.js", "JavaScript runtime untuk development tooling."],
          ["package", "npm", "Package Manager."],
          ["zap", "Vite", "Frontend build tool."],
          ["wrench", "Browser Developer Tools", "Debugging."],
          ["git-branch", "Git & GitHub", "Version Control."],
        ] },

        { h: "1.4 Create Your First React App" },
        { p: "Pastikan Node.js sudah terinstal dan kompatibel dengan Vite." },
        { code: `node -v
npm -v`, lang: "bash", title: "Terminal" },
        { p: "Buat proyek baru:" },
        { code: `npm create vite@latest hsi-react -- --template react
cd hsi-react
npm install
npm run dev`, lang: "bash", title: "Terminal" },
        { p: "Buka alamat lokal yang ditampilkan terminal." },
        { tip: "**Opsional — kenalan dengan Bun.** Bun adalah JavaScript runtime modern yang sudah termasuk package manager. Proses install-nya jauh lebih cepat daripada npm. Di kelas kita tetap memakai **npm**, jadi bagian ini hanya untuk perkenalan. Kalau ingin mencoba, langkahnya ada di bawah.", kind: "tip" },
        { p: "Install Bun (cukup sekali), lalu cek versinya di terminal baru:" },
        { code: `# macOS & Linux
curl -fsSL https://bun.com/install | bash

# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1|iex"

# Cek instalasi
bun --version`, lang: "bash", title: "Terminal" },
        { p: "Buat proyek Vite yang sama, tetapi semua perintahnya memakai Bun:" },
        { code: `bun create vite hsi-react --template react
cd hsi-react
bun install
bun run dev`, lang: "bash", title: "Terminal" },
        { list: [
          "Hasilnya sama persis dengan proyek npm: React + Vite, struktur folder sama, `bun run build` tetap menghasilkan folder `dist/`.",
          "Bedanya hanya di file lock: Bun membuat `bun.lock`, npm membuat `package-lock.json`. Pilih salah satu saja dalam satu proyek.",
          "Muncul `command not found` setelah install? Tutup lalu buka lagi terminal, atau tambahkan `~/.bun/bin` ke `PATH`.",
          "Bun juga punya template sendiri, `bun init --react` (full-stack, TypeScript). Struktur foldernya berbeda dari Vite, jadi untuk kelas ini tetap pakai template Vite.",
        ] },

        { tip: "**Kalau error di awal itu wajar.** Baca pesan di terminal pelan-pelan, cek ejaan perintah, dan pastikan kamu sudah `cd` ke folder proyek sebelum `npm install`.", kind: "tip" },
        { h: "1.5 Understanding Project Structure" },
        { code: `hsi-react/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── node_modules/`, lang: "plaintext", title: "Project Structure" },
        { p: "**Important files:**" },
        { list: [
          "`App.jsx` — Komponen utama aplikasi.",
          "`main.jsx` — Entry point React.",
          "`index.css` — Global stylesheet.",
          "`package.json` — Project configuration dan dependencies.",
          "`node_modules` — Paket hasil instalasi npm.",
        ] },

        { recap: [
          "React = library untuk membangun UI dari **komponen** kecil yang bisa dipakai ulang.",
          "Di React kamu mengubah **data**, lalu React yang memperbarui tampilan: **UI = f(state)**.",
          "Proyek dibuat dengan `npm create vite@latest`, dijalankan dengan `npm run dev`.",
          "Kamu akan paling sering bekerja di folder `src/`, terutama `App.jsx`.",
        ] },
      ],
      practice: {
        intro: "Ganti isi `App.jsx`:",
        code: `function App() {
  return (
    <main>
      <h1>Assalamu'alaikum! 👋</h1>
      <h2>Welcome to HSI-BS React Class</h2>
      <p>My first React application.</p>
    </main>
  );
}

export default App;`,
        codeTitle: "src/App.jsx", run: "practice1",
      },
      challenge: [
        "Tambahkan nama kalian.",
        "Tambahkan kelas.",
        "Tambahkan tiga alasan mengapa ingin belajar React.",
        "Ubah warna background menggunakan CSS.",
      ],
      assess: [
        "Saya memahami fungsi React.",
        "Saya dapat menjelaskan perbedaan React dan Vanilla JS.",
        "Saya dapat membuat proyek Vite.",
        "Saya dapat menjalankan React development server.",
        "Saya memahami fungsi `App.jsx`.",
      ],
      deliverable: "hello-react",
      demo: "counter",
    },

    /* ---------------------------------------------------- 02 */
    {
      num: 2, phase: 1, icon: "puzzle",
      part: "Part 2 — React Foundations",
      title: "JSX & React Components",
      short: "JSX & Components",
      meeting: "Meeting 02 | Building Reusable UI",
      objective: "Siswa mampu menggunakan JSX, membuat functional components, dan menyusun UI menggunakan beberapa komponen.",
      blocks: [
        { h: "2.1 What is JSX?" },
        { p: "JSX adalah ekstensi sintaks JavaScript yang memungkinkan kita menulis markup menyerupai HTML di dalam JavaScript." },
        { p: "Contoh:" },
        { code: `const name = "Ahmad";

function Greeting() {
  return <h1>Hello, {name}!</h1>;
}`, lang: "javascript", run: "greeting" },
        { p: "Kurung kurawal `{}` digunakan untuk memasukkan ekspresi JavaScript ke dalam JSX." },
        { viz: "jsxAnatomy" },

        { h: "2.2 Important JSX Rules" },
        { rule: "Rule 1 — Return a single parent element" },
        { code: `function App() {
  return (
    <>
      <h1>Hello React</h1>
      <p>Learning JSX</p>
    </>
  );
}`, lang: "javascript", run: "fragment" },
        { p: "Fragment `<>...</>` memungkinkan kita mengelompokkan elemen tanpa menambah elemen HTML pembungkus." },
        { rule: "Rule 2 — Use `className` instead of `class`" },
        { code: `<h1 className="title">Hello World</h1>`, lang: "javascript", run: "jsxTitle" },
        { rule: "Rule 3 — Close all tags" },
        { code: `<>
  <img src="/logo.png" alt="Logo" />
  <input type="text" />
</>`, lang: "javascript", run: "selfClosing" },
        { rule: "Rule 4 — Use camelCase for many JSX attributes" },
        { p: "Contoh: `onClick`, `onChange`, dan `htmlFor`." },
        { rule: "Rule 5 — Nama komponen diawali huruf kapital" },
        { p: "Tulis `<StudentCard />`, bukan `<studentCard />`. Tag yang diawali huruf kecil dianggap tag HTML biasa, jadi komponenmu tidak akan muncul." },

        { h: "2.3 Creating Your First Component" },
        { p: "Buat file `src/components/StudentCard.jsx`:" },
        { code: `function StudentCard() {
  return (
    <article>
      <h2>Ahmad</h2>
      <p>Class X</p>
      <p>Web Development Student</p>
    </article>
  );
}

export default StudentCard;`, lang: "javascript", title: "src/components/StudentCard.jsx", run: "studentCard" },
        { p: "Kemudian gunakan di `App.jsx`:" },
        { code: `import StudentCard from "./components/StudentCard";

function App() {
  return (
    <main>
      <h1>Student Directory</h1>
      <StudentCard />
      <StudentCard />
    </main>
  );
}

export default App;`, lang: "javascript", title: "src/App.jsx", run: "appCards" },
        { p: "Perhatikan bahwa satu komponen dapat digunakan beberapa kali!" },
        { analogy: "Komponen itu seperti **cetakan kue**. Cetakannya dibuat sekali (function `StudentCard`), lalu bisa dipakai untuk mencetak kue sebanyak yang kamu mau (`<StudentCard />` berkali-kali).", title: "Cetakan kue", icon: "🍪" },
        { viz: "componentStamp" },

        { h: "2.4 Component Composition" },
        { p: "Component composition adalah cara menyusun komponen kecil menjadi antarmuka yang lebih besar." },
        { p: "Contoh:" },
        { code: `StudentProfile
├── ProfileImage
├── StudentInformation
└── SkillsBadge`, lang: "plaintext", title: "Component Tree" },
        { tip: "Prinsipnya sederhana: **Build small, combine later.**", kind: "key" },

        { recap: [
          "JSX = tulisan mirip HTML di dalam JavaScript. `{ }` adalah pintu masuk JavaScript.",
          "Aturan JSX: satu parent, `className`, semua tag ditutup, atribut camelCase.",
          "Komponen = function yang mengembalikan JSX. Namanya diawali huruf kapital.",
          "Bangun kecil-kecil, lalu gabungkan: **Build small, combine later**.",
        ] },
      ],
      practice: {
        intro: "Bangun **Student ID Card** dengan:",
        items: ["Foto atau avatar.", "Nama siswa.", "Kelas.", "Skill utama.", "Status aktif siswa."],
      },
      challenge: [
        "Buat tiga komponen terpisah: `Header.jsx`, `StudentCard.jsx`, dan `Footer.jsx`.",
        "Gabungkan semuanya pada `App.jsx`.",
      ],
      assess: [
        "Saya memahami aturan JSX.",
        "Saya dapat membuat functional component.",
        "Saya memahami import/export.",
        "Saya dapat menggabungkan beberapa komponen.",
        "Saya memahami reusable UI.",
      ],
      deliverable: "student-profile-card",
      demo: "compose",
    },

    /* ---------------------------------------------------- 03 */
    {
      num: 3, phase: 1, icon: "users",
      part: "Part 2 — React Foundations",
      title: "Props & Dynamic Rendering",
      short: "Props & Dynamic Rendering",
      meeting: "Meeting 03 | Making Components Dynamic",
      objective: "Siswa mampu menggunakan props, menampilkan array, dan melakukan conditional rendering.",
      blocks: [
        { h: "3.1 What are Props?" },
        { p: "Props adalah data yang dikirim dari parent component ke child component." },
        { analogy: "Props seperti **titipan dari orang tua** untuk anaknya di asrama. Anak menerima dan memakai titipan itu, tapi tidak bisa mengubah isi kiriman yang sudah dikirim. Kalau mau isinya beda, orang tua yang mengirim ulang.", title: "Titipan dari orang tua", icon: "🎁" },
        { p: "Contoh:" },
        { code: `function StudentCard({ name, grade }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Class: {grade}</p>
    </article>
  );
}

export default function App() {
  return (
    <>
      <StudentCard name="Ahmad" grade="X" />
      <StudentCard name="Zaid" grade="XI" />
    </>
  );
}`, lang: "javascript", run: "props" },
        { p: "Kita cukup membuat satu `StudentCard`, lalu menggunakannya dengan data berbeda." },
        { tip: "**Remember:** Props bersifat read-only. Child component tidak boleh mengubah props yang diterimanya secara langsung.", kind: "tip" },
        { viz: "propsFlow" },

        { h: "3.2 Rendering Arrays with map()" },
        { code: `const students = [
  { id: 1, name: "Ahmad", grade: "X" },
  { id: 2, name: "Zaid", grade: "XI" },
  { id: 3, name: "Umar", grade: "XII" },
];

function StudentList() {
  return (
    <div>
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          grade={student.grade}
        />
      ))}
    </div>
  );
}`, lang: "javascript", run: "list" },
        { p: "`key` membantu React mengidentifikasi item dalam sebuah daftar." },
        { p: "Gunakan identifier yang unik dan stabil, seperti ID siswa." },
        { viz: "mapConveyor" },
        { tip: "Hindari memakai index array sebagai `key` kalau urutan data bisa berubah (dihapus, diurutkan, disisipi). Pakai `id` dari data.", kind: "warn" },

        { h: "3.3 Conditional Rendering" },
        { p: "Contoh:" },
        { code: `function StatusBadge({ isActive }) {
  return (
    <span>
      {isActive ? "🟢 Active" : "🔴 Inactive"}
    </span>
  );
}`, lang: "javascript", run: "badge" },
        { p: "Dengan conditional rendering, tampilan dapat berubah berdasarkan kondisi data." },
        { p: "Kalau hanya ingin menampilkan sesuatu saat kondisinya `true`, pakai `&&`. Contoh: `{isActive && <span>Online</span>}`. Kalau `isActive` bernilai `false`, tidak ada yang tampil." },

        { recap: [
          "Props = data dari parent ke child. Sifatnya **read-only**.",
          "`array.map()` mengubah setiap data menjadi satu komponen.",
          "Setiap item di daftar butuh `key` yang unik dan stabil, misalnya `id`.",
          "Conditional rendering: `kondisi ? A : B` atau `kondisi && A`.",
        ] },
      ],
      practice: {
        intro: "Bangun **Student Directory** menggunakan array berisi minimal enam data siswa fiktif. Setiap card menampilkan:",
        items: ["Nama", "Kelas", "Skill", "Status aktif", "Avatar"],
      },
      challenge: [
        "Tambahkan label \"Active\" dan \"Inactive\".",
        "Urutkan data berdasarkan nama.",
        "Tampilkan hanya siswa kelas X menggunakan `filter()`.",
        "Tambahkan informasi jumlah seluruh siswa.",
      ],
      assess: [
        "Saya memahami fungsi props.",
        "Saya dapat menggunakan destructuring.",
        "Saya dapat menggunakan `map()` pada JSX.",
        "Saya memahami fungsi `key`.",
        "Saya dapat membuat conditional rendering.",
      ],
      milestone: "Mini Project 01 Completed: Student Directory",
      demo: "props",
    },

    /* ---------------------------------------------------- 04 */
    {
      num: 4, phase: 2, icon: "zap",
      part: "Part 3 — Building Interactive Applications",
      title: "Events & useState",
      short: "Events & useState",
      meeting: "Meeting 04 | Making UI Interactive",
      objective: "Siswa memahami React events, `useState`, dan cara perubahan state memperbarui tampilan.",
      blocks: [
        { h: "4.1 What is State?" },
        { p: "State adalah data yang disimpan oleh komponen React dan dapat berubah seiring interaksi pengguna atau proses aplikasi." },
        { analogy: "State seperti **papan skor** di lapangan. Ketika ada gol, petugas mengganti angka di papan skor, dan semua penonton langsung melihat skor baru. `setCount` adalah petugas yang mengganti angka itu.", title: "Papan skor pertandingan", icon: "🏟️" },
        { p: "Contoh:" },
        { code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount((c) => c + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;`, lang: "javascript", run: "counter4" },
        { p: "Penjelasan:" },
        { list: [
          "`count`: nilai state saat render berlangsung.",
          "`setCount`: function untuk meminta pembaruan state.",
          "`useState(0)`: membuat state dengan nilai awal 0.",
        ] },
        { viz: "renderCycle" },

        { h: "4.2 Why Not Update Variables Directly?" },
        { p: "Contoh yang tidak tepat:" },
        { code: `let count = 0;

function increase() {
  count++;
}`, lang: "javascript", bad: true },
        { p: "Mengubah variabel biasa seperti ini tidak memberi tahu React bahwa komponen perlu dirender ulang." },
        { p: "Gunakan setter dari `useState`." },
        { viz: "varVsState" },

        { h: "4.3 Handling Events" },
        { code: `function GreetingButton() {
  function handleClick() {
    alert("Welcome to React!");
  }

  return (
    <button onClick={handleClick}>
      Say Hello
    </button>
  );
}`, lang: "javascript", run: "greetBtn" },
        { p: "Perhatikan perbedaannya:" },
        { dos: [
          ["good", "`onClick={handleClick}`"],
          ["bad", "`onClick={handleClick()}`"],
        ] },
        { p: "Bentuk kedua langsung menjalankan function ketika ekspresi JSX dievaluasi." },
        { analogy: "`onClick={handleClick}` itu seperti **memberi nomor HP** ke temanmu: dia akan menelepon nanti, saat tombol diklik. `onClick={handleClick()}` itu seperti **langsung menelepon sekarang**, padahal belum ada yang klik.", title: "Simpan nomornya, jangan langsung telepon", icon: "📞" },

        { recap: [
          "State = data yang bisa berubah dan memicu render ulang.",
          "`const [count, setCount] = useState(0)`: nilai + setter + nilai awal.",
          "Variabel biasa tidak membuat layar berubah. Pakai setter.",
          "Berikan function ke event: `onClick={handleClick}`, bukan `handleClick()`.",
        ] },
      ],
      practice: {
        intro: "Saatnya praktik! Kerjakan tugas **TP6 — Student Voting App**: aplikasi voting dua kandidat yang memakai semua konsep bab ini (`useState`, `onClick`, update berdasarkan nilai sebelumnya) ditambah komponen `StudentProfile` dari bab sebelumnya. Kisi-kisi fitur, tantangan, dan langkah pengerjaannya ada di halaman tugas.",
      },
      task: "TP6",
      assess: [
        "Saya dapat menjelaskan state.",
        "Saya dapat menggunakan `useState`.",
        "Saya dapat menggunakan `onClick`.",
        "Saya memahami proses re-render secara konseptual.",
        "Saya dapat memperbarui state berdasarkan nilai sebelumnya.",
      ],
      deliverable: "student-voting-app",
      demo: "voting",
    },

    /* ---------------------------------------------------- 05 */
    {
      num: 5, phase: 2, icon: "clipboard-list",
      part: "Part 3 — Building Interactive Applications",
      title: "Forms & Controlled Inputs",
      short: "Forms & Controlled Inputs",
      meeting: "Meeting 05 | Working with User Input",
      objective: "Siswa dapat mengelola form dan input pengguna menggunakan React state.",
      blocks: [
        { h: "5.1 Controlled Components" },
        { p: "Controlled input adalah elemen form yang nilainya dikendalikan oleh React state." },
        { analogy: "Bayangkan **sekretaris kelas** yang mencatat setiap kata ketua kelas di buku notulen (state). Papan pengumuman (input) selalu menampilkan isi buku itu. Jadi isi papan dan isi buku tidak pernah berbeda.", title: "Sekretaris dan buku notulen", icon: "📝" },
        { code: `import { useState } from "react";

function StudentForm() {
  const [name, setName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      alert("Name is required!");
      return;
    }

    alert(\`Welcome, \${name}!\`);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(event) =>
          setName(event.target.value)
        }
        placeholder="Enter your name"
      />

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default StudentForm;`, lang: "javascript", title: "StudentForm.jsx", run: "form" },

        { viz: "controlledLoop" },
        { h: "5.2 Why preventDefault()?" },
        { p: "Secara default, browser dapat melakukan navigasi atau memuat ulang halaman ketika form HTML disubmit." },
        { p: "`event.preventDefault()` mencegah perilaku default tersebut sehingga kita dapat menangani submit melalui JavaScript." },
        { p: "Tanpa `preventDefault()`, halaman akan reload dan semua isi state hilang sebelum kamu sempat memprosesnya." },

        { h: "5.3 Form Validation" },
        { p: "Validasi sederhana meliputi:" },
        { list: ["Required fields.", "Minimum text length.", "Valid email format.", "Selecting predefined options.", "Showing error messages."] },

        { h: "5.4 Organizing StudentForm" },
        { p: "Sekarang kita kembangkan contoh satu input menjadi **Student Registration Form** seperti demo. Form memiliki lima field: nama lengkap, kelas, email, bahasa pemrograman favorit, dan motivasi belajar coding." },
        { p: "Lanjutkan proyek **hsi-react-app** yang sudah dipakai di kelas. Komponen satu input `src/components/StudentForm.jsx` sudah dipanggil setelah `StudentList` di `App.jsx`. Kita akan mengembangkan komponen itu menjadi form lengkap, dengan style di `src/components/StudentForm.css`." },
        { code: `src/
├── assets/
├── components/
│   ├── StudentList.jsx
│   ├── StudentForm.jsx
│   ├── StudentForm.css
│   └── ...
├── App.jsx
├── App.css
├── index.css
└── main.jsx`, lang: "plaintext", title: "Struktur file" },
        { p: "`App.jsx` sudah berisi hero, sapaan, dan daftar siswa. Pertahankan bagian tersebut, lalu gunakan `<StudentForm />` yang sudah ada. `main.jsx` tetap mengimpor `index.css`, sedangkan `App.jsx` mengimpor `App.css`. Buka contoh lengkap di bagian 5.10 untuk melihat integrasinya." },
        { h: "5.5 Managing Multiple Inputs" },
        { p: "Lima input berarti lima nilai yang perlu diingat. Kita dapat mengelompokkannya dalam **satu objek state**. Semua nilai awal berupa string kosong agar input langsung memiliki nilai sejak render pertama." },
        { code: `const INITIAL_FORM = {
  fullName: "",
  grade: "",
  email: "",
  language: "",
  motivation: "",
};

const [form, setForm] = useState(INITIAL_FORM);`, lang: "javascript", title: "State untuk lima field" },
        { p: "Pada setiap input, samakan atribut `name` dengan key di state. `value` mengambil nilai dari state, sedangkan `onChange` menjalankan fungsi yang memperbaruinya." },
        { code: `<input
  name="fullName"
  value={form.fullName}
  onChange={handleChange}
/>

function handleChange(event) {
  const { name, value } = event.target;
  setForm((currentForm) => ({
    ...currentForm,
    [name]: value,
  }));
}`, lang: "javascript", title: "Satu handler untuk banyak input" },
        { list: ["`event.target` adalah elemen yang sedang diubah.", "`name` menunjukkan field mana yang berubah, misalnya `fullName`.", "`value` berisi nilai terbaru dari input tersebut.", "`...currentForm` menyalin field lain agar tetap tersimpan.", "`[name]: value` memperbarui key sesuai isi variabel `name`. Ini disebut *computed property name*."] },
        { analogy: "Bayangkan formulir sebagai **map berisi lima lembar data**. Saat nama berubah, kamu membuat salinan map lalu mengganti lembar nama. Lembar kelas, email, bahasa, dan motivasi ikut disalin agar tidak hilang.", title: "Satu map, lima data", icon: "📁" },
        { tip: "Jangan memakai `setForm({ fullName: value })` untuk mengganti satu field. State objek akan diganti seluruhnya sehingga field lain hilang. Jangan pula mengubah `form.fullName` secara langsung; buat objek baru melalui setter.", kind: "warn" },
        { h: "5.6 Select & Textarea" },
        { p: "`select` dan `textarea` juga bisa menjadi controlled input. Polanya tetap sama: `value` dari state dan `onChange` untuk memperbaruinya." },
        { code: `<select name="grade" value={form.grade} onChange={handleChange}>
  <option value="">— Pilih kelas —</option>
  <option value="X">X</option>
  <option value="XI">XI</option>
  <option value="XII">XII</option>
</select>

<textarea
  name="motivation"
  value={form.motivation}
  onChange={handleChange}
  placeholder="Kenapa ingin belajar coding?"
/>`, lang: "javascript", title: "Pilihan kelas dan motivasi" },
        { p: "Pilihan awal memiliki `value=\"\"` sehingga kita tahu siswa belum memilih kelas. Di React, pilihan aktif dikendalikan oleh `value` pada `select`. Isi textarea juga diberikan melalui `value`." },
        { h: "5.7 Showing Validation Errors" },
        { p: "Kita membutuhkan tiga state dengan tugas berbeda. `form` menyimpan isian yang sedang diedit, `errors` menyimpan pesan kesalahan, dan `submittedStudent` menyimpan salinan data yang berhasil disubmit." },
        { code: `const [form, setForm] = useState(INITIAL_FORM);
const [errors, setErrors] = useState({});
const [submittedStudent, setSubmittedStudent] = useState(null);`, lang: "javascript", title: "Pisahkan tugas setiap state" },
        { p: "Fungsi `validateForm(form)` pada contoh lengkap mengembalikan objek error. Setiap key sesuai nama field. `trim()` membantu mendeteksi input yang hanya berisi spasi dan menghitung panjang nama tanpa spasi di awal atau akhir." },
        { code: `const errors = {};

if (!form.fullName.trim()) {
  errors.fullName = "Nama wajib diisi.";
} else if (form.fullName.trim().length < 3) {
  errors.fullName = "Nama minimal tiga karakter.";
}

// Contoh tampilan pesan di bawah input:
{errors.fullName && <p>{errors.fullName}</p>}`, lang: "javascript", title: "Validasi nama dan pesan error" },
        { p: "Saat Submit ditekan, periksa semua field. Jika `Object.keys(nextErrors).length` lebih dari nol, hentikan proses dengan `return`. Jika tidak ada error, simpan salinan data ke `submittedStudent`." },
        { code: `function handleSubmit(event) {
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
}`, lang: "javascript", title: "Validasi sebelum menampilkan hasil" },
        { tip: "Contoh lengkap memakai `noValidate` pada form agar popup validasi bawaan browser tidak mendahului pesan error buatan React. Pemeriksaan email di contoh ini adalah pemeriksaan format sederhana, bukan bukti bahwa alamat email benar-benar ada.", kind: "key" },
        { p: "Hubungkan label ke input melalui `htmlFor` dan `id`. Pada contoh lengkap, `aria-invalid` menandai input yang salah dan `aria-describedby` menghubungkannya dengan pesan error. Jadi pesan tidak hanya dibedakan lewat warna." },
        { h: "5.8 Result Card & Reset" },
        { p: "Jika `submittedStudent` berisi data, tampilkan `<RegistrationResult />` dan kirim datanya melalui props. Sebelum submit berhasil, tampilkan petunjuk untuk mengisi form." },
        { code: `{submittedStudent ? (
  <StudentCard student={submittedStudent} />
) : (
  <p>Isi form, lalu tekan Submit.</p>
)}`, lang: "javascript", title: "Feedback setelah submit" },
        { p: "Di contoh lengkap, ketika siswa mengedit field, pesan error field tersebut dan hasil submit sebelumnya dibersihkan. Pesan yang hilang belum berarti data pasti valid; pemeriksaan dilakukan lagi saat Submit ditekan." },
        { code: `function handleReset() {
  setForm(INITIAL_FORM);
  setErrors({});
  setSubmittedStudent(null);
}

<button type="button" onClick={handleReset}>
  Reset
</button>`, lang: "javascript", title: "Reset seluruh state form" },
        { p: "Tombol Reset memakai `type=\"button\"` agar tidak men-submit form. Karena nilai input dikendalikan state, reset dilakukan dengan memperbarui state tersebut." },
        { h: "5.9 Component Styles" },
        { p: "Impor `./StudentForm.css` dari `src/components/StudentForm.jsx`. Pakai awalan class `student-form` agar nama class mudah dikenali dan selector hanya menargetkan bagian form ini." },
        { code: `import "./StudentForm.css";

// Di JSX:
<button className="student-form__button" type="submit">
  Submit
</button>`, lang: "javascript", title: "CSS milik komponen" },
        { code: `.student-form__button {
  font: inherit;
  padding: 9px 16px;
  border-radius: 9px;
}

.student-form__field input,
.student-form__field select,
.student-form__field textarea {
  width: 100%;
  font: inherit;
}`, lang: "css", title: "Style untuk elemen form" },
        { p: "CSS biasa tetap berlaku secara global meskipun diimpor dari komponen. Karena itu, hindari selector umum seperti `button`, `body`, atau `h1` saja untuk style khusus form. Selector di atas menyebut class milik `StudentForm`." },
        { p: "Proyek kelas sudah memiliki teks rata tengah dan tema gelap dari `index.css`. Contoh CSS memberi `text-align: left`, `color-scheme: light`, dan warna judul pada area `.student-form` agar isian tetap terbaca. Lebarnya mengikuti ruang yang tersedia di `#center`." },
        { h: "5.10 Complete Example" },
        { p: "Coba susun sendiri terlebih dahulu, lalu buka contoh lengkap berikut untuk membandingkan. Perbarui `src/components/StudentForm.jsx` dan tambahkan CSS di folder yang sama. Contoh `App.jsx` dan `main.jsx` mempertahankan konteks proyek kelas. Contoh ini memakai React dan CSS biasa tanpa library form tambahan." },
        { peek: "Lihat kode lengkap src/main.jsx", code: `import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)`, lang: "javascript", title: "src/main.jsx" },
        { peek: "Lihat kode lengkap src/App.jsx", code: `import heroImg from "./assets/hero.png";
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

export default App;`, lang: "javascript", title: "src/App.jsx" },
        { peek: "Lihat kode lengkap src/components/StudentForm.jsx", code: `import { useState } from "react";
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
  else if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email.trim())) {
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
      {error && <p className="student-form__error" id={\`\${id}-error\`}>{error}</p>}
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
              \`\${key}: \${JSON.stringify(value)}\`,
            ).join("\\n")}</pre>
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
}`, lang: "javascript", title: "src/components/StudentForm.jsx" },
        { peek: "Lihat kode lengkap src/components/StudentForm.css", code: `.student-form {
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
}`, lang: "css", title: "src/components/StudentForm.css" },
        { p: "`StudentField` dan `RegistrationResult` adalah komponen kecil di dalam file `StudentForm.jsx`. Nama hasil pendaftaran dibedakan dari `StudentCard.jsx` yang sudah ada di proyek dari pelajaran sebelumnya." },
        { tip: "Data pendaftaran hanya tersimpan selama halaman ini terbuka. Memuat ulang halaman akan menghapus state. Gunakan data contoh ketika berlatih di kelas.", kind: "tip" },
        { h: "5.11 Try It Yourself" },
        { olist: ["Submit form kosong dan baca pesan error pada setiap field.", "Isi nama dengan dua karakter dan coba email `siswa@`. Perbaiki keduanya, lalu lengkapi pilihan dan motivasi.", "Amati panel state: setiap ketikan dan pilihan harus memperbarui field yang tepat tanpa menghapus field lain.", "Submit data valid. Cocokkan isi kartu hasil dengan isian form.", "Edit satu field, lalu tekan Reset. Periksa bahwa isian, error, dan hasil kembali kosong."] },
        { p: "Sudah berjalan? Tambahkan penghitung karakter motivasi dan validasi minimal 10 karakter. Jelaskan kepada temanmu mengapa `[name]` memakai tanda kurung siku dan mengapa field lain membutuhkan `...currentForm`." },

        { recap: [
          "Controlled input: `value` dari state, `onChange` mengubah state.",
          "`event.target.value` berisi teks yang sedang diketik.",
          "`event.preventDefault()` mencegah halaman reload saat submit.",
          "Validasi dulu sebelum memproses data, dan tampilkan pesan error yang jelas.",
          "Update satu field objek dengan menyalin state lama: `{ ...previous, [name]: value }`.",
          "Pisahkan isian, error, dan hasil submit; reset ketiganya saat tombol Reset ditekan.",
          "Simpan form di StudentForm.jsx dan gunakan class khusus pada StudentForm.css.",
        ] },
      ],
      practice: {
        intro: "Buat **Student Registration Form**. Fields:",
        items: ["Full Name", "Class", "Email", "Favorite Programming Language", "Motivation to Learn Coding"],
      },
      challenge: [
        "Semua field wajib diisi.",
        "Nama minimal tiga karakter.",
        "Tampilkan pesan error yang jelas.",
        "Setelah berhasil, tampilkan data siswa pada card.",
        "Tambahkan tombol reset form.",
      ],
      assess: [
        "Saya memahami controlled input.",
        "Saya mampu menggunakan `onChange`.",
        "Saya memahami `onSubmit`.",
        "Saya dapat membuat validasi.",
        "Saya mampu menampilkan feedback kepada pengguna.",
      ],
      deliverable: "student-registration",
      demo: "form",
    },

    /* ---------------------------------------------------- 06 */
    {
      num: 6, phase: 2, icon: "list-checks",
      part: "Part 3 — Building Interactive Applications",
      title: "State Lifting & CRUD Fundamentals",
      short: "State Lifting & CRUD",
      meeting: "Meeting 06 | Managing Shared Data",
      objective: "Siswa dapat mengelola daftar data, melakukan operasi CRUD, dan membagikan state antarkomponen.",
      blocks: [
        { h: "6.1 What is CRUD?" },
        { p: "CRUD adalah empat operasi dasar untuk mengelola data." },
        { table: {
          head: ["Operation", "Meaning", "Example"],
          rows: [
            ["**Create**", "Menambah data", "Add Task"],
            ["**Read**", "Membaca data", "Show Task List"],
            ["**Update**", "Mengubah data", "Edit / Complete Task"],
            ["**Delete**", "Menghapus data", "Remove Task"],
          ],
        } },

        { h: "6.2 Updating Arrays in State" },
        { code: `import { useState } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState([]);

  function addTask(title) {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    setTasks((previous) => [
      ...previous,
      newTask,
    ]);
  }

  function deleteTask(id) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  function toggleTask(id) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  return (
    <div>
      <button onClick={() => addTask("Learn React")}>
        Add Example Task
      </button>

      {tasks.map((task) => (
        <div key={task.id}>
          <span>{task.title}</span>

          <button onClick={() => toggleTask(task.id)}>
            {task.completed ? "Undo" : "Complete"}
          </button>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskManager;`, lang: "javascript", title: "TaskManager.jsx", run: "tasks" },

        { analogy: "Mengubah state itu seperti **Save As** di Word: buat salinan baru yang sudah diedit, lalu serahkan ke React. Jangan mencoret dokumen asli (mutasi), karena React hanya mengecek *apakah dokumennya baru*.", title: "Save As, bukan coret-coret", icon: "📄" },
        { viz: "immutable" },
        { h: "6.3 What is Lifting State Up?" },
        { p: "Ketika dua komponen membutuhkan data yang sama, state biasanya ditempatkan di parent terdekat yang menaungi keduanya." },
        { p: "Contoh:" },
        { code: `TaskManager
├── TaskForm
│   └── onAddTask()
├── TaskFilters
│   └── currentFilter
└── TaskList
    ├── tasks
    ├── onComplete()
    └── onDelete()`, lang: "plaintext", title: "Lifting State Up" },
        { p: "Parent menjadi pemilik state, sementara child menerima data dan callback melalui props." },
        { analogy: "Seperti **wali kelas** yang memegang buku absen. Ketua kelas (TaskForm) melapor ke wali kelas kalau ada yang baru. Wali kelas mencatat, lalu memberi salinan daftar terbaru ke papan kelas (TaskList).", title: "Wali kelas pegang buku absen", icon: "👩‍🏫" },
        { viz: "liftState" },

        { h: "6.4 Building TaskManager" },
        { p: "Sekarang kita lengkapi contoh menjadi **Student Task Manager**: tambah, tampilkan, edit, tandai selesai, hapus, dan filter tugas. Lanjutkan proyek **hsi-react-app** yang sudah dipakai di kelas." },
        { p: "Tambahkan `TaskManager.jsx` dan `TaskManager.css` di `src/components/`. Import `TaskManager` pada `App.jsx`, lalu panggil setelah `<StudentForm />`. Hero, sapaan, daftar siswa, dan form pendaftaran tetap ikut ditampilkan." },
        { code: `src/
├── components/
│   ├── StudentList.jsx
│   ├── StudentForm.jsx
│   ├── TaskManager.jsx
│   ├── TaskManager.css
│   └── ...
├── App.jsx
├── App.css
├── index.css
└── main.jsx`, lang: "plaintext", title: "Struktur proyek kelas" },
        { p: "Komponen anak ditulis dalam file yang sama agar mudah dipelajari bersama. `TaskManager` memiliki state daftar tugas dan filter. `TaskForm` mengirim judul melalui callback, `TaskFilters` mengirim pilihan filter, dan `TaskList` menerima daftar yang akan ditampilkan." },
        { h: "6.5 Create & Read" },
        { p: "`TaskForm` memiliki state input sendiri. Saat Submit ditekan, cegah reload dengan `preventDefault()`, periksa `title.trim()`, lalu panggil `onAddTask(cleanTitle)`. Input kosong atau hanya spasi harus menampilkan pesan error." },
        { code: `function addTask(title) {
  const newTask = {
    id: crypto.randomUUID(),
    title,
    completed: false,
  };
  setTasks((previous) => [...previous, newTask]);
}`, lang: "javascript", title: "Parent menambahkan tugas" },
        { p: "Parent menambahkan objek baru dengan spread array. `TaskList` kemudian memakai `map()` untuk menampilkan setiap tugas. Gunakan `task.id` sebagai key agar React mengenali tugas yang sama ketika daftar berubah." },
        { tip: "Buat ID satu kali ketika tugas ditambahkan, bukan setiap render. `crypto.randomUUID()` dapat dipakai pada localhost atau HTTPS.", kind: "key" },
        { h: "6.6 Edit, Complete & Delete" },
        { p: "`TaskItem` menyimpan `draftTitle` saat tombol Edit ditekan. Mengetik belum mengubah judul di parent. Simpan memeriksa judul, lalu memanggil `onEditTask(task.id, cleanTitle)`. Batal menutup editor tanpa menyimpan." },
        { code: `function editTask(id, title) {
  setTasks((previous) => previous.map((task) =>
    task.id === id ? { ...task, title } : task,
  ));
}`, lang: "javascript", title: "Edit tugas berdasarkan ID" },
        { p: "Checkbox memakai `checked` karena status selesai berupa boolean. Ketika diklik, callback mengirim ID ke parent dan `toggleTask` membalik nilai `completed`. Array baru dibuat dengan `map()` dan objek tugas yang berubah disalin dengan spread." },
        { code: `<input
  type="checkbox"
  checked={task.completed}
  onChange={() => onToggleTask(task.id)}
/>`, lang: "javascript", title: "Controlled checkbox" },
        { p: "Untuk menghapus, `onDeleteTask` mengirim ID ke parent. `filter()` menghasilkan array tanpa tugas yang dipilih. Jangan mengubah array state langsung dengan `splice()` atau `push()`." },
        { h: "6.7 Filters, Counter & Empty State" },
        { p: "Simpan pilihan filter di state: `all`, `active`, atau `completed`. Daftar yang terlihat dan jumlah tugas selesai cukup dihitung dari `tasks` setiap render; keduanya tidak perlu state tambahan." },
        { code: `const visibleTasks = tasks.filter((task) => {
  if (filter === "active") return !task.completed;
  if (filter === "completed") return task.completed;
  return true;
});

const completedCount = tasks.filter((task) => task.completed).length;`, lang: "javascript", title: "Hitung tampilan dari state utama" },
        { p: "Filter tampilan tidak menghapus data dari state. Jika daftar hasil filter kosong, tampilkan empty state. Saat filter Selesai dipilih, tugas baru belum terlihat karena status awalnya belum selesai. Pilih Semua untuk melihatnya." },
        { tip: "Mengganti filter dapat melepas komponen tugas yang keluar dari tampilan. Draft edit lokal pada tugas itu ikut hilang, sedangkan data yang sudah disimpan tetap ada di parent.", kind: "tip" },
        { h: "6.8 Complete Example" },
        { p: "Coba susun alurnya dahulu, lalu buka kode lengkap untuk membandingkan. Buat dua file komponen berikut dan tambahkan import serta pemanggilan pada `App.jsx` sesuai konteks proyek kelas. `main.jsx` tetap mengimpor `index.css` dan merender `App`." },
        { peek: "Lihat kode lengkap src/components/TaskManager.jsx", code: `import { useState } from "react";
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
  const inputId = \`edit-task-\${task.id}\`;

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
            aria-describedby={error ? \`\${inputId}-error\` : undefined} />
          {error && <p className="task-manager__error" id={\`\${inputId}-error\`} role="alert">{error}</p>}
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
            <button type="button" onClick={startEditing} aria-label={\`Edit tugas \${task.title}\`}>Edit</button>
            <button className="task-manager__danger" type="button"
              onClick={() => onDeleteTask(task.id)} aria-label={\`Hapus tugas \${task.title}\`}>Hapus</button>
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
}`, lang: "javascript", title: "src/components/TaskManager.jsx" },
        { peek: "Lihat kode lengkap src/components/TaskManager.css", code: `.task-manager {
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
}`, lang: "css", title: "src/components/TaskManager.css" },
        { peek: "Lihat kode lengkap src/App.jsx", code: `import heroImg from "./assets/hero.png";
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

export default App;`, lang: "javascript", title: "src/App.jsx" },
        { p: "Semua style menargetkan area `.task-manager`. Area ini memakai teks rata kiri, warna judul, dan `color-scheme: light` agar tetap terbaca di dalam layout serta tema bawaan proyek kelas." },
        { tip: "Data hanya disimpan di state. Refresh halaman akan mengosongkan daftar; contoh ini belum memakai API atau penyimpanan permanen.", kind: "tip" },
        { h: "6.9 Try It Yourself" },
        { olist: ["Tambah dua tugas, lalu coba judul kosong atau hanya spasi. Pastikan input kosong ditolak.", "Edit satu judul dan Simpan. Edit lagi lalu Batal; judul tersimpan harus tetap sama.", "Centang satu tugas dan periksa counter. Lepaskan centang untuk membatalkannya.", "Pilih Semua, Belum selesai, dan Selesai. Kembali ke Semua untuk memastikan data tetap ada.", "Hapus satu tugas dan periksa tugas lain tetap ada. Hapus semua tugas untuk melihat empty state."] },
        { p: "Diskusikan: mengapa checkbox memakai `checked`, mengapa draft edit berada di `TaskItem`, dan apa perbedaan `filter()` untuk tampilan dengan `filter()` di dalam setter state?" },
        { p: "Sudah berhasil? Tambahkan prioritas Low, Medium, dan High, atau pisahkan komponen anak ke file masing-masing. Pertahankan alur props turun dan callback naik." },

        { recap: [
          "CRUD = Create, Read, Update, Delete.",
          "Jangan ubah array state secara langsung. Buat array baru: `[...tasks, baru]`, `map()`, `filter()`.",
          "Kalau beberapa komponen butuh data yang sama, simpan state di parent terdekat.",
          "Data turun lewat props, perubahan naik lewat callback.",
        ] },
      ],
      practice: {
        intro: "Bangun **Student Task Manager**. Minimum features:",
        items: ["Add task.", "View tasks.", "Edit task.", "Mark as completed.", "Delete task.", "Filter all, active, and completed tasks."],
      },
      challenge: [
        "Tambahkan priority: Low, Medium, High.",
        "Tambahkan counter tugas selesai.",
        "Tampilkan empty state.",
        "Pisahkan UI menjadi minimal tiga komponen.",
        "Pastikan semua update menggunakan state secara immutable.",
      ],
      assess: [
        "Saya memahami operasi CRUD.",
        "Saya mampu mengelola arrays dalam state.",
        "Saya dapat menggunakan `map()` dan `filter()` untuk update.",
        "Saya memahami konsep immutability.",
        "Saya mampu menerapkan lifting state up.",
      ],
      milestone: "Mini Project 02 Completed: Task Manager",
      demo: "tasks",
    },

    /* ---------------------------------------------------- 07 */
    {
      num: 7, phase: 3, icon: "globe",
      part: "Part 4 — Real-World React",
      title: "Fetching Data from APIs",
      short: "API & useEffect",
      meeting: "Meeting 07 | Connecting to External Data",
      objective: "Siswa dapat mengambil data dari API dan menangani loading, success, serta error states.",
      blocks: [
        { h: "7.1 What is an API?" },
        { p: "API (*Application Programming Interface*) memungkinkan aplikasi berkomunikasi dengan sistem lain." },
        { analogy: "API seperti **pelayan restoran**. Kamu (aplikasi React) tidak masuk ke dapur (server). Kamu memesan lewat pelayan (HTTP request), lalu pelayan membawakan makanan (data JSON). Kadang pesanan lama datang, kadang gagal, jadi aplikasi harus siap dengan *loading* dan *error*.", title: "Pelayan restoran", icon: "🍽️" },
        { p: "Contoh alur:" },
        { flow: ["React Application", "HTTP Request", "Public API", "JSON Response", "React State", "Rendered UI"] },

        { h: "7.2 Fetching Data with useEffect" },
        { code: `import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}

export default UserList;`, lang: "javascript", title: "UserList.jsx", run: "users" },

        { viz: "fetchStates" },
        { h: "7.3 Understanding useEffect" },
        { p: "`useEffect` digunakan untuk menyinkronkan komponen dengan sistem eksternal, misalnya permintaan jaringan." },
        { p: "Tiga hal yang perlu dipahami:" },
        { olist: ["Effect function.", "Dependency array.", "Cleanup function."] },
        { viz: "effectLife" },
        { tip: "Jangan menggunakan `useEffect` untuk setiap perhitungan biasa. Jika nilai dapat dihitung langsung dari props atau state saat render, biasanya tidak perlu Effect.", kind: "warn" },

        { recap: [
          "API = cara aplikasi meminta data ke server. Hasilnya biasanya JSON.",
          "Selalu siapkan tiga keadaan: **loading**, **success**, **error**.",
          "`useEffect` berjalan setelah render, dan diulang hanya jika dependency berubah.",
          "Cleanup membatalkan pekerjaan lama sebelum effect diulang atau komponen hilang.",
        ] },
      ],
      practice: {
        intro: "Buat **Public API Explorer** menggunakan JSONPlaceholder atau API publik lainnya. Fitur:",
        items: ["Fetch data.", "Display data cards.", "Search/filter data.", "Loading indicator.", "Error message.", "Empty results message."],
      },
      challenge: [
        "Tambahkan tombol refresh.",
        "Tampilkan jumlah data.",
        "Buat pesan ketika koneksi gagal.",
        "Pisahkan logic API dari komponen presentasi.",
      ],
      assess: [
        "Saya memahami API dan JSON.",
        "Saya dapat menggunakan `fetch`.",
        "Saya memahami `async/await`.",
        "Saya memahami kegunaan `useEffect`.",
        "Saya dapat menangani loading dan error.",
        "Saya memahami alasan cleanup pada permintaan API.",
      ],
      deliverable: "public-api-explorer",
      demo: "api",
    },

    /* ---------------------------------------------------- 08 */
    {
      num: 8, phase: 3, icon: "route",
      part: "Part 4 — Real-World React",
      title: "React Router & Navigation",
      short: "React Router",
      meeting: "Meeting 08 | Building Multi-Page Experiences",
      objective: "Siswa dapat membangun navigasi antarhalaman menggunakan React Router.",
      blocks: [
        { h: "8.1 What is SPA?" },
        { p: "SPA berarti **Single Page Application**." },
        { p: "Dalam aplikasi React, perpindahan antarhalaman dapat dilakukan melalui client-side routing tanpa selalu memuat ulang seluruh dokumen HTML." },
        { analogy: "Website biasa seperti **membuka file presentasi baru** setiap pindah topik. SPA seperti **pindah slide** di file yang sama: cepat, dan semua yang sudah terbuka tetap di tempatnya.", title: "Pindah slide, bukan buka file baru", icon: "🎞️" },
        { viz: "spaVsMpa" },

        { h: "8.2 Install React Router" },
        { code: `npm install react-router`, lang: "bash", title: "Terminal" },

        { h: "8.3 Basic Routing" },
        { p: "Dalam `main.jsx`, bungkus aplikasi dengan BrowserRouter." },
        { code: `import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);`, lang: "javascript", title: "src/main.jsx" },
        { p: "Kemudian `App.jsx`:" },
        { code: `import {
  Routes,
  Route,
  Link,
} from "react-router";

function Home() {
  return <h1>Home Page</h1>;
}

function Students() {
  return <h1>Student Directory</h1>;
}

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/students">Students</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/students"
          element={<Students />}
        />
        <Route
          path="*"
          element={<h1>404 — Page Not Found</h1>}
        />
      </Routes>
    </>
  );
}

export default App;`, lang: "javascript", title: "src/App.jsx", run: "router" },

        { h: "8.4 Dynamic Routes" },
        { p: "React Router juga mendukung URL dinamis." },
        { p: "Contoh:" },
        { code: `/students/1
/students/2
/students/3`, lang: "plaintext", title: "URL" },
        { p: "Gunakan route parameter untuk mengidentifikasi siswa berdasarkan ID." },
        { viz: "routeMatch" },

        { recap: [
          "SPA mengganti konten tanpa memuat ulang seluruh halaman.",
          "`<BrowserRouter>` membungkus aplikasi, `<Routes>` + `<Route>` memetakan URL ke komponen.",
          "Pakai `<Link>` untuk pindah halaman, bukan `<a href>`.",
          "`/students/:id` + `useParams()` untuk halaman detail.",
        ] },
      ],
      practice: {
        intro: "Buat aplikasi dengan empat halaman:",
        items: ["Home", "Students", "Tasks", "About"],
        ordered: true,
      },
      challenge: [
        "Buat navbar.",
        "Tandai menu yang sedang aktif.",
        "Buat halaman 404.",
        "Tambahkan halaman detail siswa.",
      ],
      assess: [
        "Saya memahami konsep SPA.",
        "Saya dapat menginstal React Router.",
        "Saya dapat menggunakan Link.",
        "Saya dapat membuat Routes dan Route.",
        "Saya memahami konsep dynamic routing.",
      ],
      deliverable: "school-multipage-app",
      demo: "router",
    },

    /* ---------------------------------------------------- 09 */
    {
      num: 9, phase: 3, icon: "database",
      part: "Part 4 — Real-World React",
      title: "Local Storage & Reusable Logic",
      short: "Local Storage & Custom Hooks",
      meeting: "Meeting 09 | Keeping Data After Refresh",
      objective: "Siswa mampu menyimpan data sederhana pada browser dan memahami dasar reusable logic melalui custom hooks.",
      blocks: [
        { h: "9.1 What is Local Storage?" },
        { p: "Local Storage adalah fitur browser yang menyimpan data berbentuk string pada perangkat pengguna untuk origin website tertentu." },
        { analogy: "State itu seperti **tulisan di papan tulis**: dihapus setiap kali kelas selesai (halaman di-refresh). Local Storage seperti **buku catatan di laci meja**: besok masih ada. Karena laci hanya muat teks, array dan object harus \"dilipat\" dulu jadi teks dengan `JSON.stringify`.", title: "Papan tulis vs buku di laci", icon: "🗄️" },
        { p: "Contoh:" },
        { code: `localStorage.setItem("name", "Ahmad");

const name = localStorage.getItem("name");

console.log(name);`, lang: "javascript", run: "lsName" },
        { p: "Untuk menyimpan array atau object:" },
        { code: `const tasks = [
  { id: 1, title: "Learn React" },
];

localStorage.setItem(
  "tasks",
  JSON.stringify(tasks)
);`, lang: "javascript", run: "lsTasks" },
        { p: "Untuk membaca kembali:" },
        { code: `const savedTasks = JSON.parse(
  localStorage.getItem("tasks") || "[]"
);`, lang: "javascript", run: "lsRead" },

        { h: "9.2 Combining React State & Local Storage" },
        { code: `import { useEffect, useState } from "react";

function Notes() {
  const [note, setNote] = useState(() => {
    return localStorage.getItem("my-note") || "";
  });

  useEffect(() => {
    localStorage.setItem("my-note", note);
  }, [note]);

  return (
    <textarea
      value={note}
      onChange={(event) =>
        setNote(event.target.value)
      }
      placeholder="Write your note..."
    />
  );
}

export default Notes;`, lang: "javascript", title: "Notes.jsx", run: "notes" },
        { p: "Lazy initialization membantu membaca nilai awal ketika state dibuat." },

        { viz: "storageCycle" },
        { h: "9.3 Introduction to Custom Hooks" },
        { p: "Custom hooks adalah function yang diawali dengan `use` dan menggunakan React Hooks untuk membagikan logic antarkomponen." },
        { analogy: "Custom hook seperti **resep andalan** yang ditulis sekali, lalu bisa dipakai di dapur mana saja. Komponen `Notes`, `Tasks`, atau `Settings` cukup memanggil `useLocalStorage` tanpa menulis ulang logic simpan-baca.", title: "Resep yang bisa dipakai ulang", icon: "📒" },
        { p: "Contoh `useLocalStorage`:" },
        { code: `import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);

    if (saved === null) return initialValue;

    try {
      return JSON.parse(saved);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      key,
      JSON.stringify(value)
    );
  }, [key, value]);

  return [value, setValue];
}`, lang: "javascript", title: "src/hooks/useLocalStorage.js" },
        { p: "Contoh ini digunakan untuk memperkenalkan reusable logic pada aplikasi browser sederhana." },
        { tip: "Jangan menyimpan password, token rahasia, atau informasi sensitif pada Local Storage. Data juga tidak otomatis tersinkron antarperangkat.", kind: "warn" },

        { recap: [
          "State hilang saat refresh. Local Storage tetap ada di browser.",
          "Simpan dengan `JSON.stringify`, baca dengan `JSON.parse`.",
          "Lazy initialization `useState(() => …)` membaca data hanya sekali saat awal.",
          "Custom hook (`useSesuatu`) = logic yang dibungkus supaya bisa dipakai ulang. Jangan simpan data rahasia di Local Storage.",
        ] },
      ],
      practice: {
        intro: "Bangun **Student Notes App**. Fitur:",
        items: ["Create note.", "Edit note.", "Delete note.", "Save to Local Storage.", "Load saved notes.", "Search notes."],
      },
      challenge: [
        "Tambahkan waktu pembuatan note.",
        "Tambahkan kategori note.",
        "Buat reusable `useLocalStorage` hook.",
        "Tambahkan tombol clear all dengan konfirmasi.",
      ],
      assess: [
        "Saya memahami Local Storage.",
        "Saya dapat menggunakan JSON.stringify.",
        "Saya dapat menggunakan JSON.parse.",
        "Saya memahami penyimpanan data yang persisten.",
        "Saya memahami dasar custom hooks.",
      ],
      milestone: "Mini Project 03 Completed: Student Notes / API Explorer Extension",
      demo: "notes",
    },

    /* ---------------------------------------------------- 10 */
    {
      num: 10, phase: 4, icon: "palette",
      part: "Part 5 — Build & Ship",
      title: "Styling, Tailwind CSS & Project Structure",
      short: "Tailwind CSS & Architecture",
      meeting: "Meeting 10 | Building a Modern Dashboard UI",
      objective: "Siswa mampu membuat UI responsif dan mengorganisasi komponen dengan rapi.",
      blocks: [
        { h: "10.1 Styling Options in React" },
        { p: "Beberapa pendekatan styling:" },
        { list: ["Regular CSS", "CSS Modules", "Inline Styles", "Utility-first CSS seperti Tailwind"], cols: true },
        { p: "Untuk program ini, kita menggunakan **Tailwind CSS**." },

        { h: "10.2 Installing Tailwind CSS" },
        { code: `npm install tailwindcss @tailwindcss/vite`, lang: "bash", title: "Terminal" },
        { p: "Konfigurasi `vite.config.js`:" },
        { code: `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
});`, lang: "javascript", title: "vite.config.js" },
        { p: "Tambahkan ke `src/index.css`:" },
        { code: `@import "tailwindcss";`, lang: "css", title: "src/index.css" },

        { h: "10.3 Using Tailwind" },
        { code: `function WelcomeCard() {
  return (
    <div className="rounded-2xl bg-blue-50 p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-blue-900">
        Welcome, Student!
      </h2>

      <p className="mt-2 text-slate-600">
        Keep building amazing things.
      </p>
    </div>
  );
}

export default WelcomeCard;`, lang: "javascript", title: "WelcomeCard.jsx", run: "welcome" },

        { viz: "utilityAnatomy" },
        { h: "10.4 Responsive Design" },
        { p: "Contoh:" },
        { code: `<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</div>`, lang: "javascript", run: "grid" },
        { list: ["Mobile: satu kolom.", "Medium screen dan lebih besar: tiga kolom."] },
        { p: "Awalan `md:` artinya: berlaku mulai layar medium (lebar 768px ke atas). Tailwind berpikir **mobile-first**: tulis gaya untuk HP dulu, lalu tambahkan awalan seperti `md:` atau `lg:` untuk layar yang lebih besar." },

        { h: "10.5 Recommended Folder Structure" },
        { code: `src/
├── assets/
├── components/
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   └── StatCard.jsx
├── pages/
│   ├── Home.jsx
│   ├── Students.jsx
│   └── Tasks.jsx
├── hooks/
│   └── useLocalStorage.js
├── data/
│   └── students.js
├── App.jsx
├── index.css
└── main.jsx`, lang: "plaintext", title: "Folder Structure" },
        { p: "Struktur ini adalah contoh yang dapat disesuaikan. Tidak semua proyek harus memiliki folder yang sama." },

        { recap: [
          "Tailwind = utility class kecil yang digabung langsung di `className`.",
          "Mobile-first: gaya tanpa awalan untuk HP, `md:` / `lg:` untuk layar besar.",
          "Buat komponen UI yang reusable, misalnya `StatCard`.",
          "Rapikan folder: `components/`, `pages/`, `hooks/`, `data/`.",
        ] },
      ],
      practice: {
        intro: "Buat dashboard layout:",
        items: ["Header.", "Sidebar / Navigation.", "Statistics cards.", "Main content.", "Footer."],
      },
      challenge: [
        "Gunakan tema putih, navy, dan kuning keemasan.",
        "Pastikan layout responsif.",
        "Buat reusable `StatCard`.",
        "Tambahkan empty state yang informatif.",
      ],
      assess: [
        "Saya dapat menginstal Tailwind CSS.",
        "Saya memahami utility classes.",
        "Saya dapat membuat layout responsive.",
        "Saya dapat menyusun folder proyek dengan rapi.",
        "Saya memahami manfaat reusable UI components.",
      ],
      deliverable: "school-dashboard-layout",
      demo: "responsive",
    },

    /* ---------------------------------------------------- 11 */
    {
      num: 11, phase: 4, icon: "trophy",
      part: "Part 5 — Build & Ship",
      title: "Final Project Development",
      short: "Final Project",
      meeting: "Meeting 11 | Integrating Everything",
      objective: "Siswa mampu mengintegrasikan pengetahuan React menjadi satu aplikasi lengkap.",
      blocks: [
        { banner: "🏆 Final Project: HSI-BS School Dashboard", text: "Di bab ini, kita pakai dashboard sekolah sebagai contoh. Untuk Tugas Akhir React Vibe Coding, kamu boleh memilih tema sendiri dan mengikuti syarat di panduan tugas." },
        { links: [["Buka panduan Tugas Akhir · React Vibe Coding", "#/tugas-akhir"]] },
        { h: "11.1 Project Features" },
        { features: [
          ["house", "Dashboard Home", ["Welcome message.", "Statistics cards.", "Task summary.", "Student information summary."]],
          ["users", "Student Directory", ["Student list.", "Search student.", "Filter by class.", "Student detail page."]],
          ["circle-check", "Task Management", ["Add task.", "Edit task.", "Complete task.", "Delete task.", "Task status filtering.", "Local Storage persistence."]],
          ["chart-column", "Statistics", ["Total students.", "Total tasks.", "Completed tasks.", "Basic data visualization menggunakan Chart.js."]],
          ["compass", "Navigation", ["React Router.", "Active navigation indication.", "Not Found page."]],
          ["smartphone", "Responsive Design", ["Mobile-friendly.", "Desktop-friendly.", "Consistent styling."]],
        ] },

        { viz: "projectMap" },
        { h: "11.2 Project Architecture" },
        { code: `HSI-BS School Dashboard
│
├── Home Page
│   ├── Welcome Banner
│   ├── Stats Cards
│   └── Task Overview
│
├── Students Page
│   ├── Search Bar
│   ├── Class Filter
│   ├── Student List
│   └── Student Detail
│
├── Tasks Page
│   ├── Task Form
│   ├── Task Filters
│   └── Task List
│
└── About Page`, lang: "plaintext", title: "Architecture" },

        { h: "11.3 Project Workflow" },
        { steps: [
          ["Planning", "Buat daftar fitur dan sketsa tampilan."],
          ["Component Breakdown", "Identifikasi komponen yang dapat digunakan kembali."],
          ["Build Static UI", "Bangun tampilan dengan JSX dan Tailwind."],
          ["Add Interaction", "Gunakan props, events, dan state."],
          ["Connect Data", "Hubungkan dummy data, API jika diperlukan, dan Local Storage."],
          ["Test", "Periksa setiap fitur secara manual."],
          ["Refactor", "Rapikan kode, penamaan, dan struktur file."],
        ] },

        { h: "11.4 Code Quality Checklist" },
        { checklist: [
          "Components have meaningful names.",
          "State is updated correctly.",
          "Lists have stable keys.",
          "No unnecessary direct DOM manipulation.",
          "Forms have validation.",
          "Loading and error states are handled.",
          "Layout works on mobile.",
          "No unnecessary console errors.",
          "No sensitive credentials in source code.",
        ], key: "quality" },

        { recap: [
          "Final project menggabungkan semua bab, tanpa materi baru.",
          "Rencanakan dulu: fitur, halaman, komponen, dan data.",
          "Kerjakan sedikit demi sedikit, commit sesering mungkin.",
          "Cek checklist kualitas kode sebelum Demo Day.",
        ] },
      ],
      practice: {
        intro: "Bangun **HSI-BS School Dashboard** mengikuti 7 langkah Project Workflow di atas — dari planning hingga refactor.",
      },
      challengeIntro: "Tambahkan minimal satu fitur unik yang tidak dicontohkan mentor. Contoh:",
      challenge: ["Dark mode.", "Favorite students.", "Task priority.", "Search by skill.", "User profile settings."],
      challengeUnordered: true,
      assess: [
        "Saya sudah membuat daftar fitur dan sketsa tampilan.",
        "Saya sudah memecah UI menjadi komponen reusable.",
        "Fitur utama aplikasi saya sudah berfungsi.",
        "Saya sudah menguji setiap fitur secara manual.",
        "Saya sudah menambahkan minimal satu fitur unik.",
      ],
      deliverable: "Functional final project",
      demo: "planner",
    },

    /* ---------------------------------------------------- 12 */
    {
      num: 12, phase: 4, icon: "cloud-upload",
      part: "Part 5 — Build & Ship",
      title: "Deployment, Presentation & Demo Day",
      short: "Deployment & Demo Day",
      meeting: "Meeting 12 | From Localhost to the Internet",
      objective: "Siswa dapat mempublikasikan aplikasi dan menjelaskan hasil pengembangannya.",
      blocks: [
        { h: "12.1 Production Build" },
        { p: "Jalankan:" },
        { code: `npm run build`, lang: "bash", title: "Terminal" },
        { p: "Vite akan menghasilkan folder `dist/` berisi hasil production build." },
        { analogy: "`npm run dev` itu seperti **dapur saat memasak**: berantakan tapi enak untuk mencoba-coba. `npm run build` itu **mengemas makanan ke kotak** yang rapi dan ringan, siap dikirim ke pembeli (hosting).", title: "Dapur vs kotak bekal", icon: "🍱" },
        { viz: "buildShrink" },
        { p: "Untuk memeriksa secara lokal:" },
        { code: `npm run preview`, lang: "bash", title: "Terminal" },
        { p: "Pastikan seluruh fitur berjalan sebelum deployment." },

        { h: "12.2 Deployment" },
        { p: "Platform yang bisa digunakan: **Vercel** dan **Netlify**." },
        { p: "Secara umum:" },
        { olist: [
          "Push repository ke GitHub.",
          "Hubungkan repository ke platform hosting.",
          "Gunakan build command `npm run build`.",
          "Gunakan output directory `dist`.",
          "Jalankan deployment.",
          "Periksa URL hasil deployment.",
        ] },
        { tip: "Untuk aplikasi dengan client-side routing, pastikan hosting dikonfigurasi agar deep link menuju aplikasi React, bukan menghasilkan server-side 404.", kind: "warn" },

        { h: "12.3 Writing README.md" },
        { p: "Contoh:" },
        { code: `# HSI-BS School Dashboard

A student dashboard built with React.js.

## Features

- Student Directory
- Task Manager
- Statistics
- Responsive UI

## Tech Stack

- React.js
- Vite
- Tailwind CSS
- React Router

## Installation

\`\`\`bash
npm install
npm run dev
\`\`\``, lang: "markdown", title: "README.md" },
        { p: "README juga sebaiknya memuat screenshot, fitur utama, dan link demo aplikasi." },

        { h: "🎤 Demo Day Presentation" },
        { p: "Setiap siswa atau kelompok mempresentasikan:" },
        { olist: [
          "Project introduction.",
          "Problem and proposed solution.",
          "Application features.",
          "Live demonstration.",
          "React concepts used.",
          "Challenges and lessons learned.",
        ] },
        { tip: "**Recommended presentation time:** 5–7 menit per kelompok.", kind: "tip" },

        { recap: [
          "`npm run build` menghasilkan folder `dist/` yang siap online. Cek dulu dengan `npm run preview`.",
          "Deploy: push ke GitHub → hubungkan ke Vercel/Netlify → build `npm run build`, output `dist`.",
          "Aplikasi dengan router butuh pengaturan rewrite supaya deep link tidak 404.",
          "README yang baik + presentasi yang jelas = proyekmu mudah dipahami orang lain.",
        ] },
      ],
      practice: {
        intro: "Build, preview, dan deploy **HSI-BS School Dashboard** ke Vercel atau Netlify. Lengkapi dengan README.md yang memuat screenshot, fitur utama, dan link demo.",
      },
      challengeIntro: "**Final Challenge** — Setiap siswa harus dapat menjelaskan (klik kartu untuk petunjuk):",
      flipChallenge: [
        ["Mengapa aplikasi menggunakan components?", "Agar UI terbagi menjadi bagian kecil yang punya tampilan & logika sendiri, mudah dikelola, dan bisa dipakai ulang. Build small, combine later."],
        ["Apa perbedaan props dan state?", "Props = data dari parent, read-only. State = data milik komponen yang dapat berubah dan memicu re-render lewat setter."],
        ["Bagaimana data berpindah antarkomponen?", "Dari parent ke child lewat props. Child mengirim perubahan ke atas lewat callback. State dibagikan dengan lifting state up."],
        ["Bagaimana CRUD diterapkan?", "Create dengan spread `[...prev, item]`, Read dengan `map()`, Update dengan `map()` + spread object, Delete dengan `filter()` — semuanya immutable."],
        ["Bagaimana data tetap tersimpan setelah refresh?", "State disimpan ke Local Storage dengan `JSON.stringify` dan dibaca lagi dengan `JSON.parse` saat lazy initialization (mis. hook `useLocalStorage`)."],
        ["Bagaimana routing bekerja?", "React Router mencocokkan URL dengan `<Route path>` di client-side, `<Link>` berpindah halaman tanpa reload penuh, `path=\"*\"` untuk 404."],
        ["Apa bagian tersulit dari proyek?", "Refleksi pribadi: ceritakan masalahnya, cara kalian debug, dan pelajaran yang didapat."],
      ],
      assess: [
        "Saya dapat menjalankan `npm run build` dan `npm run preview`.",
        "Saya berhasil mendeploy aplikasi ke Vercel/Netlify.",
        "Saya sudah menulis README.md yang lengkap.",
        "Saya siap presentasi 5–7 menit di Demo Day.",
        "Saya dapat menjawab seluruh pertanyaan Final Challenge.",
      ],
      milestone: "Final Project Completed: HSI-BS School Dashboard",
      demo: "deploy",
    },
  ],

  quickRef: [
    ["code", "JSX", "Menulis markup di JavaScript"],
    ["puzzle", "Component", "Reusable UI building block"],
    ["arrow-right", "Props", "Mengirim data antar komponen"],
    ["database", "State", "Menyimpan data yang dapat berubah"],
    ["zap", "useState", "Menambahkan state ke komponen"],
    ["hand", "Event Handler", "Menangani interaksi"],
    ["list-checks", "map()", "Menampilkan list"],
    ["filter", "filter()", "Memfilter data"],
    ["git-branch", "Conditional Rendering", "Menampilkan UI berdasarkan kondisi"],
    ["refresh-cw", "useEffect", "Sinkronisasi dengan sistem eksternal"],
    ["wrench", "Custom Hook", "Menggunakan kembali logic"],
    ["route", "React Router", "Navigasi"],
    ["hard-drive", "Local Storage", "Penyimpanan browser"],
    ["palette", "Tailwind CSS", "Styling UI"],
    ["rocket", "Vite", "Development dan build tooling"],
  ],

  mistakes: [
    { title: "Mutating State Directly",
      bad: `tasks.push(newTask);
setTasks(tasks);`,
      good: `setTasks((prev) => [...prev, newTask]);` },
    { title: "Forgetting Keys",
      bad: `items.map((item) => <p>{item.name}</p>)`,
      good: `items.map((item) => (
  <p key={item.id}>{item.name}</p>
))` },
    { title: "Invoking Event Handler Immediately",
      bad: `<button onClick={handleClick()}>`,
      good: `<button onClick={handleClick}>` },
    { title: "Using Props as Mutable Data",
      bad: `function Student({ student }) {
  student.name = "Changed";
}`,
      goodText: "Kirim pembaruan melalui callback ke komponen pemilik state." },
    { title: "Using useEffect for Everything",
      badText: "Jangan menggunakan Effect hanya untuk menghitung data turunan.",
      good: `const completedTasks = tasks.filter(
  (task) => task.completed
);`,
      goodNote: "Lebih sederhana — tidak memerlukan Effect." },
  ],

  ai: {
    allowed: [
      "Menjelaskan konsep yang belum dipahami.",
      "Memberikan petunjuk debugging.",
      "Menjelaskan error messages.",
      "Memberikan feedback terhadap kode.",
      "Menyarankan perbaikan readability.",
      "Membantu membaca dokumentasi.",
    ],
    limited: [
      "Generate complete components.",
      "Refactor banyak file sekaligus.",
      "Generate keseluruhan struktur aplikasi.",
    ],
    limitedNote: "Penggunaan semacam ini perlu mengikuti arahan mentor dan siswa tetap harus memahami hasilnya.",
    notAllowed: [
      "Menyerahkan proyek AI sepenuhnya sebagai karya pribadi tanpa memahami kode.",
      "Menyalin solusi challenge tanpa mencoba.",
      "Menggunakan AI untuk menghindari proses belajar.",
      "Membagikan data pribadi, password, atau credential ke AI.",
    ],
    golden: "AI can help you write code, but you must be able to explain what your code does.",
    scenarios: [
      ["Kamu bingung kenapa muncul error \"Each child in a list should have a unique key prop\", lalu minta AI menjelaskan artinya.", "allowed"],
      ["Kamu minta AI membuatkan seluruh aplikasi final project, lalu mengumpulkannya tanpa membaca kodenya.", "no"],
      ["Mentor mengizinkan generate satu komponen `StatCard`, lalu kamu pelajari dan jelaskan setiap barisnya.", "limited"],
      ["Kamu menempelkan password akun GitHub ke chat AI supaya dibantu deploy.", "no"],
      ["Kamu minta AI memberi feedback tentang penamaan variabel agar kodenya lebih mudah dibaca.", "allowed"],
      ["Belum mencoba sama sekali, kamu langsung menyalin solusi challenge dari AI.", "no"],
      ["Kamu minta AI merapikan (refactor) seluruh folder proyek sekaligus, sesuai arahan mentor.", "limited"],
      ["Kamu minta AI membantu memahami bagian dokumentasi React tentang `useEffect`.", "allowed"],
    ],
  },

  rubric: [
    ["Concept Understanding", 25],
    ["Coding Practice & Challenges", 30],
    ["Mini Projects", 20],
    ["Final Project & Presentation", 25],
  ],
  levels: [
    [90, "🌟", "Excellent", "Mandiri, memahami konsep, kode rapi"],
    [80, "🚀", "Proficient", "Fitur berfungsi, konsep cukup kuat"],
    [70, "👍", "Developing", "Sebagian konsep masih perlu latihan"],
    [0, "🔄", "Needs Improvement", "Memerlukan pendampingan tambahan"],
  ],
  competency: [
    "Siswa mampu membuat aplikasi React tanpa mengikuti tutorial langkah demi langkah.",
    "Siswa mampu menjelaskan props, state, dan event handling.",
    "Siswa mampu melakukan debugging dasar.",
    "Siswa mampu membuat aplikasi yang interaktif dan responsif.",
  ],

  resources: [
    ["book-open", "React Official Documentation", "https://react.dev/learn"],
    ["book-marked", "React Documentation — Bahasa Indonesia", "https://id.react.dev/learn"],
    ["zap", "Vite Documentation", "https://vite.dev/guide/"],
    ["package", "Bun Documentation (opsional)", "https://bun.com/docs/installation"],
    ["route", "React Router Documentation", "https://reactrouter.com/start/declarative/installation"],
    ["palette", "Tailwind CSS Documentation", "https://tailwindcss.com/docs/installation/using-vite"],
    ["code", "JavaScript MDN", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
    ["git-branch", "GitHub Documentation", "https://docs.github.com/"],
  ],

  /* Tugas praktik (TP): halaman sendiri di #/tugas/..., dikenalkan dari bab terkait.
     Sumber: challenges/*.md. Blok { peek } = contoh kode yang tersembunyi sampai dibuka. */
  tasks: [
    {
      code: "TP6", chapter: 4, icon: "vote",
      route: "tugas/tp6-student-voting",
      title: "Student Voting App",
      lead: "Aplikasi voting dua kandidat yang memakai ulang komponen `StudentProfile`. Latihan utama untuk `useState`, event, dan lifting state up.",
      intro: "Buat aplikasi voting dua kandidat di project `react-journey-app`. Kandidat diambil dari data siswa yang sudah ada, lalu ditampilkan memakai komponen `StudentProfile` dari bab sebelumnya.",
      output: "react-journey-app",
      features: ["2 kandidat", "Vote & Undo", "Total vote", "Reset", "Pemenang / seri", "Progress bar"],
      blocks: [
        { h: "Gambaran Tugas" },
        { p: "Tugas ini melanjutkan project `react-journey-app`. Kamu membuat aplikasi voting dua kandidat dengan memakai komponen `StudentProfile` yang sudah dibuat di bab sebelumnya." },
        { tip: "Kerjakan langkah demi langkah. Di setiap langkah, coba tulis kodenya sendiri dulu. Buka **Intip contoh kode** hanya untuk mencocokkan hasil atau saat benar-benar buntu.", kind: "key" },

        { h: "Kisi-kisi Tugas" },
        { p: "**Fitur wajib** (harus ada semua):" },
        { olist: [
          "Dua kandidat, diambil dari data siswa yang sudah ada.",
          "Tombol vote untuk setiap kandidat.",
          "Total vote.",
          "Reset vote.",
          "Menampilkan kandidat dengan vote tertinggi.",
        ] },
        { p: "**Tantangan** (nilai tambah):" },
        { olist: [
          "Vote tidak boleh negatif.",
          "Indikator ketika skor sama (seri).",
          "Memakai dua komponen atau lebih.",
          "**Tambahan:** progress bar perbandingan vote.",
        ] },
        { p: "Konsep yang harus terlihat di kodemu:" },
        { table: { head: ["Konsep", "Dipakai untuk"], rows: [
          ["`useState`", "Menyimpan jumlah vote tiap kandidat."],
          ["Event `onClick`", "Menjalankan vote, undo, dan reset."],
          ["Updater `prev => ...`", "Memperbarui state berdasarkan nilai sebelumnya."],
          ["Spread `...`", "Membuat object state baru tanpa mengubah yang lama."],
          ["Props", "Mengirim data dan function dari induk ke anak."],
          ["Lifting state up", "Menyimpan state di satu komponen induk."],
          ["Derived state", "Menghitung total dan pemenang tanpa state tambahan."],
          ["Conditional rendering", "Menampilkan pesan \"Seri\" atau \"Tertinggi\"."],
        ] } },

        { h: "Struktur Komponen" },
        { code: `App
└── StudentVoting        ← memegang state \`votes\`
    ├── CandidateCard    ← memakai StudentProfile + tombol Vote/Undo (x2)
    │   └── StudentProfile (sudah ada)
    ├── VoteBar          ← progress bar perbandingan
    └── VoteSummary      ← total, pemenang/seri, tombol Reset`, lang: "plaintext", title: "Component Tree" },
        { p: "State hanya ada di `StudentVoting`. Komponen anak hanya menerima props. Pola ini disebut **lifting state up**." },
        { p: "Data kandidat berasal dari `src/data/studentData.js`. Pakai dua siswa pertama (Ahmad dan Zaid) sebagai kandidat." },

        { h: "Langkah 1 — Rencanakan bentuk state" },
        { p: "Sebelum menulis komponen, tentukan bentuk data vote. Simpan vote sebagai object dengan `id` siswa sebagai key:" },
        { code: `{ 1: 0, 2: 0 }   // { idAhmad: jumlahVote, idZaid: jumlahVote }`, lang: "javascript", title: "Bentuk state votes" },
        { list: [
          "Object memudahkan update dan tidak bergantung pada urutan array.",
          "Nilai turunan seperti total dan pemenang **tidak disimpan di state**. Hitung ulang dari `votes` setiap render, supaya selalu sinkron.",
        ] },

        { h: "Langkah 2 — Buat CandidateCard" },
        { p: "Buat file `src/components/CandidateCard.jsx`. Komponen ini menampilkan satu kandidat: pakai ulang `StudentProfile`, lalu tambahkan jumlah vote, tombol **Vote**, dan tombol **Undo**." },
        { list: [
          "Props: `student`, `votes`, `isLeading`, `onVote`, `onUnvote`.",
          "Kirim `id` lewat arrow function: `onClick={() => onVote(student.id)}`. Jangan tulis `onClick={onVote(student.id)}`, karena function langsung jalan saat render.",
          "Nonaktifkan tombol Undo saat vote masih 0: `disabled={votes === 0}`.",
          "Komponen ini tidak punya state. Semua data datang lewat props.",
        ] },
        { peek: "Intip contoh kode CandidateCard.jsx", code: `import StudentProfile from "./StudentProfile";

function CandidateCard({ student, votes, isLeading, onVote, onUnvote }) {
  return (
    <div className={\`candidate \${isLeading ? "candidate-leading" : ""}\`}>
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

export default CandidateCard;`, title: "src/components/CandidateCard.jsx" },

        { h: "Langkah 3 — Buat VoteBar" },
        { p: "Buat file `src/components/VoteBar.jsx`. Isinya progress bar dua warna: lebar bagian biru = persentase vote kandidat pertama, bagian kuning mengisi sisanya." },
        { list: [
          "Props: `votesA` dan `votesB`.",
          "Jika `total === 0`, pembagian `0 / 0` menghasilkan `NaN`. Tangani kasus ini lebih dulu dengan nilai 50 (bar terbagi rata).",
          "`style={{ width: ... }}` memakai dua kurung kurawal: luar untuk JSX, dalam untuk object JavaScript.",
          "Tambahkan `role=\"progressbar\"` dan atribut `aria-*` untuk pembaca layar.",
        ] },
        { peek: "Intip contoh kode VoteBar.jsx", code: `function VoteBar({ votesA, votesB }) {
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
      <div className="vote-bar-a" style={{ width: \`\${percentA}%\` }} />
      <div className="vote-bar-b" />
    </div>
  );
}

export default VoteBar;`, title: "src/components/VoteBar.jsx" },

        { h: "Langkah 4 — Buat VoteSummary" },
        { p: "Buat file `src/components/VoteSummary.jsx`. Tampilkan total vote, status pemenang atau seri, dan tombol **Reset**." },
        { list: [
          "Props: `total`, `leaders` (array kandidat dengan skor tertinggi), dan `onReset`.",
          "Jika `leaders` berisi lebih dari satu kandidat, berarti seri.",
          "Urutan pengecekan penting: cek `total === 0` dulu. Pada 0 vote, semua kandidat \"seri\" di skor 0.",
          "Nonaktifkan tombol Reset saat belum ada vote.",
        ] },
        { peek: "Intip contoh kode VoteSummary.jsx", code: `function VoteSummary({ total, leaders, onReset }) {
  let message;
  if (total === 0) {
    message = "Belum ada vote.";
  } else if (leaders.length > 1) {
    message = \`🤝 Seri! \${leaders.map((s) => s.name).join(" & ")}\`;
  } else {
    message = \`🏆 Tertinggi: \${leaders[0].name}\`;
  }

  return (
    <div className="vote-summary">
      <p>Total vote: <strong>{total}</strong></p>
      <p>{message}</p>
      <button onClick={onReset} disabled={total === 0}>Reset</button>
    </div>
  );
}

export default VoteSummary;`, title: "src/components/VoteSummary.jsx" },

        { h: "Langkah 5 — Buat StudentVoting" },
        { p: "Buat file `src/components/StudentVoting.jsx`. Ini komponen utama: pemilik state `votes` dan semua logika vote." },
        { list: [
          "Ambil dua kandidat pertama: `students.slice(0, 2)`. Buat data ini **di luar** function komponen, karena nilainya tidak berubah.",
          "Buat nilai awal dengan `Object.fromEntries`, hasilnya `{ 1: 0, 2: 0 }`.",
          "Update memakai updater dan spread: `setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }))`. Jangan tulis `prev[id] += 1`.",
          "Undo tidak boleh negatif: `Math.max(0, prev[id] - 1)`.",
          "Hitung `total`, `topScore`, dan `leaders` langsung di body komponen. Tidak perlu `useState` tambahan.",
          "Beri highlight (`isLeading`) hanya jika sudah ada vote **dan** hanya ada satu pemimpin.",
        ] },
        { peek: "Intip contoh kode StudentVoting.jsx", code: `import { useState } from "react";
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

export default StudentVoting;`, title: "src/components/StudentVoting.jsx" },
        { analogy: "`[id]` dalam kurung siku disebut *computed key*: isi variabel `id` dipakai sebagai nama properti. Jadi `{ ...prev, [id]: 5 }` dengan `id = 2` menghasilkan `{ 1: ..., 2: 5 }`.", title: "Kunci yang namanya diambil dari variabel", icon: "🔑" },

        { h: "Langkah 6 — Pasang di App.jsx" },
        { p: "Import `StudentVoting`, lalu render `<StudentVoting />` tepat di bawah `<StudentList />`." },
        { peek: "Intip contoh kode App.jsx", code: `import heroImg from "./assets/hero.png";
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

export default App;`, title: "src/App.jsx" },

        { h: "Langkah 7 — Styling" },
        { p: "Tambahkan CSS di akhir `src/App.css`. Warna biru `#3b63e8` dan kuning `#e8b84b` mengikuti contoh di handbook. Boleh kamu ubah sesuai selera, asal fitur tetap jelas terlihat." },
        { list: [
          "`.candidate-leading` memberi border emas pada kandidat yang memimpin.",
          "`.vote-actions button:first-child` menjadikan tombol Vote sebagai tombol primary.",
          "`:hover:not(:disabled)` mencegah efek hover pada tombol yang tidak aktif.",
          "`.vote-bar` memakai `overflow: hidden` agar ujung bar ikut membulat, dan `transition: width` agar bar bergerak halus.",
        ] },
        { peek: "Intip contoh CSS", code: `/* StudentVoting */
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
.vote-bar-b { flex: 1; background: #e8b84b; }`, lang: "css", title: "src/App.css" },

        { h: "Langkah 8 — Jalankan dan Uji" },
        { code: `npm run dev`, lang: "bash" },
        { p: "Uji satu per satu, lalu centang yang sudah berhasil:" },
        { checklist: [
          "Klik **Vote** pada Ahmad: angka naik, bar biru memanjang, total bertambah.",
          "Klik **Vote** pada Zaid sampai sama dengan Ahmad: muncul pesan \"Seri!\", tidak ada kartu ber-border emas.",
          "Klik **Undo** sampai 0: tombol Undo nonaktif, angka tidak pernah negatif.",
          "Klik **Reset**: semua kembali ke 0, bar kembali 50/50, tombol Reset nonaktif.",
          "Kandidat dengan vote terbanyak mendapat border emas dan namanya muncul di \"Tertinggi\".",
        ], key: "tp6-test" },

        { h: "Kesalahan Umum" },
        { table: { head: ["Kesalahan", "Akibat", "Perbaikan"], rows: [
          ["`onClick={onVote(student.id)}`", "Function langsung jalan saat render, bisa infinite loop.", "`onClick={() => onVote(student.id)}`"],
          ["`prev[id] += 1; return prev;`", "Object lama diubah, React tidak merender ulang.", "`{ ...prev, [id]: prev[id] + 1 }`"],
          ["`setVotes({ ...votes, ... })` berulang", "Klik beruntun bisa memakai nilai lama.", "Pakai updater: `setVotes((prev) => ...)`"],
          ["Menyimpan `total` di `useState`", "Total bisa tidak sinkron dengan `votes`.", "Hitung langsung dari `votes` setiap render."],
          ["`(votesA / total) * 100` tanpa cek", "`0 / 0` menghasilkan `NaN`, bar rusak.", "Cek `total === 0` lebih dulu."],
          ["Cek seri sebelum cek `total === 0`", "Saat belum ada vote, muncul pesan \"Seri\".", "Cek `total === 0` paling awal."],
          ["`style=\"width: 50%\"`", "Error: `style` di JSX harus object.", "`style={{ width: \"50%\" }}`"],
        ] } },

        { h: "Ide Pengembangan" },
        { p: "Sudah selesai semua? Coba salah satu ide ini:" },
        { list: [
          "Ubah menjadi tiga kandidat atau lebih. `VoteBar` perlu diubah menjadi bar multi-segmen.",
          "Simpan vote di `localStorage` agar tidak hilang saat halaman di-refresh (materi berikutnya: `useEffect`).",
          "Tampilkan persentase di samping setiap kandidat.",
          "Pilih kandidat dari daftar siswa lewat dropdown.",
        ] },

        { recap: [
          "State disimpan di satu komponen (`StudentVoting`) dan dibagikan lewat props.",
          "Update state memakai bentuk `prev => ...` dan tidak pernah mengubah state langsung.",
          "Nilai yang bisa dihitung dari state (total, pemenang, persentase) tidak perlu disimpan sebagai state.",
          "Komponen yang sudah ada (`StudentProfile`) dipakai ulang tanpa diubah.",
        ] },
      ],
    },
  ],


  // Panduan-Tugas-Akhir-React-Vibe-Coding.md memakai isi panduan yang sama.
  finalProject: {
    title: "Panduan Tugas Akhir — React Vibe Coding Challenge",
    lead: "Bikin satu aplikasi React dari ide pilihanmu. Pakai AI untuk membantu merancang, memahami, dan memperbaiki kode. Saat Demo Day, kamu akan menunjukkan aplikasimu, menjelaskan bagaimana data mengalir, lalu mengubah satu fitur kecil secara mandiri.",
    blocks: [
      { p: "**Format individu** · **1–3 hari** · **Output** berupa kode sumber di GitHub, demo di Vercel atau Netlify, slide deck, dan rekaman presentasi di Jam.dev." },
      { links: [["Final Project · Bab 11", "#/bab-11"], ["Deployment & Demo Day · Bab 12", "#/bab-12"], ["AI Learning Policy", "#/ai"], ["Assessment & Grading", "#/asesmen"]] },

      { h: "1. Pilih ide proyekmu" },
      { p: "Bayangkan kamu ingin mencatat buku yang sedang dibaca. Kamu bisa mulai dengan satu daftar buku, lalu menambah, membuka, mengedit, dan menghapus buku dari daftar itu. Setelah alur ini jalan, tambahkan fitur favorit supaya buku tertentu gampang ditemukan." },
      { p: "Pilih **satu masalah, satu kelompok pengguna, dan satu jenis data utama**. Siapkan 5–10 item fiktif supaya kamu bisa langsung mencoba daftar, filter, dan grafik. Kamu bebas menentukan nama dan desain aplikasimu." },
      { table: { head: ["Kategori", "Contoh aplikasi", "Data utama", "Contoh fitur unik"], rows: [
        ["Sekolah", "Study Planner", "Tugas belajar", "Tandai prioritas"],
        ["Produktivitas", "Habit Tracker", "Kebiasaan", "Target mingguan"],
        ["Bisnis", "Product Inventory", "Produk", "Peringatan stok rendah"],
        ["Hobi", "Digital Library", "Buku", "Tandai favorit"],
        ["Gaya hidup", "Travel Planner", "Rencana kunjungan", "Tandai tujuan prioritas"],
        ["Komunitas", "Event Tracker", "Kegiatan", "Urutkan agenda terdekat"],
      ] } },
      { p: "Kamu boleh memilih ide lain selama syarat wajibnya bisa diterapkan. Pilih **satu fitur unik** yang membantu pengguna. Setelah fitur wajib lolos uji, kamu bisa menambah fitur lain." },

      { h: "2. Lihat contoh portofolio React" },
      { p: "Pilih contoh yang paling mirip dengan kebutuhan proyekmu. Coba satu alur di demo, lalu catat di `DESIGN.md` pola yang ingin kamu adaptasi dan alasan memilihnya." },
      { subheading: "Buku Resep · Contoh tugas akhir" },
      { p: "Coba tambah resep, tandai sebagai favorit, lalu refresh. Amati bagaimana koleksi lokal, grafik, dan inspirasi dari API tampil dalam satu aplikasi." },
      { links: [["Demo Buku Resep", "./sample-buku-resep/dist/"], ["Kode sumber Buku Resep", "https://github.com/andynur/coders-club/tree/main/react-journey/sample-buku-resep"]] },
      { figure: { src: "./assets/referensi-tugas-akhir/buku-resep.webp", width: 1140, height: 1157, alt: "Halaman Koleksi Buku Resep dengan kolom pencarian, filter kategori, dan enam kartu hidangan berfoto", caption: "Buku Resep · Foto membantu pengguna mengenali hidangan saat memindai koleksi." } },
      { subheading: "TodoMVC · Task Manager" },
      { p: "Coba tambah tugas, klik dua kali untuk mengedit, lalu pindah antara **All**, **Active**, dan **Completed**. Perhatikan cara jumlah tugas tersisa berubah saat tugas ditandai selesai." },
      { links: [["Demo TodoMVC React", "https://todomvc.com/examples/react/dist/"], ["Kode sumber TodoMVC", "https://github.com/tastejs/todomvc/tree/master/examples/react"]] },
      { figure: { src: "./assets/referensi-tugas-akhir/todomvc-react.webp", width: 650, height: 525, alt: "Daftar tugas TodoMVC dengan satu tugas selesai dan filter berdasarkan status", caption: "Cuplikan TodoMVC React oleh tim TodoMVC dengan data fiktif." } },
      { subheading: "Library App · Digital Library" },
      { p: "Amati alur pencarian buku dari Open Library, cara menyimpan favorit, dan penanda buku yang sudah dibaca. Untuk proyekmu, buat alur serupa dengan `useState` dan `localStorage` sesuai stack kelas." },
      { links: [["Demo Library App", "https://library-app-gr4r.vercel.app/"], ["Repo Library App", "https://github.com/Eslamalelwany/Library-App"]] },
      { figure: { src: "./assets/referensi-tugas-akhir/library-app.webp", width: 1140, height: 760, alt: "Katalog Library App dengan pencarian dan kartu buku yang memiliki aksi favorit", caption: "Cuplikan Library App oleh Eslamalelwany." } },
      { subheading: "Mosaic · Dashboard" },
      { p: "Perhatikan cara kartu statistik, grafik, dan tabel ditata. Buka di layar sempit dan lihat urutannya. Ambil pola yang cocok untuk dashboardmu, misalnya tiga kartu ringkasan di atas grafik." },
      { links: [["Demo Mosaic", "https://mosaic.cruip.com/"], ["Repo Mosaic", "https://github.com/cruip/tailwind-dashboard-template"]] },
      { figure: { src: "./assets/referensi-tugas-akhir/mosaic-dashboard.webp", width: 1140, height: 760, alt: "Dashboard Mosaic dengan kartu metrik penjualan dan beberapa grafik", caption: "Cuplikan Mosaic oleh Cruip." } },

      { h: "3. Tech Stack" },
      { table: { head: ["Status", "Cakupan"], rows: [
        ["Wajib", "React + JavaScript/JSX, Vite, Tailwind CSS, React Router DOM, Chart.js, `fetch()` bawaan browser, dan `localStorage`."],
        ["Opsional", "Lucide React **atau** React Icons, `react-chartjs-2` sebagai pembungkus Chart.js, serta SweetAlert2 atau React Hot Toast bila diperlukan. Konsultasikan paket lain dengan mentor sebelum menambahkannya."],
        ["Di luar cakupan", "TypeScript, Next.js, Redux, Zustand, TanStack Query, Firebase, Supabase, UI framework kompleks, backend sendiri, database eksternal, serta sistem login dan multi-user."],
      ] } },
      { p: "Gunakan versi dan cara instalasi yang dipakai di kelas. Cek `package.json` setiap kali AI mengusulkan instalasi. Gunakan data fiktif dan API baca-saja tanpa API key. Simpan perubahan CRUD di browser menggunakan `localStorage`." },

      { h: "4. Halaman & Routing" },
      { p: "Mulai dengan rute berikut. Kamu bisa menyesuaikan nama halaman dan URL dengan idemu. Pakai satu form untuk tambah dan edit, baik di halaman kelola maupun di modal." },
      { table: { head: ["Halaman", "Route contoh", "Yang wajib terlihat saat diuji"], rows: [
        ["Dashboard", "`/`", "Sambutan, ringkasan, minimal tiga kartu statistik, dan satu grafik Chart.js dari data proyek."],
        ["Explore / Directory", "`/explore`", "Daftar dinamis, pencarian nama/judul, dan satu filter kategori atau status."],
        ["Detail", "`/explore/:id`", "Informasi sesuai ID. ID yang tidak ditemukan mendapat pesan yang jelas."],
        ["Pengelolaan", "`/manage`", "Daftar data lokal serta aksi tambah, edit, dan hapus."],
        ["About", "`/about`", "Tujuan aplikasi dan informasi pembuat yang aman dibagikan."],
        ["Not Found", "`*`", "Pesan URL tidak ditemukan dan tautan untuk kembali."],
      ] } },
      { p: "Gunakan React Router, beri tanda pada navigasi aktif, dan pastikan semua halaman bisa dipakai di layar ponsel dan desktop." },

      { h: "5. Fitur Wajib" },
      { table: { head: ["No.", "Syarat", "Bukti saat diperiksa"], rows: [
        ["1", "Dashboard dan statistik", "Tiga angka ringkasan dan satu grafik sesuai isi data. Angka/grafik ikut berubah setelah data yang relevan diperbarui."],
        ["2", "Daftar dinamis", "Item dirender dengan `map()` dan ID stabil sebagai `key`."],
        ["3", "Search", "Ketik nama/judul dan lihat hasil berubah."],
        ["4", "Filter", "Pilih kategori/status dan lihat daftar yang sesuai."],
        ["5", "Create", "Masukkan data valid dan lihat item baru tampil."],
        ["6", "Read", "Buka daftar, lalu klik salah satu item untuk melihat detailnya."],
        ["7", "Update", "Edit item atau ubah statusnya. Perubahan tampil setelah disimpan."],
        ["8", "Delete", "Hapus item dengan konfirmasi sederhana, misalnya dialog bawaan browser."],
        ["9", "Validasi form", "Input wajib yang kosong atau tidak valid ditolak dengan pesan yang jelas."],
        ["10", "API", "Gunakan `fetch()` dan `useEffect`. Tampilkan status loading, hasil, dan pesan jika gagal."],
        ["11", "Penyimpanan", "Setelah tambah, edit, atau hapus, refresh halaman dan periksa hasilnya."],
        ["12", "Custom hook", "Buat minimal satu custom hook yang dipakai, misalnya `useLocalStorage`."],
        ["13", "Routing", "Coba navigasi aktif, detail dengan ID, dan URL yang tidak dikenal."],
        ["14", "Responsif", "Daftar, form, navbar dan grafik dapat digunakan di ponsel dan desktop."],
        ["15", "Fitur unik", "Tunjukkan satu fitur pilihanmu serta kegunaannya."],
      ] } },
      { tip: "**Satu request API wajib.** Untuk Digital Library, coba tampilkan rekomendasi buku dari API di panel terpisah. Daftar koleksi, detail, CRUD, dan grafik tetap memakai data lokal. Cek respons HTTP dan pastikan pengguna masih bisa mengelola koleksi saat API gagal.", kind: "key" },
      { subheading: "API publik tanpa API key" },
      { p: "Pilih satu API sesuai ide proyek. Buka contoh JSON, lihat field yang kamu perlukan, lalu coba request `GET` dengan `fetch()` dari aplikasi. Catat URL dan lokasi hasilnya di `DESIGN.md`." },
      { p: "**DummyJSON Recipes** cocok untuk panel inspirasi memasak. Ambil nama, foto, dan jenis masakan dari `recipes`." },
      { links: [["Dokumentasi DummyJSON Recipes", "https://dummyjson.com/docs/recipes"], ["Coba JSON · 3 resep", "https://dummyjson.com/recipes?limit=3"]] },
      { p: "**PokéAPI** cocok untuk katalog Pokémon. Mulai dari satu detail dan tampilkan nama, tipe, dan sprite." },
      { links: [["Dokumentasi PokéAPI", "https://pokeapi.co/v2"], ["Coba JSON · Pikachu", "https://pokeapi.co/api/v2/pokemon/pikachu"]] },
      { p: "**Open-Meteo** cocok untuk kartu cuaca. Pakai koordinat tetap untuk mengambil suhu terkini dari `current.temperature_2m`." },
      { links: [["Dokumentasi Open-Meteo", "https://open-meteo.com/en/docs"], ["Coba JSON · suhu Purworejo", "https://api.open-meteo.com/v1/forecast?latitude=-7.71&longitude=110.01&current=temperature_2m"]] },
      { p: "**Open Library** cocok untuk rekomendasi buku. Baca judul dan penulis dari hasil pencarian di `docs`." },
      { links: [["Dokumentasi Open Library Search", "https://openlibrary.org/dev/docs/api/search"], ["Coba JSON · The Hobbit", "https://openlibrary.org/search.json?title=the+hobbit&fields=key,title,author_name&limit=3"]] },
      { p: "**JSONPlaceholder** cocok untuk Study Planner. Tampilkan `title` dan `completed` dari daftar tugas contoh." },
      { links: [["Panduan JSONPlaceholder", "https://jsonplaceholder.typicode.com/"], ["Coba JSON · tugas pengguna 1", "https://jsonplaceholder.typicode.com/todos?userId=1"]] },
      { p: "**OpenWeather** bisa dipelajari sebagai referensi tambahan. Endpoint Current Weather memerlukan API key, jadi gunakan Open-Meteo untuk proyek kelas bertema cuaca." },
      { links: [["Dokumentasi OpenWeather Current Weather", "https://openweathermap.org/api/current"]] },
      { subheading: "Kualitas kode" },
      { list: [
        "Gunakan functional components dan minimal lima komponen reusable di luar komponen halaman, misalnya `Navbar`, `ItemCard`, `ItemForm`, `SearchBar`, dan `StatCard`.",
        "Gunakan props, callback props, event handler, dan `useState`. Letakkan state bersama pada parent yang membutuhkannya, lalu kirim data dan callback ke child (*state lifting*).",
        "Terapkan controlled inputs dengan `value` dan `onChange`. Gunakan `filter()` untuk menyaring daftar dan `find()` untuk mencari detail yang sesuai.",
        "Gunakan conditional rendering untuk kondisi kosong, loading, error, atau pesan validasi. Perbarui array state tanpa mutasi langsung.",
        "Beri nama file, komponen, dan fungsi yang mudah dipahami. Hindari manipulasi DOM langsung pada fitur utama. Periksa console dan gunakan hanya data fiktif. Jangan memasukkan password, token, atau data pribadi ke repo, deploy, maupun prompt AI.",
      ] },

      { h: "6. Rancang dulu dengan DESIGN.md" },
      { p: "Sebelum buka editor, isi **project brief** di `DESIGN.md` pada root repo. Tentukan siapa penggunanya, seperti apa halamannya, dan siapa yang menyimpan state. Gunakan brief ini sebagai konteks saat bertanya ke AI. Perbarui saat keputusan proyekmu berubah." },
      { subheading: "Referensi design system" },
      { p: "Pilih satu referensi. Tulis tautannya di bagian **Sketsa tampilan**, lalu catat keputusan yang akan kamu terapkan dengan Tailwind CSS, misalnya warna tombol utama, jarak antarkartu, atau bentuk label kategori." },
      { p: "**Atlassian Design System** cocok untuk dashboard dan alat pengelolaan. Lihat token warna, spasi, dan tipografi." },
      { links: [["Atlassian Design · Foundations", "https://atlassian.design/foundations"]] },
      { p: "**Vercel Geist** cocok untuk dashboard dengan palet netral. Amati hierarki antara tombol utama dan sekunder." },
      { links: [["Vercel Geist · Komponen Button", "https://vercel.com/geist/button"]] },
      { p: "**GitHub Primer** cocok untuk daftar, tabel, dan formulir. Amati penempatan aksi dan label status." },
      { links: [["GitHub Primer · Product UI", "https://primer.style/product/"]] },
      { p: "**Google Material Design 3** cocok untuk katalog yang sering dibuka di ponsel. Lihat perbedaan tombol utama, tombol garis tepi, dan tombol teks." },
      { links: [["Material Design 3 · Panduan tombol", "https://m3.material.io/components/buttons/overview"]] },
      { p: "**Contoh Buku Resep.** Pilih tema **Dapur** atau **Atlassian** dari navigasi. Dapur memakai peran warna Material Design 3 dengan palet dan tipografi buku masak. Bandingkan bagaimana dua set token mengubah tombol, kartu, dan grafik pada dashboard yang sama." },
      { links: [["Coba demo Buku Resep", "./sample-buku-resep/dist/"], ["Buka DESIGN.md Buku Resep", "./sample-buku-resep/DESIGN.md"], ["Lihat screenshot Buku Resep", "./sample-buku-resep/docs/dashboard.png"]] },
      { subheading: "Template DESIGN.md" },
      { code: `# DESIGN — [Nama aplikasi]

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
- [ ] Tampilan ponsel dan desktop sudah diuji.`, lang: "markdown" },
      { p: "**Contoh keputusan untuk Digital Library.** Data utamanya adalah buku dengan field `id`, `judul`, `genre`, `status`, dan `favorit`. `App` atau layout bersama memiliki state koleksi melalui `useLocalStorage`. `BookForm` memanggil `onSave`, lalu parent memperbarui koleksi. Dashboard menghitung total buku, sedang dibaca, dan selesai. Grafik menampilkan jumlah buku per genre. Tombol favorit menjadi fitur unik." },
      { subheading: "Contoh struktur proyek" },
      { code: `src/
  components/    Komponen yang dipakai ulang
  pages/         Halaman sesuai route
  hooks/         Custom hook
  data/          Data awal fiktif
  App.jsx        Routing dan state bersama bila diperlukan
  main.jsx       Entry point
  index.css      Tailwind dan CSS tambahan
DESIGN.md
README.md
AI-LOG.md`, lang: "plaintext" },

      { h: "7. Vibe Coding dengan AI" },
      { p: "Mulai dari satu fitur yang bisa kamu uji. Misalnya, buat edit buku sampai jalan sebelum meminta AI membantu menambahkan filter." },
      { olist: [
        "**Tentukan target kecil.** Minta satu fitur atau satu perbaikan. Contoh, “Bantu saya menyimpan hasil edit buku melalui callback form.”",
        "**Kirim konteks yang relevan.** Sertakan bagian `DESIGN.md`, file yang terlibat, versi paket jika relevan, dan pesan error persis jika ada.",
        "**Jelaskan hasil yang diharapkan.** Contoh, “Judul kosong ditolak. Judul valid mengubah item lama dengan ID yang sama.”",
        "**Minta perubahan terbatas.** Minta AI menyebutkan file yang akan diubah, menjelaskan aliran data, dan memberi langkah uji.",
        "**Jalankan, cek, dan catat.** Uji sendiri sebelum lanjut. Simpan checkpoint lewat commit setelah satu tahap stabil.",
      ] },
      { subheading: "Setup AI agent dengan akses gratis" },
      { p: "Harness adalah alat yang menghubungkan model dengan file proyek, editor, dan terminal. Untuk tugas ini, mulai dengan satu alat yang tersedia dan satu fitur yang bisa diuji." },
      { p: "**Chat AI di browser.** Jika aksesmu hanya ke chat, tempel bagian yang relevan dari `DESIGN.md` dan file yang sedang dikerjakan. Minta perubahan per file, terapkan sendiri, lalu jalankan pengujian di terminal dan browser." },
      { p: "**VS Code + GitHub Copilot Free.** Buka folder proyek React, ikuti setup Copilot, lalu masuk dengan akun GitHub. Mulai dari chat untuk meninjau rencana. Gunakan aksi edit jika tersedia pada akunmu, lalu baca diff sebelum menerima perubahan." },
      { links: [["Setup Copilot di VS Code", "https://code.visualstudio.com/docs/setup/copilot"], ["Fitur dan batas paket Copilot", "https://docs.github.com/en/copilot/get-started/plans"]] },
      { p: "**VS Code + Cline.** Jika ingin mencoba agent dengan mode rencana dan eksekusi, pasang Cline lalu ikuti panduan Free Models. Mulai dengan **Plan** dan pindah ke **Act** setelah rencananya sesuai. Periksa setiap permintaan perubahan file atau perintah terminal. Ketersediaan model dan kuota bisa berubah." },
      { links: [["Memasang Cline", "https://docs.cline.bot/getting-started/installing-cline"], ["Panduan Cline Free Models", "https://docs.cline.bot/getting-started/free-models"]] },

      { subheading: "Beri agent aturan proyek dan cara mengecek hasil" },
      { p: "Buat `AGENTS.md` di folder proyek jika alatmu mendukungnya. Untuk chat tanpa akses file, tempel aturan di awal sesi saat perlu. Simpan rancangan produk di `DESIGN.md`, lalu gunakan aturan ini untuk membatasi cara kerja AI." },
      { code: `# AGENTS.md

- Baca DESIGN.md dan package.json. Gunakan stack dan versi yang ada.
- Kerjakan satu fitur kecil. Usulkan rencana dan file yang perlu diubah,
  lalu tunggu persetujuan sebelum mengedit.
- Pertahankan data dan fitur yang sudah berfungsi. Minta izin sebelum
  menambah paket atau mengubah konfigurasi.
- Setelah edit, tunjukkan diff dan cara menguji alur normal serta kasus gagal.
- Jalankan npm run build bila terminal tersedia. Catat hasil aktual dan
  sebutkan pengujian browser yang masih perlu dilakukan.`, lang: "markdown", title: "Contoh AGENTS.md" },
      { links: [["Panduan AGENTS.md", "https://agents.md/"], ["Instruksi proyek di VS Code", "https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference"], ["Panduan context engineering", "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"]] },
      { p: "**Cara memilih harness.** Coba tugas kecil yang sama di alat yang tersedia. Contoh, buat tombol reset yang mengosongkan kata kunci, mengembalikan filter kategori dan favorit, lalu menampilkan seluruh daftar. Beri file dan kriteria uji yang sama. Pilih yang menghasilkan diff paling mudah kamu pahami, mengikuti batas file, dan lulus uji di browser. Jika jawaban berulang kali meleset, persempit tugas dan sertakan error persis atau contoh input/hasil." },
      { p: "**Cek hasil sendiri.** Baca perubahan dengan `git diff`, jalankan `npm run build`, lalu coba alur normal dan kasus gagal. Gunakan tab Network untuk memeriksa request dan React DevTools untuk melihat props serta state. Simpan checkpoint yang sudah lulus dan catat hasilnya di `AI-LOG.md`." },
      { links: [["Chrome DevTools · Network", "https://developer.chrome.com/docs/devtools/network/"], ["React Developer Tools", "https://react.dev/learn/react-developer-tools"]] },
      { p: "Saat kuota habis, simpan checkpoint kerja terakhir yang stabil. Catat file yang sedang dikerjakan, hasil uji, dan langkah berikutnya di `AI-LOG.md` supaya sesi baru bisa dimulai dengan konteks singkat." },
      { subheading: "Master Prompt" },
      { p: "Isi bagian dalam kurung siku. Tempel prompt berikut dan `DESIGN.md` ke asisten AI yang kamu pilih." },
      { code: `Bertindaklah sebagai tutor React untuk siswa pemula. Saya punya waktu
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
Jangan mengubah fitur lain atau menambahkan paket tanpa izin saya.`, lang: "plaintext" },
      { subheading: "Prompt lanjutan per tahap" },
      { p: "Salin prompt yang sesuai dan ganti bagian dalam kurung siku." },
      { p: "**1. Rancang sebelum coding**" },
      { code: `Tinjau DESIGN.md saya. Petakan syarat wajib ke halaman, komponen, dan state.
Gunakan satu entitas utama. Tunjukkan bagian rancangan yang terlalu besar
untuk dikerjakan dalam 1–3 hari. Beri saya tiga checkpoint yang dapat diuji.
Untuk tahap ini cukup beri rencana dan sketsa teks.`, lang: "plaintext" },
      { p: "**2. Kerjakan satu fitur**" },
      { code: `Bantu saya membuat [fitur] pada [file]. Berikut kode dan rancangan saya.
Input: [contoh input]. Hasil: [perilaku yang harus terjadi].
Kasus gagal: [contoh]. Pertahankan struktur proyek.
Tunjukkan perubahan per file, jelaskan props/state yang berpindah,
dan beri dua langkah uji manual.`, lang: "plaintext" },
      { p: "**3. Debug error**" },
      { code: `Saat saya [langkah 1, 2, 3], seharusnya [hasil yang diharapkan].
Yang terjadi: [hasil aktual]. Pesan console: [salin pesan persis].
Kode terkait: [tempel bagian yang relevan]. Saya sudah mencoba [upaya].
Bantu saya memeriksa kemungkinan penyebab dari bukti ini, lalu beri
perbaikan terkecil dan cara memverifikasi hasilnya.`, lang: "plaintext" },
      { p: "**4. Review uji dan latihan presentasi**" },
      { code: `Periksa kode dan checklist saya. Tunjukkan syarat wajib yang belum terbukti,
file yang perlu saya lihat, dan cara menguji kasusnya. Tandai hal yang belum
bisa kamu verifikasi. Setelah itu, beri satu pertanyaan tentang state lifting
dan satu latihan modifikasi kecil. Tunggu jawaban saya sebelum memberi solusi.`, lang: "plaintext" },
      { subheading: "Aturan menggunakan AI" },
      { p: "AI boleh dipakai untuk brainstorming, menjelaskan konsep dan error, memberi petunjuk debugging, membaca dokumentasi, dan meninjau kode. Pembuatan komponen utuh, refactor beberapa file sekaligus, atau pembuatan struktur proyek mengikuti arahan mentor. Pahami, uji, dan sesuaikan kode sebelum mengumpulkan. Coba latihan sendiri sebelum meminta solusi. Hindari mengirim data pribadi, password, token, atau kredensial ke AI." },

      { h: "8. Project Workflow" },
      { table: { head: ["Waktu", "Prioritas", "Checkpoint"], rows: [
        ["Hari 1", "Isi `DESIGN.md`, setup Vite, rancang halaman dan rute, buat daftar serta CRUD lokal.", "Tambah, lihat, edit, dan hapus satu item dari antarmuka."],
        ["Hari 2", "Tambahkan search/filter, detail, hook penyimpanan, API, grafik, responsivitas, dan fitur unik.", "Refresh mempertahankan perubahan. Coba kondisi gagal API dan input invalid."],
        ["Hari 3", "Uji, perbaiki bug, lengkapi README, jalankan build, deploy, dan latihan demo.", "URL produksi bisa dibuka dan alur demo berjalan dari awal sampai akhir."],
      ] } },
      { p: "Jika mengerjakan dalam satu hari, gunakan tiga checkpoint yang sama dalam tiga blok waktu. Gunakan satu entitas sederhana, pakai ulang form tambah/edit, dan tunda tambahan setelah fitur unik sampai semua syarat wajib lolos." },

      { h: "9. Self-Assessment" },
      { p: "Coba sendiri alur berikut. Centang setelah kamu melihat hasilnya di browser." },
      { checklist: [
        "Isi form dengan data valid. Item baru tampil dan dapat dibuka di halaman detail.",
        "Kirim input kosong atau tidak valid. Aplikasi menampilkan pesan dan tidak menyimpan perubahan.",
        "Edit dan hapus satu item. Periksa juga bahwa membatalkan konfirmasi hapus mempertahankan item.",
        "Coba search dan filter sendiri-sendiri dan bersama. Periksa pesan saat hasilnya kosong.",
        "Refresh setelah perubahan CRUD. Periksa daftar, kartu statistik, dan grafik.",
        "Uji API saat normal dan saat request gagal. Periksa pesan loading/error dan fungsi CRUD lokal.",
        "Buka langsung URL detail dan refresh pada URL produksi. Jika browser mendapat 404 dari server, cek konfigurasi fallback hosting ke `index.html` sesuai Bab 12.",
        "Buka rute yang tidak tersedia dan ID yang tidak ada. Pastikan pengguna bisa kembali.",
        "Coba layar ponsel dan desktop, periksa console, lalu jalankan `npm run build` dan `npm run preview`.",
        "Deploy ke Vercel atau Netlify dengan build command `npm run build` dan output `dist`. Buka URL produksi dari browser baru dan uji kembali alur utama.",
        "Pastikan repo GitHub berisi kode sumber versi demo dan dapat dibuka oleh mentor. Cantumkan URL demo di README.",
        "Siapkan slide deck proyek, rekam presentasi individu lewat Jam.dev, lalu pastikan mentor bisa membuka slide dan memutar rekamannya.",
      ], key: "react-vibe-final-project" },

      { h: "10. Deliverables" },
      { p: "**Wajib kumpulkan repo GitHub, URL demo Vercel atau Netlify, slide deck proyek, dan tautan rekaman Jam.dev.** Setiap santri menyiapkan slide deck dan merekam presentasinya sendiri. Pastikan semua berkas dan tautan bisa dibuka oleh mentor." },
      { olist: [
        "Push kode sumber ke GitHub, termasuk folder `src/`, `package.json`, lockfile, dan dokumen proyek.",
        "Impor repo GitHub ke Vercel atau Netlify. Pilih direktori proyek React, gunakan build command `npm run build` dan output directory `dist`.",
        "Buka URL produksi dari jendela privat. Uji alur utama dan refresh halaman detail, lalu cantumkan tautan demo di README.",
      ] },
      { links: [["Ikuti Bab 12 · Deployment & Demo Day", "#/bab-12"]] },
      { p: "Masukkan berkas berikut di repo." },
      { table: { head: ["Berkas", "Isi minimum"], rows: [
        ["`README.md`", "Nama dan ringkasan aplikasi, fitur utama, tech stack, cara menjalankan, screenshot tampilan utama, dan tautan demo."],
        ["`DESIGN.md`", "Project brief, masalah/pengguna, cakupan, rute, sketsa, model data, dan aliran state."],
        ["`AI-LOG.md`", "Minimal tiga prompt yang benar-benar dipakai, hasilnya, masalah/temuan, perubahan yang kamu buat, dan cara mengujinya."],
        ["Slide deck proyek", "Sertakan file slide atau tautannya. Cantumkan slide dan tautan rekaman Jam.dev di README."],
        ["Checklist self-assessment", "Salin checklist uji ke README atau berkas terpisah. Centang yang sudah kamu buktikan dan tandai bagian yang masih perlu diperbaiki."],
      ] } },
      { subheading: "Template ringkas `README.md`" },
      { code: `# [Nama aplikasi]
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
[Salin checklist uji dan isi hasilnya.]`, lang: "markdown" },
      { subheading: "Template ringkas `AI-LOG.md`" },
      { code: `# Catatan penggunaan AI
| Tahap | Prompt yang saya pakai | Hasil / masalah | Perubahan saya | Cara saya menguji |
|---|---|---|---|---|
| 1. [...] | [...] | [...] | [...] | [...] |
| 2. [...] | [...] | [...] | [...] | [...] |
| 3. [...] | [...] | [...] | [...] | [...] |`, lang: "markdown" },

      { h: "11. Demo Day & Penilaian" },
      { p: "**Presentasi individu via Jam.dev · 4–5 menit.** Awali dengan slide deck, lalu buka aplikasi yang sudah di-deploy untuk menunjukkan alur utama dan fitur unik. Tunjukkan aliran data dari controlled form ke callback, state bersama, dan `localStorage`. Ceritakan satu bantuan dari AI dan cara kamu mengujinya." },
      { p: "Isi slide dengan nama proyek, masalah dan pengguna, fitur utama, aliran data, serta hasil uji atau pelajaran dari proyek. Putar kembali rekaman untuk memeriksa gambar dan suara sebelum membagikan tautannya ke mentor." },
      { links: [["Jam.dev · Rekam presentasi", "https://jam.dev/"], ["Jam.dev · Batas durasi rekaman", "https://jam.dev/pricing"]] },
      { p: "**Live modification · 5–10 menit.** Setelah presentasi, mentor akan memilih satu perubahan kecil. Kamu boleh membuka kode dan handbook. Kerjakan tanpa AI, lalu tunjukkan file yang kamu ubah dan hasil ujinya. Untuk latihan, coba tambahkan pesan daftar kosong, tombol reset filter, validasi panjang judul, atau pengurutan alfabetis." },
      { table: { head: ["Aspek", "Bobot", "Yang diperiksa"], rows: [
        ["Fitur wajib", "30%", "Fungsi dan hasil uji aplikasi."],
        ["Pemahaman React", "30%", "Penjelasan komponen, props, state, events, CRUD, routing, dan penyimpanan."],
        ["Live modification", "15%", "Menemukan kode, mengubah perilaku, dan menguji hasilnya."],
        ["Kualitas kode", "10%", "Struktur, penamaan, komponen reusable, dan pembaruan state."],
        ["UI/UX dan responsivitas", "10%", "Ponsel dan desktop, keterbacaan, pesan kondisi khusus, serta kemudahan penggunaan."],
        ["Dokumentasi dan deploy", "5%", "Repo, berkas pengumpulan, demo online, slide deck, dan rekaman Jam.dev."],
        ["**Total**", "**100%**", "**Nilai internal tugas akhir.**"],
      ] } },
      { p: "Final Project & Presentation berbobot 25% dari nilai kelas. Aplikasi sederhana bisa mendapat nilai penuh dengan memenuhi rubrik tugas." },
      { links: [["Assessment & Grading", "#/asesmen"]] },
    ],
  },
};
