/* ==========================================================
   JS-AXE — Bank soal latihan ujian akhir Modern Front End Developer
   Kategori: git (Git & GitHub), js (JavaScript Dasar), react (React JS Dasar)

   Format soal:
   { id, cat, topic, level, q, code?, lang?, opts: [4 pilihan], a | k, why, refs: [kunci REFS] }
   - topic: sub-topik untuk kuota (lihat PLAN di app.js)
   - level: "mudah" | "sedang" | "sulit"
   - q / opts / why mendukung `kode` dan **tebal**.
   - code: potongan kode yang ditampilkan di bawah soal (lang: "js" | "jsx" | "bash").
   - a: indeks jawaban benar (0-3). Setelah menjalankan
     `node _tools/encode-keys.mjs`, field `a` diganti `k` (kunci tersamar).
     Soal baru boleh ditulis dengan `a`, lalu jalankan lagi skripnya.
   ========================================================== */

const REFS = {
  /* ---- Git & GitHub ---- */
  "mh-git-intro": { t: "Mahir.dev — Apa itu Git dan GitHub?", u: "https://mahir.dev/belajar/git/apa-itu-git-and-github" },
  "mh-git-init": { t: "Mahir.dev — Bikin repositori Git (git init)", u: "https://mahir.dev/belajar/git/bikin-repositori-git-git-init" },
  "mh-git-commit": { t: "Mahir.dev — Alur kerja dasar: status, add, commit", u: "https://mahir.dev/belajar/git/alur-kerja-dasar-git-status-add-commit" },
  "mh-git-ignore": { t: "Mahir.dev — Abaikan file dengan .gitignore", u: "https://mahir.dev/belajar/git/abaikan-file-di-git-gitignore" },
  "mh-git-branch": { t: "Mahir.dev — Konsep branching (git branch)", u: "https://mahir.dev/belajar/git/konsep-branching-git-git-branch" },
  "mh-git-remote": { t: "Mahir.dev — Setup GitHub dan remote repo", u: "https://mahir.dev/belajar/git/setup-github-and-remote-repo" },
  "mh-git-push": { t: "Mahir.dev — Dorong perubahan ke GitHub (git push)", u: "https://mahir.dev/belajar/git/dorong-perubahan-ke-github-git-push" },
  "mh-git-pull": { t: "Mahir.dev — Tarik perubahan (git pull & clone)", u: "https://mahir.dev/belajar/git/tarik-perubahan-dari-github-git-pull-clone" },
  "pk-git-pemula": { t: "Petani Kode — Belajar Git untuk Pemula", u: "https://www.petanikode.com/git-untuk-pemula/" },
  "pk-git-init": { t: "Petani Kode — Membuat repositori Git", u: "https://www.petanikode.com/git-init/" },
  "pk-git-commit": { t: "Petani Kode — Menyimpan revisi dengan git commit", u: "https://www.petanikode.com/git-commit/" },
  "pk-git-branch": { t: "Petani Kode — Percabangan dengan git branch", u: "https://www.petanikode.com/git-branch/" },
  "pk-git-remote": { t: "Petani Kode — Bekerja dengan remote repository", u: "https://www.petanikode.com/git-remote/" },
  "pk-git-clone": { t: "Petani Kode — Menyalin repositori dengan git clone", u: "https://www.petanikode.com/git-clone/" },
  "pk-git-pull": { t: "Petani Kode — Perbedaan git pull dan git fetch", u: "https://www.petanikode.com/git-pull-fetch/" },
  "gb-intro": { t: "Buku Pro Git (Bahasa Indonesia) — Tentang Version Control", u: "https://git-scm.com/book/id/v2/Memulai-Tentang-Version-Control" },
  "gb-record": { t: "Buku Pro Git (Bahasa Indonesia) — Merekam perubahan", u: "https://git-scm.com/book/id/v2/Git-Basics-Recording-Changes-to-the-Repository" },
  "yt-wpu-github": { t: "YouTube WPU — #2 Bekerja dengan GitHub", u: "https://www.youtube.com/watch?v=Q3Id0DgcrXY" },
  "yt-wpu-branch": { t: "YouTube WPU — #3 GitHub: Branch", u: "https://www.youtube.com/watch?v=k1QXd-8VbPY" },
  "yt-wpu-git": { t: "YouTube WPU — #5 Bekerja dengan Git", u: "https://www.youtube.com/watch?v=e-6OkXRqWaE" },
  "yt-wpu-remote": { t: "YouTube WPU — #8 Git Remote", u: "https://www.youtube.com/watch?v=ppi_M-FX1CY" },
  "yt-git-1jam": { t: "YouTube — Belajar Dasar Git dan GitHub (kompilasi 1 jam)", u: "https://www.youtube.com/watch?v=AsPas_2XPeA" },

  "mh-git-config": { t: "Mahir.dev — Konfigurasi awal Git", u: "https://mahir.dev/belajar/git/konfigurasi-awal-git" },
  "mh-git-merge": { t: "Mahir.dev — Gabung branch (git merge)", u: "https://mahir.dev/belajar/git/gabung-branch-git-git-merge" },
  "mh-git-fork": { t: "Mahir.dev — Workflow GitHub: fork dan pull request", u: "https://mahir.dev/belajar/git/workflow-github-fork-and-pull-request" },
  "pk-git-log": { t: "Petani Kode — Melihat riwayat dengan git log", u: "https://www.petanikode.com/git-log/" },
  "gb-log": { t: "Buku Pro Git (Bahasa Indonesia) — Melihat riwayat commit", u: "https://git-scm.com/book/id/v2/Git-Basics-Viewing-the-Commit-History" },
  "mh-js-math": { t: "Mahir.dev — Angka dan metode matematika", u: "https://mahir.dev/belajar/javascript/angka-and-metode-matematika-js" },
  "mh-js-storage": { t: "Mahir.dev — Web Storage (localStorage)", u: "https://mahir.dev/belajar/javascript/web-storage-localstorage-fokus" },

  /* ---- JavaScript Dasar ---- */
  "mh-js-output": { t: "Mahir.dev — Output dan console di JavaScript", u: "https://mahir.dev/belajar/javascript/output-and-console-js" },
  "mh-js-var": { t: "Mahir.dev — Variabel dan tipe data JavaScript", u: "https://mahir.dev/belajar/javascript/variabel-and-tipe-data-js" },
  "mh-js-op": { t: "Mahir.dev — Operator JavaScript", u: "https://mahir.dev/belajar/javascript/operator-js" },
  "mh-js-string": { t: "Mahir.dev — String dan metodenya", u: "https://mahir.dev/belajar/javascript/string-and-metodenya-di-js" },
  "mh-js-array": { t: "Mahir.dev — Array dan metodenya", u: "https://mahir.dev/belajar/javascript/array-and-metodenya-di-js" },
  "mh-js-obj": { t: "Mahir.dev — Objek literal JavaScript", u: "https://mahir.dev/belajar/javascript/objek-literal-js" },
  "mh-js-if": { t: "Mahir.dev — Kondisional: if, else, switch", u: "https://mahir.dev/belajar/javascript/kondisional-js-if-else-switch" },
  "mh-js-loop": { t: "Mahir.dev — Looping: for dan while", u: "https://mahir.dev/belajar/javascript/looping-js-for-while" },
  "mh-js-fn": { t: "Mahir.dev — Fungsi dasar JavaScript", u: "https://mahir.dev/belajar/javascript/fungsi-dasar-js" },
  "mh-js-dom-select": { t: "Mahir.dev — Memilih elemen DOM", u: "https://mahir.dev/belajar/javascript/memilih-elemen-dom-di-js" },
  "mh-js-dom-content": { t: "Mahir.dev — Manipulasi konten dan atribut DOM", u: "https://mahir.dev/belajar/javascript/manipulasi-konten-and-atribut-dom" },
  "mh-js-event": { t: "Mahir.dev — Event handling dasar", u: "https://mahir.dev/belajar/javascript/event-handling-dasar-js" },
  "mh-json": { t: "Mahir.dev — Format data API: JSON", u: "https://mahir.dev/belajar/api/format-data-api-json" },
  "mh-pg-fetch": { t: "Mahir.dev Playground — Fetch Simulasi (async/await)", u: "https://mahir.dev/playground/fetch-simulasi" },
  "mh-pg-eventloop": { t: "Mahir.dev Playground — Event Loop Warung", u: "https://mahir.dev/playground/event-loop-warung" },
  "mh-pg-destructuring": { t: "Mahir.dev Playground — Destructuring Paket", u: "https://mahir.dev/playground/destructuring-paket" },
  "mh-pg-array": { t: "Mahir.dev Playground — Array Pasar", u: "https://mahir.dev/playground/array-pasar" },
  "mh-pg-closure": { t: "Mahir.dev Playground — Closure Celengan (scope)", u: "https://mahir.dev/playground/closure-celengan" },
  "pk-js-dasar": { t: "Petani Kode — Belajar JavaScript dasar", u: "https://www.petanikode.com/javascript-dasar/" },
  "pk-js-output": { t: "Petani Kode — Cara menampilkan output JavaScript", u: "https://www.petanikode.com/javascript-output/" },
  "pk-js-var": { t: "Petani Kode — Variabel dan tipe data JavaScript", u: "https://www.petanikode.com/javascript-variabel/" },
  "pk-js-op": { t: "Petani Kode — Operator JavaScript", u: "https://www.petanikode.com/javascript-operator/" },
  "pk-js-if": { t: "Petani Kode — Percabangan JavaScript", u: "https://www.petanikode.com/javascript-percabangan/" },
  "pk-js-loop": { t: "Petani Kode — Perulangan JavaScript", u: "https://www.petanikode.com/javascript-perulangan/" },
  "pk-js-fn": { t: "Petani Kode — Fungsi JavaScript", u: "https://www.petanikode.com/javascript-fungsi/" },
  "pk-js-array": { t: "Petani Kode — Array JavaScript", u: "https://www.petanikode.com/javascript-array/" },
  "pk-js-obj": { t: "Petani Kode — Objek JavaScript", u: "https://www.petanikode.com/javascript-objek/" },
  "pk-js-dom": { t: "Petani Kode — Mengenal DOM", u: "https://www.petanikode.com/javascript-dom/" },
  "pk-js-event": { t: "Petani Kode — Event di JavaScript", u: "https://www.petanikode.com/javascript-event/" },
  "pk-json": { t: "Petani Kode — JSON untuk pemula", u: "https://www.petanikode.com/json-pemula/" },
  "yt-wpu-js": { t: "YouTube WPU — Playlist Dasar Pemrograman dengan JavaScript", u: "https://www.youtube.com/playlist?list=PLFIM0718LjIWXagluzROrA-iBY9eeUt4w" },

  /* ---- React JS Dasar ---- */
  "mh-r-intro": { t: "Mahir.dev — Apa itu React JS?", u: "https://mahir.dev/belajar/reactjs/apa-itu-reactjs" },
  "mh-r-vite": { t: "Mahir.dev — Proyek React pertama dengan Vite", u: "https://mahir.dev/belajar/reactjs/proyek-react-pertama-vite" },
  "mh-r-jsx": { t: "Mahir.dev — JSX: HTML di JavaScript", u: "https://mahir.dev/belajar/reactjs/jsx-html-di-javascript" },
  "mh-r-comp": { t: "Mahir.dev — Komponen React", u: "https://mahir.dev/belajar/reactjs/komponen-react" },
  "mh-r-props": { t: "Mahir.dev — Props di React", u: "https://mahir.dev/belajar/reactjs/props-di-react" },
  "mh-r-state": { t: "Mahir.dev — State di React (useState)", u: "https://mahir.dev/belajar/reactjs/state-di-react-usestate" },
  "mh-r-event": { t: "Mahir.dev — Event handling di React", u: "https://mahir.dev/belajar/reactjs/event-handling-di-react" },
  "mh-r-cond": { t: "Mahir.dev — Conditional rendering", u: "https://mahir.dev/belajar/reactjs/conditional-rendering-di-react" },
  "mh-r-list": { t: "Mahir.dev — Merender list dan key", u: "https://mahir.dev/belajar/reactjs/merender-list-and-keys-di-react" },
  "mh-r-form": { t: "Mahir.dev — Form dan input di React", u: "https://mahir.dev/belajar/reactjs/form-and-input-di-react" },
  "mh-r-effect": { t: "Mahir.dev — Hook useEffect", u: "https://mahir.dev/belajar/reactjs/hook-useeffect-di-react" },
  "mh-r-lift": { t: "Mahir.dev — Berbagi state (lifting state up)", u: "https://mahir.dev/belajar/reactjs/berbagi-state-di-react-lifting-up" },
  "rd-jsx": { t: "React.dev (ID) — Menulis markup dengan JSX", u: "https://id.react.dev/learn/writing-markup-with-jsx" },
  "rd-curly": { t: "React.dev (ID) — JavaScript di JSX dengan kurung kurawal", u: "https://id.react.dev/learn/javascript-in-jsx-with-curly-braces" },
  "rd-comp": { t: "React.dev (ID) — Komponen pertama Anda", u: "https://id.react.dev/learn/your-first-component" },
  "rd-import": { t: "React.dev (ID) — Impor dan ekspor komponen", u: "https://id.react.dev/learn/importing-and-exporting-components" },
  "rd-props": { t: "React.dev (ID) — Mengoper props ke komponen", u: "https://id.react.dev/learn/passing-props-to-a-component" },
  "rd-cond": { t: "React.dev (ID) — Rendering kondisional", u: "https://id.react.dev/learn/conditional-rendering" },
  "rd-list": { t: "React.dev (ID) — Merender list", u: "https://id.react.dev/learn/rendering-lists" },
  "rd-event": { t: "React.dev (ID) — Menanggapi event", u: "https://id.react.dev/learn/responding-to-events" },
  "rd-state": { t: "React.dev (ID) — State: memori komponen", u: "https://id.react.dev/learn/state-a-components-memory" },
  "rd-queue": { t: "React.dev (ID) — Antrean pembaruan state", u: "https://id.react.dev/learn/queueing-a-series-of-state-updates" },
  "rd-obj": { t: "React.dev (ID) — Memperbarui objek di state", u: "https://id.react.dev/learn/updating-objects-in-state" },
  "rd-arr": { t: "React.dev (ID) — Memperbarui array di state", u: "https://id.react.dev/learn/updating-arrays-in-state" },
  "rd-usestate": { t: "React.dev (ID) — Referensi useState", u: "https://id.react.dev/reference/react/useState" },
  "rd-useeffect": { t: "React.dev (ID) — Referensi useEffect", u: "https://id.react.dev/reference/react/useEffect" },
  "rd-input": { t: "React.dev (ID) — Komponen <input>", u: "https://id.react.dev/reference/react-dom/components/input" },
  "rd-share": { t: "React.dev (ID) — Berbagi state antar komponen", u: "https://id.react.dev/learn/sharing-state-between-components" },
  "pk-react-pemula": { t: "Petani Kode — Belajar React untuk pemula", u: "https://www.petanikode.com/reactjs-untuk-pemula/" },
  "pk-react-jsx": { t: "Petani Kode — Mengenal JSX di React", u: "https://www.petanikode.com/reactjs-jsx/" },
  "pk-react-komponen": { t: "Petani Kode — Komponen di React", u: "https://www.petanikode.com/reactjs-komponen/" },
  "yt-react-pojok": { t: "YouTube Pojok Code — Playlist React JS Tutorial (Bahasa Indonesia)", u: "https://www.youtube.com/playlist?list=PLhzwHCJWMbnvR4vqEcGM3rKvoo6_sITuS" },
  "yt-react-dasar": { t: "YouTube Wahidev Academy — Playlist React JS Dasar", u: "https://www.youtube.com/playlist?list=PLIan8aHxsPj0XtJjWW04hN24fWXrCpLkY" },
};

const QUESTIONS = [
  /* =================== GIT & GITHUB (15) =================== */
  { id: "g01", cat: "git", topic: "git", level: "mudah", q: "Apa perbedaan **Git** dan **GitHub**?", opts: ["Git adalah sistem version control di komputer, GitHub adalah layanan online untuk menyimpan repository Git", "Git dan GitHub adalah dua nama untuk aplikasi yang sama", "GitHub dipasang di komputer, Git adalah website-nya", "Git khusus untuk JavaScript, GitHub untuk semua bahasa"], k: "H1UcS0M=",
    why: "**Git** adalah alat pencatat riwayat perubahan kode (version control) yang berjalan di komputer kita. **GitHub** adalah layanan online tempat menyimpan dan berbagi repository Git.", refs: ["mh-git-intro", "gb-intro", "pk-git-pemula"] },
  { id: "g02", cat: "git", topic: "git", level: "mudah", q: "Kamu baru membuat folder project dan ingin mulai melacaknya dengan Git. Perintah yang tepat adalah…", opts: ["`git start`", "`git init`", "`git new`", "`git create`"], k: "H1UfS0I=",
    why: "`git init` membuat repository Git baru (folder tersembunyi `.git`) di folder saat ini. Setelah itu Git mulai bisa mencatat perubahan.", refs: ["mh-git-init", "pk-git-init"] },
  { id: "g03", cat: "git", topic: "git", level: "mudah", q: "Perintah untuk melihat file mana yang **berubah**, sudah di-*stage*, atau belum dilacak adalah…", opts: ["`git log`", "`git check`", "`git status`", "`git diff --all`"], k: "H1UeS0E=",
    why: "`git status` menampilkan kondisi working directory: file baru (untracked), file yang diubah, dan file yang siap di-commit. `git log` justru untuk melihat riwayat commit.", refs: ["mh-git-commit", "gb-record"] },
  { id: "g04", cat: "git", topic: "git", level: "sedang", q: "Apa fungsi perintah `git add index.html`?", opts: ["Membuat file `index.html` baru", "Mengirim `index.html` ke GitHub", "Memasukkan perubahan `index.html` ke staging area agar siap di-commit", "Menghapus `index.html` dari repository"], k: "H1UZS0E=",
    why: "`git add` memindahkan perubahan ke **staging area**. Commit hanya menyimpan perubahan yang sudah di-stage.", refs: ["mh-git-commit", "pk-git-commit"] },
  { id: "g05", cat: "git", topic: "git", level: "sedang", q: "Urutan perintah yang **benar** untuk menyimpan perubahan lalu mengirimnya ke GitHub adalah…", opts: ["`git commit` → `git add` → `git push`", "`git push` → `git add` → `git commit`", "`git add .` → `git commit -m \"pesan\"` → `git push`", "`git add .` → `git push` → `git commit -m \"pesan\"`"], k: "H1UYS0E=",
    why: "Alurnya: **stage** dulu (`git add`), lalu **simpan** sebagai commit (`git commit -m`), terakhir **kirim** ke remote (`git push`).", refs: ["mh-git-push", "yt-wpu-git"] },
  { id: "g06", cat: "git", topic: "git", level: "sedang", q: "Perintah apa yang membuat branch baru bernama `fitur-login` sekaligus langsung pindah ke branch tersebut?", opts: ["`git branch -d fitur-login`", "`git switch -c fitur-login`", "`git merge fitur-login`", "`git push fitur-login`"], k: "H1UbS0I=",
    why: "`git switch -c fitur-login` (atau versi lama `git checkout -b fitur-login`) membuat branch baru lalu pindah ke sana. `-d` justru menghapus branch.", refs: ["mh-git-branch", "pk-git-branch", "yt-wpu-branch"] },
  { id: "g07", cat: "git", topic: "git", level: "sedang", q: "Kamu sudah membuat repository kosong di GitHub. Perintah untuk menghubungkan repository lokal ke repository GitHub itu adalah…", opts: ["`git remote add origin <url-repo>`", "`git connect github <url-repo>`", "`git clone origin`", "`git init <url-repo>`"], k: "H1UaS0M=",
    why: "`git remote add origin <url>` mendaftarkan alamat repository GitHub dengan nama `origin`. Setelah itu kita bisa `git push -u origin main`.", refs: ["mh-git-remote", "pk-git-remote", "yt-wpu-remote"] },
  { id: "g08", cat: "git", topic: "git", level: "mudah", q: "Temanmu sudah melakukan `push` perubahan baru ke GitHub. Perintah untuk mengambil perubahan itu ke repository lokalmu adalah…", opts: ["`git push`", "`git pull`", "`git add`", "`git status`"], k: "H1UVS0I=",
    why: "`git pull` mengambil commit terbaru dari remote lalu menggabungkannya ke branch lokal. `git push` arahnya kebalikan: mengirim.", refs: ["mh-git-pull", "pk-git-pull"] },
  { id: "g09", cat: "git", topic: "git", level: "mudah", q: "Perintah `git clone https://github.com/user/proyek.git` berfungsi untuk…", opts: ["Membuat repository kosong di GitHub", "Menyalin seluruh repository dari GitHub ke komputer kita", "Menghapus repository di GitHub", "Mengganti nama repository"], k: "H1UUS0I=",
    why: "`git clone` mengunduh salinan lengkap repository, termasuk seluruh riwayat commit-nya, ke komputer kita.", refs: ["pk-git-clone", "yt-wpu-github"] },
  { id: "g10", cat: "git", topic: "git", level: "sedang", q: "File `.gitignore` di project React biasanya berisi `node_modules/`. Apa tujuannya?", opts: ["Agar folder `node_modules` terhapus otomatis", "Agar Git tidak melacak folder `node_modules` sehingga tidak ikut di-commit dan di-push", "Agar `node_modules` hanya bisa dibaca admin", "Agar npm tidak bisa meng-install package"], k: "H1QdS0I=",
    why: "File/folder yang ditulis di `.gitignore` **diabaikan** oleh Git. `node_modules` sangat besar dan bisa dibuat ulang dengan `npm install`, jadi tidak perlu disimpan di repository.", refs: ["mh-git-ignore", "yt-git-1jam"] },

  { id: "g11", cat: "git", topic: "git", level: "mudah", q: "Sebelum membuat commit pertama, Git perlu tahu identitas pembuatnya. Perintah untuk mengatur **nama** pengguna adalah…", opts: ["`git config --global user.name \"Nama Kamu\"`", "`git user --name \"Nama Kamu\"`", "`git set name \"Nama Kamu\"`", "`git init --name \"Nama Kamu\"`"], k: "H1QcS0M=",
    why: "`git config --global user.name` dan `git config --global user.email` menyimpan identitas yang akan tercatat di setiap commit. Cukup diatur sekali per komputer.", refs: ["mh-git-config", "pk-git-pemula"] },
  { id: "g12", cat: "git", topic: "git", level: "sedang", q: "Kamu sedang berada di branch `main` dan ingin **menggabungkan** hasil kerja dari branch `fitur-login` ke `main`. Perintah yang tepat adalah…", opts: ["`git merge fitur-login`", "`git branch fitur-login`", "`git switch fitur-login`", "`git push fitur-login main`"], k: "H1QfS0M=",
    why: "`git merge <nama-branch>` menggabungkan commit dari branch tersebut ke branch yang **sedang aktif**. Jadi pastikan dulu kamu berada di `main`.", refs: ["mh-git-merge", "pk-git-branch"] },
  { id: "g13", cat: "git", topic: "git", level: "mudah", q: "Manakah pesan commit yang **paling baik**?", opts: ["`git commit -m \"update\"`", "`git commit -m \"asdf\"`", "`git commit -m \"Tambah validasi email di form daftar\"`", "`git commit -m \"perubahan lagi\"`"], k: "H1QeS0E=",
    why: "Pesan commit yang baik menjelaskan **apa yang diubah** secara singkat dan jelas, supaya riwayat project mudah dibaca oleh kamu dan tim di kemudian hari.", refs: ["pk-git-commit", "mh-git-commit"] },
  { id: "g14", cat: "git", topic: "git", level: "sedang", q: "Perintah untuk melihat riwayat commit secara **ringkas**, satu baris per commit, adalah…", opts: ["`git status --short`", "`git log --oneline`", "`git history`", "`git show --all`"], k: "H1QZS0I=",
    why: "`git log --oneline` menampilkan setiap commit dalam satu baris: kode hash singkat dan pesan commit-nya.", refs: ["pk-git-log", "gb-log"] },
  { id: "g15", cat: "git", topic: "git", level: "mudah", q: "Fitur GitHub untuk **mengusulkan perubahan** dari sebuah branch atau fork agar direview dulu sebelum digabung disebut…", opts: ["Issue", "Pull Request", "Release", "Star"], k: "H1QYS0I=",
    why: "**Pull Request** (PR) berisi usulan perubahan yang bisa didiskusikan dan direview, lalu di-*merge* oleh pemilik repository. Issue dipakai untuk melaporkan bug atau ide.", refs: ["mh-git-fork", "yt-wpu-github"] },

  /* =================== JAVASCRIPT DASAR (89) =================== */
  { id: "j01", cat: "js", topic: "dasar", level: "mudah", q: "Perintah untuk menampilkan teks `Halo` ke **console** browser adalah…", opts: ["`print(\"Halo\")`", "`console.log(\"Halo\")`", "`echo \"Halo\"`", "`document.console(\"Halo\")`"], k: "ElUcS0I=",
    why: "`console.log()` menampilkan nilai ke console (DevTools). `print` dan `echo` berasal dari bahasa lain.", refs: ["mh-js-output", "pk-js-output", "pk-js-dasar"] },
  { id: "j02", cat: "js", topic: "dasar", level: "sedang", q: "Apa yang terjadi saat kode berikut dijalankan?", code: `const nama = "Budi";
nama = "Andi";
console.log(nama);`, opts: ["Tampil `Andi`", "Tampil `Budi`", "Terjadi error karena variabel `const` tidak bisa diisi ulang", "Tampil `undefined`"], k: "ElUfS0E=",
    why: "Variabel `const` tidak bisa di-*assign* ulang. Baris kedua memicu `TypeError: Assignment to constant variable.`", refs: ["mh-js-var", "pk-js-var"] },
  { id: "j03", cat: "js", topic: "dasar", level: "mudah", q: "Kamu butuh variabel `skor` yang nilainya akan **berubah-ubah** selama permainan. Kata kunci yang paling tepat adalah…", opts: ["`const`", "`let`", "`static`", "`final`"], k: "ElUeS0I=",
    why: "`let` dipakai untuk nilai yang akan diubah. `const` untuk nilai yang tidak di-assign ulang. `var` adalah cara lama dan sebaiknya dihindari.", refs: ["mh-js-var", "pk-js-var"] },
  { id: "j04", cat: "js", topic: "dasar", level: "mudah", q: "Apa hasil dari kode berikut?", code: `console.log(typeof "123");`, opts: ["`\"number\"`", "`\"string\"`", "`\"text\"`", "`\"integer\"`"], k: "ElUZS0I=",
    why: "Nilai di dalam tanda kutip selalu bertipe **string**, walaupun isinya angka.", refs: ["mh-js-var", "pk-js-var"] },
  { id: "j05", cat: "js", topic: "dasar", level: "mudah", q: "Apa hasil dari `typeof 3.14`?", opts: ["`\"float\"`", "`\"decimal\"`", "`\"number\"`", "`\"double\"`"], k: "ElUYS0E=",
    why: "JavaScript hanya punya satu tipe untuk angka biasa, yaitu `number`, baik bilangan bulat maupun desimal.", refs: ["mh-js-var", "yt-wpu-js"] },
  { id: "j06", cat: "js", topic: "dasar", level: "sedang", q: "Manakah yang **bukan** tipe data primitif di JavaScript?", opts: ["`string`", "`boolean`", "`number`", "`object`"], k: "ElUbS0A=",
    why: "Tipe primitif antara lain `string`, `number`, `boolean`, `null`, dan `undefined`. `object` (termasuk array) adalah tipe non-primitif.", refs: ["mh-js-var", "pk-js-var"] },
  { id: "j07", cat: "js", topic: "kondisi", level: "sedang", q: "Apa output kode berikut?", code: `console.log("5" + 3);`, opts: ["`8`", "`\"53\"`", "`NaN`", "Error"], k: "ElUaS0I=",
    why: "Jika salah satu operand `+` adalah string, JavaScript menyambung (*concatenation*), bukan menjumlahkan. Hasilnya string `\"53\"`.", refs: ["mh-js-op", "pk-js-op"] },
  { id: "j08", cat: "js", topic: "kondisi", level: "sedang", q: "Apa output kode berikut?", code: `console.log("5" - 2);`, opts: ["`3`", "`\"52\"`", "`\"3\"`", "`NaN`"], k: "ElUVS0M=",
    why: "Operator `-` hanya untuk angka, jadi string `\"5\"` diubah otomatis menjadi number `5`. Hasilnya `3`.", refs: ["mh-js-op", "pk-js-op"] },
  { id: "j09", cat: "js", topic: "kondisi", level: "mudah", q: "Apa hasil dari `10 % 3`?", opts: ["`3`", "`3.33`", "`1`", "`0`"], k: "ElUUS0E=",
    why: "`%` (modulus) menghasilkan **sisa bagi**. 10 dibagi 3 = 3 sisa **1**.", refs: ["mh-js-op", "pk-js-op"] },
  { id: "j10", cat: "js", topic: "kondisi", level: "sedang", q: "Apa output kode berikut?", code: `console.log(5 == "5");
console.log(5 === "5");`, opts: ["`true` lalu `true`", "`false` lalu `false`", "`true` lalu `false`", "`false` lalu `true`"], k: "ElQdS0E=",
    why: "`==` hanya membandingkan nilai (tipe diubah dulu), sedangkan `===` membandingkan **nilai dan tipe**. `5` (number) dan `\"5\"` (string) beda tipe.", refs: ["mh-js-op", "pk-js-op"] },
  { id: "j11", cat: "js", topic: "dasar", level: "mudah", q: "Apa output kode berikut?", code: `let alamat;
console.log(alamat);`, opts: ["`null`", "`\"\"`", "`undefined`", "Error"], k: "ElQcS0E=",
    why: "Variabel yang dideklarasikan tanpa nilai awal otomatis bernilai `undefined`.", refs: ["mh-js-var", "pk-js-var"] },
  { id: "j12", cat: "js", topic: "dasar", level: "sedang", q: "Apa perbedaan `null` dan `undefined`?", opts: ["Keduanya sama persis", "`null` berarti sengaja dikosongkan oleh programmer, `undefined` berarti belum diberi nilai", "`null` adalah angka 0, `undefined` adalah string kosong", "`undefined` hanya muncul saat error"], k: "ElQfS0I=",
    why: "`undefined` muncul otomatis saat nilai belum ada. `null` diberikan **dengan sengaja** untuk menandai bahwa nilainya kosong.", refs: ["mh-js-var", "yt-wpu-js"] },
  { id: "j13", cat: "js", topic: "dasar", level: "mudah", q: "Apa output kode berikut?", code: `const nama = "Sari";
console.log(\`Halo, \${nama}!\`);`, opts: ["`Halo, ${nama}!`", "`Halo, Sari!`", "`Halo, nama!`", "Error"], k: "ElQeS0I=",
    why: "Ini **template literal**: string dengan backtick. Ekspresi di dalam `${...}` diganti dengan nilainya.", refs: ["mh-js-string", "pk-js-var"] },
  { id: "j14", cat: "js", topic: "dasar", level: "mudah", q: "Template literal di JavaScript ditulis menggunakan tanda…", opts: ["Kutip tunggal ( ' )", "Kutip ganda ( \" )", "Backtick ( ` )", "Kurung siku ( [ ] )"], k: "ElQZS0E=",
    why: "Template literal memakai **backtick** (tanda di kiri angka 1 pada keyboard), sehingga bisa menyisipkan `${ekspresi}` dan menulis string beberapa baris.", refs: ["mh-js-string", "yt-wpu-js"] },
  { id: "j15", cat: "js", topic: "kondisi", level: "mudah", q: "Apa output kode berikut?", code: `const nilai = 75;
if (nilai >= 80) {
  console.log("A");
} else if (nilai >= 70) {
  console.log("B");
} else {
  console.log("C");
}`, opts: ["`A`", "`B`", "`C`", "`B` lalu `C`"], k: "ElQYS0I=",
    why: "Kondisi diperiksa dari atas. `75 >= 80` salah, `75 >= 70` benar, jadi yang jalan hanya blok `\"B\"`. Blok lain dilewati.", refs: ["mh-js-if", "pk-js-if"] },
  { id: "j16", cat: "js", topic: "kondisi", level: "mudah", q: "Apa nilai `status` setelah kode berikut dijalankan?", code: `const umur = 16;
const status = umur >= 17 ? "Boleh bikin KTP" : "Belum boleh";`, opts: ["`\"Boleh bikin KTP\"`", "`\"Belum boleh\"`", "`true`", "`16`"], k: "ElQbS0I=",
    why: "Operator **ternary** `kondisi ? nilaiJikaBenar : nilaiJikaSalah`. Karena `16 >= 17` salah, yang dipakai nilai setelah `:`.", refs: ["mh-js-if", "pk-js-if"] },
  { id: "j17", cat: "js", topic: "kondisi", level: "sulit", q: "Apa output kode berikut? (perhatikan baik-baik `break`-nya)", code: `const hari = 2;
switch (hari) {
  case 1:
    console.log("Senin");
  case 2:
    console.log("Selasa");
  case 3:
    console.log("Rabu");
    break;
  default:
    console.log("Libur");
}`, opts: ["`Selasa`", "`Selasa` lalu `Rabu`", "`Senin` lalu `Selasa`", "`Selasa`, `Rabu`, lalu `Libur`"], k: "ElQaS0I=",
    why: "`case 2` cocok. Karena tidak ada `break` di `case 2`, eksekusi **terus jatuh** ke `case 3` (*fall-through*) sampai bertemu `break`.", refs: ["mh-js-if", "pk-js-if"] },
  { id: "j18", cat: "js", topic: "kondisi", level: "mudah", q: "Apa output dari `console.log(5 > 3 && 2 > 4)`?", opts: ["`true`", "`false`", "`5`", "`undefined`"], k: "ElQVS0I=",
    why: "`&&` (DAN) hanya `true` jika **kedua** sisi benar. `5 > 3` benar, tapi `2 > 4` salah, jadi hasilnya `false`.", refs: ["mh-js-op", "pk-js-op"] },
  { id: "j19", cat: "js", topic: "kondisi", level: "sulit", q: "Apa output kode berikut?", code: `const input = "";
const nama = input || "Tamu";
console.log(nama);`, opts: ["`\"\"`", "`\"Tamu\"`", "`true`", "`undefined`"], k: "ElQUS0I=",
    why: "`||` mengembalikan nilai kanan jika nilai kiri **falsy**. String kosong `\"\"` termasuk falsy, jadi hasilnya `\"Tamu\"`.", refs: ["mh-js-op", "pk-js-op"] },
  { id: "j20", cat: "js", topic: "kondisi", level: "sulit", q: "Manakah nilai berikut yang termasuk **truthy** (dianggap benar dalam `if`)?", opts: ["`0`", "`\"\"`", "`null`", "`\"0\"`"], k: "ElcdS0A=",
    why: "`\"0\"` adalah string yang **tidak kosong**, jadi truthy. Nilai falsy antara lain `0`, `\"\"`, `null`, `undefined`, `NaN`, dan `false`.", refs: ["mh-js-if", "mh-js-op"] },
  { id: "j21", cat: "js", topic: "kondisi", level: "mudah", q: "Apa output dari `console.log(!true)`?", opts: ["`true`", "`false`", "`!true`", "`undefined`"], k: "ElccS0I=",
    why: "Operator `!` (NOT) membalik nilai boolean. Kebalikan `true` adalah `false`.", refs: ["mh-js-op", "pk-js-op"] },
  { id: "j22", cat: "js", topic: "loop", level: "sedang", q: "Berapa nilai `total` di akhir kode berikut?", code: `let total = 0;
for (let i = 1; i <= 4; i++) {
  total += i;
}
console.log(total);`, opts: ["`4`", "`6`", "`10`", "`15`"], k: "ElcfS0E=",
    why: "Loop berjalan untuk `i` = 1, 2, 3, 4. `total` = 1 + 2 + 3 + 4 = **10**.", refs: ["mh-js-loop", "pk-js-loop"] },
  { id: "j23", cat: "js", topic: "loop", level: "sedang", q: "Apa output kode berikut?", code: `for (let i = 0; i < 5; i += 2) {
  console.log(i);
}`, opts: ["`0 1 2 3 4`", "`0 2 4`", "`2 4`", "`0 2 4 6`"], k: "ElceS0I=",
    why: "`i` mulai dari 0 dan bertambah 2 setiap putaran: 0, 2, 4. Saat `i` = 6, kondisi `i < 5` salah dan loop berhenti.", refs: ["mh-js-loop", "pk-js-loop"] },
  { id: "j24", cat: "js", topic: "loop", level: "sedang", q: "Apa output kode berikut?", code: `let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}`, opts: ["`3 2 1`", "`3 2 1 0`", "`2 1 0`", "Loop tidak pernah berhenti"], k: "ElcZS0M=",
    why: "Tampil 3, 2, 1. Saat `n` menjadi 0, kondisi `n > 0` salah dan loop berhenti sebelum mencetak 0.", refs: ["mh-js-loop", "pk-js-loop"] },
  { id: "j25", cat: "js", topic: "loop", level: "sedang", q: "Apa yang terjadi pada kode berikut?", code: `let i = 0;
while (i < 5) {
  console.log("Belajar JS");
}`, opts: ["Tampil 5 kali", "Tampil 1 kali", "Infinite loop (tidak pernah berhenti) karena `i` tidak pernah bertambah", "Error sintaks"], k: "ElcYS0E=",
    why: "Nilai `i` tidak pernah diubah, jadi `i < 5` selalu benar. Ini **infinite loop**. Tambahkan `i++` di dalam loop.", refs: ["mh-js-loop", "pk-js-loop"] },
  { id: "j26", cat: "js", topic: "loop", level: "sedang", q: "Apa output kode berikut?", code: `for (let i = 1; i <= 5; i++) {
  if (i === 3) break;
  console.log(i);
}`, opts: ["`1 2`", "`1 2 3`", "`1 2 4 5`", "`3`"], k: "ElcbS0M=",
    why: "`break` **menghentikan** loop sepenuhnya. Saat `i` = 3, loop langsung keluar sebelum mencetak 3.", refs: ["mh-js-loop", "pk-js-loop"] },
  { id: "j27", cat: "js", topic: "loop", level: "sedang", q: "Apa output kode berikut?", code: `for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;
  console.log(i);
}`, opts: ["`1 2`", "`1 2 4 5`", "`1 2 3 4 5`", "`3`"], k: "ElcaS0I=",
    why: "`continue` hanya **melewati** sisa putaran saat itu, lalu loop lanjut. Jadi hanya angka 3 yang tidak dicetak.", refs: ["mh-js-loop", "pk-js-loop"] },
  { id: "j28", cat: "js", topic: "fungsi", level: "mudah", q: "Apa output kode berikut?", code: `function tambah(a, b) {
  return a + b;
}
console.log(tambah(2, 3));`, opts: ["`23`", "`5`", "`a + b`", "`undefined`"], k: "ElcVS0I=",
    why: "Fungsi menerima `a = 2` dan `b = 3`, lalu `return` mengembalikan `2 + 3 = 5`.", refs: ["mh-js-fn", "pk-js-fn"] },
  { id: "j29", cat: "js", topic: "fungsi", level: "sulit", q: "Apa output kode berikut?", code: `function kali(a, b) {
  a * b;
}
console.log(kali(2, 3));`, opts: ["`6`", "`undefined`", "`null`", "Error"], k: "ElcUS0I=",
    why: "Fungsi ini menghitung `a * b` tetapi **tidak ada `return`**. Fungsi tanpa `return` mengembalikan `undefined`.", refs: ["mh-js-fn", "pk-js-fn"] },
  { id: "j30", cat: "js", topic: "fungsi", level: "sedang", q: "Apa output kode berikut?", code: `const kuadrat = (x) => x * x;
console.log(kuadrat(4));`, opts: ["`8`", "`16`", "`44`", "`undefined`"], k: "ElYdS0I=",
    why: "Ini **arrow function** dengan *implicit return*: jika badan fungsi hanya satu ekspresi tanpa `{ }`, hasilnya otomatis dikembalikan. 4 × 4 = 16.", refs: ["mh-js-fn", "yt-wpu-js"] },
  { id: "j31", cat: "js", topic: "fungsi", level: "sedang", q: "Apa output kode berikut?", code: `function sapa(nama = "Teman") {
  return "Halo " + nama;
}
console.log(sapa());`, opts: ["`Halo undefined`", "`Halo Teman`", "`Halo `", "Error karena argumen kosong"], k: "ElYcS0I=",
    why: "`nama = \"Teman\"` adalah **parameter default**. Nilai itu dipakai saat fungsi dipanggil tanpa argumen.", refs: ["mh-js-fn", "pk-js-fn"] },
  { id: "j32", cat: "js", topic: "fungsi", level: "sulit", q: "Apa output kode berikut?", code: `let x = 10;
function ubah() {
  let x = 20;
}
ubah();
console.log(x);`, opts: ["`10`", "`20`", "`undefined`", "Error"], k: "ElYfS0M=",
    why: "`let x = 20` di dalam fungsi membuat variabel **baru** yang hanya hidup di dalam fungsi (local scope). Variabel `x` di luar tetap 10.", refs: ["mh-pg-closure", "mh-js-fn"] },
  { id: "j33", cat: "js", topic: "fungsi", level: "sulit", q: "Apa yang terjadi saat kode berikut dijalankan?", code: `if (true) {
  let pesan = "Hai";
}
console.log(pesan);`, opts: ["Tampil `Hai`", "Tampil `undefined`", "`ReferenceError` karena `pesan` hanya ada di dalam blok `if`", "Tampil `true`"], k: "ElYeS0E=",
    why: "Variabel `let` dan `const` bersifat **block scope**: hanya ada di dalam `{ }` tempat ia dibuat. Di luar blok, `pesan` tidak dikenal.", refs: ["mh-js-var", "mh-pg-closure"] },
  { id: "j34", cat: "js", topic: "array", level: "mudah", q: "Apa output kode berikut?", code: `const buah = ["apel", "jeruk", "mangga"];
console.log(buah[1]);`, opts: ["`\"apel\"`", "`\"jeruk\"`", "`\"mangga\"`", "`undefined`"], k: "ElYZS0I=",
    why: "Index array dimulai dari **0**. `buah[0]` = apel, `buah[1]` = jeruk.", refs: ["mh-js-array", "pk-js-array"] },
  { id: "j35", cat: "js", topic: "array", level: "sedang", q: "Cara mengambil **elemen terakhir** dari array `buah` yang panjangnya bisa berubah-ubah adalah…", opts: ["`buah[buah.length]`", "`buah[buah.length - 1]`", "`buah.last`", "`buah[-1]`"], k: "ElYYS0I=",
    why: "Index terakhir = `length - 1` karena index mulai dari 0. `buah[buah.length]` selalu `undefined`.", refs: ["mh-js-array", "pk-js-array"] },
  { id: "j36", cat: "js", topic: "array", level: "sedang", q: "Apa output kode berikut?", code: `const angka = [1, 2];
angka.push(3);
console.log(angka);`, opts: ["`[1, 2]`", "`[1, 2, 3]`", "`[3, 1, 2]`", "Error karena array `const` tidak bisa diubah"], k: "ElYbS0I=",
    why: "`push()` menambah elemen di akhir array. `const` hanya melarang **assign ulang** (`angka = ...`), isi array tetap boleh diubah.", refs: ["mh-js-array", "pk-js-array"] },
  { id: "j37", cat: "js", topic: "array", level: "sulit", q: "Apa output kode berikut?", code: `const data = [1, 2, 3];
const x = data.pop();
console.log(x, data);`, opts: ["`1 [2, 3]`", "`3 [1, 2]`", "`3 [1, 2, 3]`", "`[1, 2] 3`"], k: "ElYaS0I=",
    why: "`pop()` **menghapus** elemen terakhir lalu **mengembalikannya**. Jadi `x` = 3 dan `data` tinggal `[1, 2]`.", refs: ["mh-js-array", "pk-js-array"] },
  { id: "j38", cat: "js", topic: "array", level: "mudah", q: "Apa output kode berikut?", code: `const hasil = [1, 2, 3].map((n) => n * 2);
console.log(hasil);`, opts: ["`[1, 2, 3]`", "`[2, 4, 6]`", "`12`", "`[1, 2, 3, 2, 4, 6]`"], k: "ElYVS0I=",
    why: "`map()` membuat **array baru** dengan menjalankan fungsi pada setiap elemen: 1×2, 2×2, 3×2.", refs: ["mh-js-array", "mh-pg-array"] },
  { id: "j39", cat: "js", topic: "array", level: "mudah", q: "Apa output kode berikut?", code: `const nilai = [5, 12, 8, 20];
console.log(nilai.filter((n) => n > 10));`, opts: ["`[12, 20]`", "`[5, 8]`", "`12`", "`true`"], k: "ElYUS0M=",
    why: "`filter()` mengembalikan array baru berisi elemen yang membuat kondisinya `true`. Yang lebih dari 10 hanya 12 dan 20.", refs: ["mh-js-array", "mh-pg-array"] },
  { id: "j40", cat: "js", topic: "array", level: "sedang", q: "Apa output kode berikut?", code: `const angka = [3, 7, 10, 15];
console.log(angka.find((n) => n > 5));`, opts: ["`[7, 10, 15]`", "`7`", "`15`", "`true`"], k: "ElEdS0I=",
    why: "`find()` mengembalikan **elemen pertama** yang memenuhi kondisi, bukan array. Elemen pertama yang lebih dari 5 adalah 7.", refs: ["mh-js-array", "mh-pg-array"] },
  { id: "j41", cat: "js", topic: "array", level: "sulit", q: "Apa output kode berikut?", code: `const total = [2, 4, 6].reduce((acc, n) => acc + n, 0);
console.log(total);`, opts: ["`[2, 4, 6]`", "`6`", "`12`", "`246`"], k: "ElEcS0E=",
    why: "`reduce()` meringkas array menjadi satu nilai. Mulai dari `acc = 0`: 0 + 2 = 2, 2 + 4 = 6, 6 + 6 = **12**.", refs: ["mh-pg-array", "mh-js-array"] },
  { id: "j42", cat: "js", topic: "array", level: "mudah", q: "Apa output dari `[\"a\", \"b\"].includes(\"c\")`?", opts: ["`true`", "`false`", "`-1`", "`undefined`"], k: "ElEfS0I=",
    why: "`includes()` mengecek apakah array berisi nilai tertentu dan mengembalikan boolean. `\"c\"` tidak ada, jadi `false`.", refs: ["mh-js-array", "pk-js-array"] },
  { id: "j43", cat: "js", topic: "array", level: "sedang", q: "Method array manakah yang **tidak** mengembalikan array baru (hasilnya selalu `undefined`)?", opts: ["`map()`", "`filter()`", "`forEach()`", "`slice()`"], k: "ElEeS0E=",
    why: "`forEach()` hanya menjalankan fungsi untuk setiap elemen, tanpa mengembalikan hasil. Kalau butuh array baru, pakai `map()` atau `filter()`.", refs: ["mh-js-array", "mh-pg-array"] },
  { id: "j44", cat: "js", topic: "array", level: "sedang", q: "Apa output kode berikut?", code: `const warna = ["merah", "hijau", "biru"];
console.log(warna.indexOf("ungu"));`, opts: ["`0`", "`3`", "`-1`", "`undefined`"], k: "ElEZS0E=",
    why: "`indexOf()` mengembalikan posisi elemen. Jika tidak ditemukan, hasilnya `-1`.", refs: ["mh-js-array", "pk-js-array"] },
  { id: "j45", cat: "js", topic: "dasar", level: "mudah", q: "Apa output dari `console.log(\"JavaScript\".length)`?", opts: ["`9`", "`10`", "`11`", "`\"JavaScript\"`"], k: "ElEYS0I=",
    why: "Properti `length` menghitung jumlah karakter. J-a-v-a-S-c-r-i-p-t = 10 karakter.", refs: ["mh-js-string", "yt-wpu-js"] },
  { id: "j46", cat: "js", topic: "dasar", level: "mudah", q: "Apa output dari `console.log(\"halo\".toUpperCase())`?", opts: ["`\"halo\"`", "`\"Halo\"`", "`\"HALO\"`", "Error"], k: "ElEbS0E=",
    why: "`toUpperCase()` mengubah semua huruf menjadi kapital dan mengembalikan string baru.", refs: ["mh-js-string", "pk-js-var"] },
  { id: "j47", cat: "js", topic: "objek", level: "mudah", q: "Apa output kode berikut?", code: `const siswa = { nama: "Rina", kelas: "XI" };
console.log(siswa.kelas);`, opts: ["`\"Rina\"`", "`\"XI\"`", "`{ kelas: \"XI\" }`", "`undefined`"], k: "ElEaS0I=",
    why: "Properti objek diakses dengan **dot notation** `objek.properti`. `siswa.kelas` bernilai `\"XI\"`.", refs: ["mh-js-obj", "pk-js-obj"] },
  { id: "j48", cat: "js", topic: "objek", level: "sulit", q: "Apa output kode berikut?", code: `const siswa = { nama: "Rina", kelas: "XI" };
const kunci = "nama";
console.log(siswa[kunci]);`, opts: ["`\"kunci\"`", "`\"Rina\"`", "`undefined`", "Error"], k: "ElEVS0I=",
    why: "**Bracket notation** `objek[variabel]` memakai **isi** variabel sebagai nama properti. `kunci` berisi `\"nama\"`, jadi hasilnya `siswa.nama`.", refs: ["mh-js-obj", "pk-js-obj"] },
  { id: "j49", cat: "js", topic: "objek", level: "sedang", q: "Apa output kode berikut?", code: `const siswa = { nama: "Rina" };
console.log(siswa.alamat);`, opts: ["`null`", "`\"\"`", "`undefined`", "`ReferenceError`"], k: "ElEUS0E=",
    why: "Mengakses properti yang **tidak ada** di objek menghasilkan `undefined`, bukan error.", refs: ["mh-js-obj", "pk-js-obj"] },
  { id: "j50", cat: "js", topic: "objek", level: "sedang", q: "Apa output kode berikut?", code: `const siswa = { nama: "Rina", kelas: "XI" };
const { nama, kelas } = siswa;
console.log(nama + "-" + kelas);`, opts: ["`nama-kelas`", "`Rina-XI`", "`undefined-undefined`", "Error"], k: "ElAdS0I=",
    why: "**Object destructuring** mengambil properti objek ke variabel dengan nama yang sama.", refs: ["mh-pg-destructuring", "mh-js-obj"] },
  { id: "j51", cat: "js", topic: "objek", level: "sedang", q: "Apa output kode berikut?", code: `const [a, b] = [10, 20, 30];
console.log(b);`, opts: ["`10`", "`20`", "`30`", "`[20, 30]`"], k: "ElAcS0I=",
    why: "**Array destructuring** mengambil elemen berdasarkan **urutan**: `a` = 10, `b` = 20. Elemen 30 diabaikan.", refs: ["mh-pg-destructuring", "mh-js-array"] },
  { id: "j52", cat: "js", topic: "objek", level: "sedang", q: "Apa output kode berikut?", code: `const a = [1, 2];
const b = [...a, 3];
console.log(b);`, opts: ["`[[1, 2], 3]`", "`[1, 2, 3]`", "`[3, 1, 2]`", "`[1, 2]`"], k: "ElAfS0I=",
    why: "**Spread operator** `...a` membuka isi array `a` ke dalam array baru. Teknik ini sering dipakai di React untuk menambah item tanpa mengubah array lama.", refs: ["mh-js-array", "mh-pg-destructuring"] },
  { id: "j53", cat: "js", topic: "objek", level: "sulit", q: "Apa isi `baru` setelah kode berikut dijalankan?", code: `const asli = { x: 1, y: 2 };
const baru = { ...asli, y: 5 };`, opts: ["`{ x: 1, y: 2 }`", "`{ x: 1, y: 5 }`", "`{ y: 5 }`", "`{ x: 1, y: 2, y: 5 }`"], k: "ElAeS0I=",
    why: "Spread menyalin `x` dan `y`, lalu `y: 5` yang ditulis setelahnya **menimpa** nilai `y` sebelumnya.", refs: ["mh-js-obj", "mh-pg-destructuring"] },
  { id: "j54", cat: "js", topic: "objek", level: "sedang", q: "Apa output kode berikut?", code: `const kelas = [
  { nama: "Ali", nilai: 90 },
  { nama: "Budi", nilai: 70 },
];
console.log(kelas.map((s) => s.nama));`, opts: ["`[\"Ali\", \"Budi\"]`", "`[90, 70]`", "`\"Ali\"`", "`[{ nama: \"Ali\" }, { nama: \"Budi\" }]`"], k: "ElAZS0M=",
    why: "`map()` mengambil properti `nama` dari setiap objek, lalu mengembalikan array baru berisi nama-nama itu.", refs: ["mh-pg-array", "mh-js-obj"] },
  { id: "j55", cat: "js", topic: "dom", level: "mudah", q: "Kode untuk memilih elemen HTML `<h1 id=\"judul\">` dengan `querySelector` adalah…", opts: ["`document.querySelector(\"judul\")`", "`document.querySelector(\".judul\")`", "`document.querySelector(\"#judul\")`", "`document.querySelector(\"id=judul\")`"], k: "ElAYS0E=",
    why: "`querySelector` memakai **selector CSS**: `#` untuk id, `.` untuk class, dan nama tag tanpa tanda apa pun.", refs: ["mh-js-dom-select", "pk-js-dom"] },
  { id: "j56", cat: "js", topic: "dom", level: "mudah", q: "Elemen `<p id=\"info\">` sudah dipilih ke variabel `info`. Cara mengganti teks di dalamnya menjadi `Selesai!` adalah…", opts: ["`info.value = \"Selesai!\"`", "`info.textContent = \"Selesai!\"`", "`info.text(\"Selesai!\")`", "`info = \"Selesai!\"`"], k: "ElAbS0I=",
    why: "`textContent` membaca atau mengganti teks di dalam elemen. `value` dipakai untuk elemen input.", refs: ["mh-js-dom-content", "pk-js-dom"] },
  { id: "j57", cat: "js", topic: "dom", level: "sedang", q: "Cara yang benar menjalankan fungsi `kirim` saat `tombol` diklik adalah…", opts: ["`tombol.addEventListener(\"click\", kirim)`", "`tombol.addEventListener(\"onclick\", kirim())`", "`tombol.click = kirim`", "`tombol.on(\"klik\", kirim)`"], k: "ElAaS0M=",
    why: "`addEventListener` menerima nama event (`\"click\"`, tanpa awalan `on`) dan **referensi fungsi** (tanpa `()`).", refs: ["mh-js-event", "pk-js-event"] },
  { id: "j58", cat: "js", topic: "async", level: "sedang", q: "Data dari server berupa teks JSON: `'{\"nama\":\"Andi\"}'`. Method untuk mengubahnya menjadi objek JavaScript adalah…", opts: ["`JSON.stringify()`", "`JSON.parse()`", "`JSON.toObject()`", "`Object.json()`"], k: "ElAVS0I=",
    why: "`JSON.parse()` mengubah **string JSON menjadi objek**. Kebalikannya, `JSON.stringify()` mengubah objek menjadi string JSON.", refs: ["mh-json", "pk-json"] },
  { id: "j59", cat: "js", topic: "async", level: "sulit", q: "Apa urutan output kode berikut?", code: `console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");`, opts: ["`A B C`", "`A C B`", "`B A C`", "`A C` (B tidak tampil)"], k: "ElAUS0I=",
    why: "Walau jeda 0 ms, callback `setTimeout` masuk antrean dan baru dijalankan setelah semua kode biasa (sinkron) selesai. Jadi A, C, baru B.", refs: ["mh-pg-eventloop", "yt-wpu-js"] },
  { id: "j60", cat: "js", topic: "async", level: "sedang", q: "Agar kata kunci `await` pada kode berikut bisa dipakai, fungsi `ambilData` harus…", code: `function ambilData() {
  const res = await fetch("https://api.contoh.com/siswa");
  const data = await res.json();
  return data;
}`, opts: ["Diberi kata kunci `async` di depannya: `async function ambilData()`", "Diganti menjadi arrow function", "Diberi `return` di baris pertama", "Dipanggil dengan `new ambilData()`"], k: "ElMdS0M=",
    why: "`await` hanya bisa dipakai di dalam fungsi yang ditandai `async`. `await` menunggu Promise (misalnya `fetch`) selesai.", refs: ["mh-pg-fetch", "mh-json"] },

  { id: "j61", cat: "js", topic: "dom", level: "mudah", q: "Kode untuk memilih **semua** elemen `<li>` di halaman sekaligus adalah…", opts: ["`document.querySelector(\"li\")`", "`document.querySelectorAll(\"li\")`", "`document.getElementById(\"li\")`", "`document.selectAll(\"li\")`"], k: "ElMcS0I=",
    why: "`querySelectorAll()` mengembalikan **semua** elemen yang cocok (berupa NodeList). `querySelector()` hanya mengambil elemen **pertama** yang cocok.", refs: ["mh-js-dom-select", "pk-js-dom"] },
  { id: "j62", cat: "js", topic: "dom", level: "sedang", q: "Elemen `menu` belum punya class `aktif`. Apa yang terjadi jika `menu.classList.toggle(\"aktif\")` dijalankan **dua kali**?", opts: ["Class `aktif` ditambahkan dua kali", "Class `aktif` ditambahkan, lalu dihapus lagi", "Terjadi error karena class sudah ada", "Semua class lain di `menu` ikut terhapus"], k: "ElMfS0I=",
    why: "`toggle()` menambahkan class jika belum ada, dan menghapusnya jika sudah ada. Panggilan pertama menambah, panggilan kedua menghapus. Cocok untuk tombol buka/tutup menu.", refs: ["mh-js-dom-content", "pk-js-dom"] },
  { id: "j63", cat: "js", topic: "dom", level: "sedang", q: "Siswa mengetik namanya di `<input id=\"nama\">`. Kode untuk **mengambil teks yang diketik** adalah…", opts: ["`document.querySelector(\"#nama\").textContent`", "`document.querySelector(\"#nama\").value`", "`document.querySelector(\"#nama\").innerText`", "`document.querySelector(\"#nama\").text`"], k: "ElMeS0I=",
    why: "Isi elemen form seperti `input` dibaca lewat properti `value`. `textContent` dipakai untuk teks di dalam elemen biasa seperti `p` atau `h1`.", refs: ["mh-js-dom-content", "mh-js-event"] },
  { id: "j64", cat: "js", topic: "dom", level: "sulit", q: "Apa yang tampil di halaman setelah kode berikut dijalankan?", code: `const box = document.querySelector("#box");
box.textContent = "<b>Halo</b>";`, opts: ["Tulisan **Halo** dengan huruf tebal", "Teks apa adanya: `<b>Halo</b>`", "Tidak tampil apa-apa", "Error karena ada tag HTML"], k: "ElMZS0I=",
    why: "`textContent` selalu memperlakukan isinya sebagai **teks biasa**, jadi tag HTML ikut tampil apa adanya. Untuk menyisipkan HTML dipakai `innerHTML`, tetapi hati-hati jika isinya berasal dari input pengguna.", refs: ["mh-js-dom-content", "pk-js-dom"] },

  { id: "j65", cat: "js", topic: "dasar", level: "mudah", q: "Manakah nama variabel yang **valid** di JavaScript?", opts: ["`2nilai`", "`nama-siswa`", "`namaSiswa`", "`let`"], k: "ElMYS0E=",
    why: "Nama variabel tidak boleh diawali angka, tidak boleh memakai tanda `-`, dan tidak boleh memakai kata kunci seperti `let`. Gaya umum di JavaScript adalah **camelCase**: `namaSiswa`.", refs: ["mh-js-var", "pk-js-var"] },
  { id: "j66", cat: "js", topic: "dasar", level: "mudah", q: "Apa output dari kode berikut?", code: `console.log("Belajar JS".includes("JS"));`, opts: ["`true`", "`false`", "`8`", "`\"JS\"`"], k: "ElMbS0M=",
    why: "`includes()` mengecek apakah string mengandung teks tertentu dan mengembalikan boolean. Teks `\"JS\"` ada di dalamnya, jadi hasilnya `true`.", refs: ["mh-js-string", "yt-wpu-js"] },
  { id: "j67", cat: "js", topic: "dasar", level: "sedang", q: "Apa output dari kode berikut?", code: `console.log(Number("12") + 3);`, opts: ["`15`", "`\"123\"`", "`\"15\"`", "`NaN`"], k: "ElMaS0M=",
    why: "`Number(\"12\")` mengubah string menjadi angka `12`, sehingga `+` menjumlahkan: 12 + 3 = 15. Tanpa `Number()`, hasilnya akan disambung menjadi `\"123\"`.", refs: ["mh-js-math", "mh-js-var"] },
  { id: "j68", cat: "js", topic: "kondisi", level: "mudah", q: "Apa output dari `console.log(7 > 3 || 2 > 5)`?", opts: ["`true`", "`false`", "`7`", "`undefined`"], k: "ElMVS0M=",
    why: "`||` (ATAU) bernilai `true` jika **salah satu** sisi benar. `7 > 3` sudah benar, jadi hasilnya `true`.", refs: ["mh-js-op", "pk-js-op"] },
  { id: "j69", cat: "js", topic: "kondisi", level: "sedang", q: "Apa output dari kode berikut?", code: `console.log(10 !== "10");`, opts: ["`true`", "`false`", "`10`", "Error"], k: "ElMUS0M=",
    why: "`!==` artinya **tidak identik**: membandingkan nilai dan tipe. `10` (number) dan `\"10\"` (string) beda tipe, jadi keduanya tidak identik dan hasilnya `true`.", refs: ["mh-js-op", "pk-js-op"] },
  { id: "j70", cat: "js", topic: "kondisi", level: "sedang", q: "Apa output kode berikut? (perhatikan urutan kondisinya)", code: `const nilai = 95;
if (nilai >= 60) {
  console.log("Lulus");
} else if (nilai >= 90) {
  console.log("Sangat baik");
}`, opts: ["`Lulus`", "`Sangat baik`", "`Lulus` lalu `Sangat baik`", "Tidak tampil apa-apa"], k: "ElIdS0M=",
    why: "`95 >= 60` sudah benar di kondisi pertama, sehingga blok `else if` tidak pernah diperiksa. Kondisi yang lebih ketat (`>= 90`) seharusnya ditulis **lebih dulu**.", refs: ["mh-js-if", "pk-js-if"] },
  { id: "j71", cat: "js", topic: "loop", level: "mudah", q: "Berapa kali teks `Hai` ditampilkan oleh kode berikut?", code: `for (let i = 0; i < 3; i++) {
  console.log("Hai");
}`, opts: ["2 kali", "3 kali", "4 kali", "Tidak berhenti"], k: "ElIcS0I=",
    why: "`i` bernilai 0, 1, 2. Saat `i` menjadi 3, kondisi `i < 3` salah dan loop berhenti. Jadi loop berjalan **3 kali**.", refs: ["mh-js-loop", "pk-js-loop"] },
  { id: "j72", cat: "js", topic: "loop", level: "sedang", q: "Apa output kode berikut?", code: `const kelas = ["X", "XI"];
for (const k of kelas) {
  console.log(k);
}`, opts: ["`X` lalu `XI`", "`0` lalu `1`", "`[\"X\", \"XI\"]`", "Error karena `const` di dalam loop"], k: "ElIfS0M=",
    why: "`for...of` mengambil **isi** setiap elemen array secara berurutan. Memakai `const` aman karena setiap putaran membuat variabel `k` baru.", refs: ["mh-js-loop", "mh-js-array"] },
  { id: "j73", cat: "js", topic: "loop", level: "sedang", q: "Apa output kode berikut?", code: `let x = 10;
do {
  console.log(x);
  x++;
} while (x < 5);`, opts: ["Tidak tampil apa-apa", "`10`", "`10 11 12 13 14`", "Loop tidak pernah berhenti"], k: "ElIeS0I=",
    why: "`do...while` menjalankan isi loop **minimal sekali** sebelum mengecek kondisi. Setelah mencetak 10, `x` menjadi 11 dan `11 < 5` salah, jadi loop berhenti.", refs: ["mh-js-loop", "pk-js-loop"] },
  { id: "j74", cat: "js", topic: "loop", level: "sulit", q: "Berapa nilai `n` di akhir kode berikut?", code: `let n = 0;
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 2; j++) {
    n++;
  }
}
console.log(n);`, opts: ["`5`", "`6`", "`3`", "`2`"], k: "ElIZS0I=",
    why: "Ini **nested loop**. Loop dalam berjalan 2 kali untuk **setiap** putaran loop luar (3 kali), jadi `n++` dijalankan 3 × 2 = 6 kali.", refs: ["mh-js-loop", "pk-js-loop"] },
  { id: "j75", cat: "js", topic: "fungsi", level: "mudah", q: "Fungsi `salam` sudah dibuat dengan `function salam() { ... }`. Cara **menjalankan** fungsi tersebut adalah…", opts: ["`salam`", "`salam()`", "`call salam`", "`function salam()`"], k: "ElIYS0I=",
    why: "Fungsi dijalankan dengan menulis namanya diikuti tanda kurung: `salam()`. Menulis `salam` saja hanya merujuk ke fungsinya tanpa menjalankannya.", refs: ["mh-js-fn", "pk-js-fn"] },
  { id: "j76", cat: "js", topic: "fungsi", level: "sedang", q: "Apa output kode berikut?", code: `function cek() {
  return "A";
  console.log("B");
}
console.log(cek());`, opts: ["`A`", "`B`", "`B` lalu `A`", "`undefined`"], k: "ElIbS0M=",
    why: "`return` langsung **menghentikan** fungsi dan mengembalikan nilainya. Baris setelah `return` tidak pernah dijalankan, jadi `B` tidak tampil.", refs: ["mh-js-fn", "pk-js-fn"] },
  { id: "j77", cat: "js", topic: "fungsi", level: "sulit", q: "Apa output kode berikut?", code: `function luas(p, l) {
  return p * l;
}
console.log(luas(4));`, opts: ["`4`", "`16`", "`NaN`", "`0`"], k: "ElIaS0E=",
    why: "Argumen kedua tidak dikirim, sehingga `l` bernilai `undefined`. Hasil `4 * undefined` adalah `NaN` (*Not a Number*).", refs: ["mh-js-fn", "pk-js-fn"] },
  { id: "j78", cat: "js", topic: "fungsi", level: "sulit", q: "Apa output kode berikut? (perhatikan kurung kurawalnya)", code: `const tambah = (a, b) => {
  a + b;
};
console.log(tambah(1, 2));`, opts: ["`3`", "`undefined`", "`\"12\"`", "Error"], k: "ElIVS0I=",
    why: "Jika badan arrow function memakai `{ }`, hasilnya **tidak otomatis** dikembalikan. Harus ditulis `return a + b;`, atau tanpa kurung kurawal: `(a, b) => a + b`.", refs: ["mh-js-fn", "yt-wpu-js"] },
  { id: "j79", cat: "js", topic: "fungsi", level: "mudah", q: "Manakah penulisan **arrow function** yang benar?", opts: ["`const sapa = () => \"Halo\";`", "`const sapa = => () \"Halo\";`", "`const sapa() => \"Halo\";`", "`arrow sapa() { return \"Halo\"; }`"], k: "ElIUS0M=",
    why: "Arrow function ditulis `(parameter) => hasil`, lalu disimpan ke variabel. Jika tidak ada parameter, cukup tulis `()`.", refs: ["mh-js-fn", "yt-wpu-js"] },
  { id: "j80", cat: "js", topic: "fungsi", level: "sedang", q: "Apa output kode berikut?", code: `function jalankan(fn) {
  return fn(5);
}
console.log(jalankan((x) => x + 1));`, opts: ["`5`", "`6`", "`x + 1`", "`undefined`"], k: "El0dS0I=",
    why: "Fungsi bisa dikirim sebagai argumen (disebut **callback**). `jalankan` memanggil `fn(5)`, yaitu `5 + 1 = 6`. Pola ini sama dengan `map` dan `addEventListener`.", refs: ["mh-js-fn", "mh-pg-closure"] },
  { id: "j81", cat: "js", topic: "fungsi", level: "sedang", q: "Berapa nilai `skor` yang ditampilkan?", code: `let skor = 0;
function tambahSkor() {
  skor += 10;
}
tambahSkor();
tambahSkor();
console.log(skor);`, opts: ["`0`", "`10`", "`20`", "Error"], k: "El0cS0E=",
    why: "Fungsi bisa mengubah variabel dari luar (global) karena di dalam fungsi tidak ada `let skor` baru. Dipanggil dua kali, jadi 0 + 10 + 10 = 20.", refs: ["mh-pg-closure", "mh-js-fn"] },
  { id: "j82", cat: "js", topic: "array", level: "mudah", q: "Apa output kode berikut?", code: `const tas = ["buku"];
tas.push("pensil", "penggaris");
console.log(tas.length);`, opts: ["`1`", "`2`", "`3`", "`4`"], k: "El0fS0E=",
    why: "`push()` bisa menambahkan beberapa elemen sekaligus ke akhir array. Isinya sekarang 3 elemen, jadi `length` = 3.", refs: ["mh-js-array", "pk-js-array"] },
  { id: "j83", cat: "js", topic: "array", level: "sulit", q: "Apa output kode berikut?", code: `console.log([10, 1, 5].sort());`, opts: ["`[1, 5, 10]`", "`[10, 5, 1]`", "`[1, 10, 5]`", "`[10, 1, 5]`"], k: "El0eS0E=",
    why: "Tanpa fungsi pembanding, `sort()` mengurutkan elemen **sebagai teks**, sehingga `\"10\"` ada sebelum `\"5\"`. Untuk angka, pakai `sort((a, b) => a - b)`.", refs: ["mh-pg-array", "mh-js-array"] },
  { id: "j84", cat: "js", topic: "array", level: "mudah", q: "Apa output dari `[\"a\", \"b\", \"c\"].join(\"-\")`?", opts: ["`\"abc\"`", "`\"a-b-c\"`", "`[\"a-b-c\"]`", "`\"a,b,c\"`"], k: "El0ZS0I=",
    why: "`join()` menggabungkan semua elemen array menjadi **satu string** dengan pemisah yang ditentukan, di sini tanda `-`.", refs: ["mh-js-array", "pk-js-array"] },
  { id: "j85", cat: "js", topic: "objek", level: "sedang", q: "Apa output kode berikut?", code: `const siswa = [
  { nama: "Ali", nilai: 80 },
  { nama: "Budi", nilai: 60 },
  { nama: "Cici", nilai: 90 },
];
console.log(siswa.filter((s) => s.nilai >= 75).length);`, opts: ["`1`", "`2`", "`3`", "`[\"Ali\", \"Cici\"]`"], k: "El0YS0I=",
    why: "`filter()` menyaring objek yang nilainya minimal 75, yaitu Ali dan Cici. Array hasilnya berisi 2 objek, jadi `length` = 2.", refs: ["mh-js-obj", "mh-pg-array"] },
  { id: "j86", cat: "js", topic: "objek", level: "mudah", q: "Apa output kode berikut?", code: `const hp = { merk: "Lokal", baterai: 50 };
hp.baterai = 80;
console.log(hp.baterai);`, opts: ["`50`", "`80`", "`130`", "Error karena `const`"], k: "El0bS0I=",
    why: "Properti objek boleh diubah walaupun objeknya dideklarasikan dengan `const`. Yang dilarang hanya mengganti seluruh objek (`hp = ...`).", refs: ["mh-js-obj", "pk-js-obj"] },
  { id: "j87", cat: "js", topic: "async", level: "sedang", q: "Apa hasil dari `JSON.stringify({ nilai: 90 })`?", opts: ["Objek `{ nilai: 90 }`", "String `'{\"nilai\":90}'`", "String `\"[object Object]\"`", "Angka `90`"], k: "El0aS0I=",
    why: "`JSON.stringify()` mengubah objek menjadi **string JSON**. Nama properti ditulis dengan tanda kutip ganda. Format ini dipakai saat mengirim data ke server atau menyimpannya di `localStorage`.", refs: ["mh-json", "pk-json"] },
  { id: "j88", cat: "js", topic: "async", level: "mudah", q: "Apa yang langsung dikembalikan oleh `fetch(\"https://api.contoh.com/data\")`?", opts: ["Data JSON yang sudah jadi", "Sebuah **Promise**", "String HTML halaman", "`undefined`"], k: "El0VS0I=",
    why: "`fetch()` bekerja secara asynchronous dan mengembalikan **Promise**. Hasilnya diambil dengan `await` (atau `.then()`), lalu diubah dengan `res.json()`.", refs: ["mh-pg-fetch", "mh-json"] },
  { id: "j89", cat: "js", topic: "async", level: "sedang", q: "Apa output kode berikut?", code: `localStorage.setItem("skor", 90);
console.log(typeof localStorage.getItem("skor"));`, opts: ["`\"number\"`", "`\"string\"`", "`\"object\"`", "`\"undefined\"`"], k: "El0US0I=",
    why: "`localStorage` selalu menyimpan data sebagai **string**. Angka 90 disimpan sebagai `\"90\"`. Untuk objek atau array, gunakan `JSON.stringify()` saat menyimpan dan `JSON.parse()` saat membaca.", refs: ["mh-js-storage", "mh-json"] },

  /* =================== REACT JS DASAR (42) =================== */
  { id: "r01", cat: "react", topic: "komponen", level: "mudah", q: "Dalam React, tampilan sebuah website dipecah menjadi bagian-bagian kecil yang bisa dipakai ulang. Bagian kecil ini disebut…", opts: ["Modul CSS", "Komponen", "Template HTML", "Plugin"], k: "ClUcS0I=",
    why: "React membangun UI dari **komponen**: fungsi JavaScript yang mengembalikan tampilan dan bisa dipakai berulang kali.", refs: ["mh-r-intro", "pk-react-pemula"] },
  { id: "r02", cat: "react", topic: "komponen", level: "mudah", q: "Perintah untuk membuat project React baru menggunakan **Vite** adalah…", opts: ["`npm create vite@latest`", "`npm install react-app`", "`vite new react`", "`npx react start`"], k: "ClUfS0M=",
    why: "`npm create vite@latest` menjalankan pembuat project Vite. Setelah itu pilih template React, lalu jalankan `npm install` dan `npm run dev`.", refs: ["mh-r-vite", "yt-react-dasar"] },
  { id: "r03", cat: "react", topic: "jsx", level: "mudah", q: "Manakah penulisan tag gambar yang **valid** di JSX?", opts: ["`<img src=\"logo.png\">`", "`<img src=\"logo.png\" />`", "`<img src=\"logo.png\"></img src>`", "`<img>logo.png</img>`"], k: "ClUeS0I=",
    why: "Di JSX, semua tag **wajib ditutup**. Tag tanpa isi seperti `img`, `input`, dan `br` ditulis *self-closing*: `<img ... />`.", refs: ["rd-jsx", "mh-r-jsx"] },
  { id: "r04", cat: "react", topic: "jsx", level: "mudah", q: "Cara memberi class CSS `kartu` ke sebuah `div` di JSX adalah…", opts: ["`<div class=\"kartu\">`", "`<div className=\"kartu\">`", "`<div css=\"kartu\">`", "`<div class={kartu}>`"], k: "ClUZS0I=",
    why: "`class` adalah kata kunci JavaScript, jadi JSX memakai `className`.", refs: ["rd-jsx", "pk-react-jsx"] },
  { id: "r05", cat: "react", topic: "jsx", level: "sedang", q: "Penulisan inline style yang **benar** di JSX adalah…", opts: ["`<p style=\"color: red\">`", "`<p style={color: \"red\"}>`", "`<p style={{ color: \"red\" }}>`", "`<p style=[color: red]>`"], k: "ClUYS0E=",
    why: "`style` di JSX menerima **objek** JavaScript. Kurung kurawal luar = masuk mode JavaScript, kurung kurawal dalam = objeknya. Nama properti CSS ditulis camelCase, misalnya `fontSize`.", refs: ["rd-curly", "mh-r-jsx"] },
  { id: "r06", cat: "react", topic: "jsx", level: "mudah", q: "Apa yang tampil di browser dari JSX berikut?", code: `<p>Total: {2 + 3}</p>`, lang: "jsx", opts: ["`Total: {2 + 3}`", "`Total: 5`", "`Total: 2 + 3`", "`Total: 23`"], k: "ClUbS0I=",
    why: "Isi `{ }` di JSX adalah **ekspresi JavaScript** yang dihitung dulu sebelum ditampilkan. 2 + 3 = 5.", refs: ["rd-curly", "mh-r-jsx"] },
  { id: "r07", cat: "react", topic: "komponen", level: "sedang", q: "Komponen berikut dipakai sebagai `<tombol />`, tetapi tidak muncul sesuai harapan. Apa penyebabnya?", code: `function tombol() {
  return <button>Klik</button>;
}`, lang: "jsx", opts: ["Komponen harus memakai `class`", "Nama komponen harus diawali **huruf kapital**, misalnya `Tombol`", "Komponen tidak boleh mengembalikan `button`", "Harus memakai `export` di dalam fungsi"], k: "ClUaS0I=",
    why: "React menganggap tag berhuruf kecil sebagai **tag HTML biasa**. Komponen buatan sendiri wajib diawali huruf kapital: `<Tombol />`.", refs: ["rd-comp", "mh-r-comp"] },
  { id: "r08", cat: "react", topic: "komponen", level: "sedang", q: "File `Header.jsx` berisi `export default function Header() {...}`. Cara meng-import-nya di `App.jsx` adalah…", opts: ["`import { Header } from \"./Header\";`", "`import Header from \"./Header\";`", "`require Header from \"./Header\";`", "`include \"./Header\";`"], k: "ClUVS0I=",
    why: "**Default export** di-import **tanpa** kurung kurawal. Kurung kurawal `{ }` dipakai untuk *named export*.", refs: ["rd-import", "pk-react-komponen"] },
  { id: "r09", cat: "react", topic: "props", level: "mudah", q: "Apa yang tampil di browser?", code: `function Sapa(props) {
  return <h1>Halo, {props.nama}!</h1>;
}

<Sapa nama="Dina" />`, lang: "jsx", opts: ["`Halo, props.nama!`", "`Halo, Dina!`", "`Halo, nama!`", "`Halo, !`"], k: "ClUUS0I=",
    why: "Atribut `nama=\"Dina\"` dikirim sebagai **props**. Di dalam komponen, nilainya dibaca lewat `props.nama`.", refs: ["rd-props", "mh-r-props"] },
  { id: "r10", cat: "react", topic: "props", level: "sedang", q: "Manakah cara **destructuring props** yang benar untuk komponen yang menerima `judul` dan `harga`?", opts: ["`function Kartu(judul, harga) {...}`", "`function Kartu({ judul, harga }) {...}`", "`function Kartu([judul, harga]) {...}`", "`function Kartu(props.judul, props.harga) {...}`"], k: "ClQdS0I=",
    why: "Props diterima sebagai **satu objek**, jadi bisa di-destructure dengan `{ judul, harga }` di parameter.", refs: ["rd-props", "mh-r-props"] },
  { id: "r11", cat: "react", topic: "props", level: "sedang", q: "Agar props `harga` diterima sebagai **number** (bukan string), cara menulisnya adalah…", opts: ["`<Produk harga=\"15000\" />`", "`<Produk harga={15000} />`", "`<Produk harga=15000 />`", "`<Produk harga=\"{15000}\" />`"], k: "ClQcS0I=",
    why: "Nilai dalam tanda kutip selalu string. Untuk number, boolean, array, atau objek, pakai kurung kurawal: `harga={15000}`.", refs: ["rd-props", "rd-curly"] },
  { id: "r12", cat: "react", topic: "props", level: "sedang", q: "Pada `<Kotak><p>Isi kotak</p></Kotak>`, bagaimana komponen `Kotak` mengakses elemen `<p>` di dalamnya?", opts: ["`props.content`", "`props.children`", "`props.inner`", "`this.slot`"], k: "ClQfS0I=",
    why: "Isi di antara tag pembuka dan penutup komponen otomatis dikirim sebagai props khusus bernama `children`.", refs: ["rd-props", "mh-r-props"] },
  { id: "r13", cat: "react", topic: "list", level: "mudah", q: "Saat merender list, muncul peringatan: *\"Each child in a list should have a unique key prop\"*. Solusinya adalah…", code: `{siswa.map((s) => (
  <li>{s.nama}</li>
))}`, lang: "jsx", opts: ["Ganti `map` dengan `forEach`", "Tambahkan `key={s.id}` pada `<li>`", "Bungkus dengan `<div>`", "Tambahkan `id=\"list\"` pada `<ul>`"], k: "ClQeS0I=",
    why: "Setiap elemen hasil `map` butuh `key` unik agar React bisa melacak item mana yang berubah. Pakai id dari data: `<li key={s.id}>`.", refs: ["rd-list", "mh-r-list"] },
  { id: "r14", cat: "react", topic: "list", level: "sedang", q: "Untuk list tugas yang bisa ditambah, dihapus, dan diurutkan ulang, nilai `key` yang **paling baik** adalah…", opts: ["`Math.random()`", "Index dari `map` (`i`)", "`id` unik dari setiap data", "Teks judul tugas"], k: "ClQZS0E=",
    why: "`key` harus **unik dan stabil**. `Math.random()` berubah tiap render. Index bisa bergeser saat item dihapus atau diurutkan. Judul bisa kembar.", refs: ["rd-list", "mh-r-list"] },
  { id: "r15", cat: "react", topic: "kondisi", level: "mudah", q: "Jika `isLogin` bernilai `false`, komponen apa yang tampil?", code: `{isLogin ? <Dashboard /> : <FormLogin />}`, lang: "jsx", opts: ["`<Dashboard />`", "`<FormLogin />`", "Keduanya", "Tidak ada"], k: "ClQYS0I=",
    why: "Operator ternary: jika kondisi `false`, yang dirender adalah bagian setelah `:`.", refs: ["rd-cond", "mh-r-cond"] },
  { id: "r16", cat: "react", topic: "kondisi", level: "sulit", q: "Jika `jumlahPesan` bernilai `0`, apa yang tampil di layar?", code: `<div>
  {jumlahPesan && <p>Ada pesan baru!</p>}
</div>`, lang: "jsx", opts: ["Tidak tampil apa-apa", "Angka `0`", "`Ada pesan baru!`", "`false`"], k: "ClQbS0I=",
    why: "`0 && ...` menghasilkan `0`, dan React **menampilkan angka 0**. Gunakan kondisi boolean: `{jumlahPesan > 0 && ...}`.", refs: ["rd-cond", "mh-r-cond"] },
  { id: "r17", cat: "react", topic: "event", level: "mudah", q: "Event yang tepat untuk menjalankan fungsi setiap kali isi `<input>` diketik adalah…", opts: ["`onClick`", "`onChange`", "`onSubmit`", "`onLoad`"], k: "ClQaS0I=",
    why: "`onChange` dipanggil setiap kali nilai input berubah. Di React, nama event ditulis camelCase.", refs: ["rd-event", "mh-r-event"] },
  { id: "r18", cat: "react", topic: "event", level: "sedang", q: "Fungsi `hapus(id)` harus dipanggil **hanya saat tombol diklik**. Penulisan yang benar adalah…", opts: ["`<button onClick={hapus(id)}>`", "`<button onClick={() => hapus(id)}>`", "`<button onClick=\"hapus(id)\">`", "`<button onclick={hapus}>`"], k: "ClQVS0I=",
    why: "`onClick={hapus(id)}` langsung menjalankan fungsi saat render. Bungkus dengan arrow function agar fungsi baru jalan saat diklik.", refs: ["rd-event", "mh-r-event"] },
  { id: "r19", cat: "react", topic: "state", level: "mudah", q: "Cara meng-import hook `useState` yang benar adalah…", opts: ["`import useState from \"react-dom\";`", "`import { useState } from \"react\";`", "`import { useState } from \"react-hooks\";`", "`const useState = require(\"state\");`"], k: "ClQUS0I=",
    why: "`useState` adalah *named export* dari package `react`, jadi di-import dengan kurung kurawal.", refs: ["rd-usestate", "mh-r-state"] },
  { id: "r20", cat: "react", topic: "state", level: "mudah", q: "Apa nilai awal `nama` dari kode berikut?", code: `const [nama, setNama] = useState("");`, lang: "jsx", opts: ["`undefined`", "`null`", "String kosong `\"\"`", "Fungsi `setNama`"], k: "ClcdS0E=",
    why: "Argumen `useState(...)` adalah **nilai awal** state. Di sini nilai awalnya string kosong.", refs: ["rd-usestate", "mh-r-state"] },
  { id: "r21", cat: "react", topic: "state", level: "sulit", q: "Nilai `count` mula-mula `0`. Saat tombol diklik, apa yang tampil di console?", code: `function handleClick() {
  setCount(count + 1);
  console.log(count);
}`, lang: "jsx", opts: ["`1`", "`0`", "`undefined`", "Error"], k: "ClccS0I=",
    why: "Setter state **tidak langsung** mengubah variabel `count` di render saat ini. Nilai baru baru terlihat di render berikutnya, jadi console masih menampilkan 0.", refs: ["rd-state", "rd-queue"] },
  { id: "r22", cat: "react", topic: "state", level: "sulit", q: "Nilai `count` mula-mula `0`. Setelah tombol diklik **sekali**, berapa nilai `count`?", code: `function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}`, lang: "jsx", opts: ["`3`", "`1`", "`0`", "`2`"], k: "ClcfS0I=",
    why: "Ketiga baris memakai `count` yang sama (0), jadi ketiganya sama dengan `setCount(1)`. Untuk mendapat 3, pakai updater: `setCount(c => c + 1)`.", refs: ["rd-queue", "rd-usestate"] },
  { id: "r23", cat: "react", topic: "state", level: "sedang", q: "State `todos` berupa array. Cara **benar** menambah item `baru` adalah…", opts: ["`todos.push(baru)`", "`setTodos(todos.push(baru))`", "`setTodos([...todos, baru])`", "`todos = [...todos, baru]`"], k: "ClceS0E=",
    why: "State tidak boleh diubah langsung (*mutate*). Buat **array baru** dengan spread, lalu kirim ke setter.", refs: ["rd-arr", "mh-r-state"] },
  { id: "r24", cat: "react", topic: "state", level: "sedang", q: "State `user` berisi `{ nama: \"Ali\", kelas: \"X\" }`. Cara mengganti `nama` saja tanpa menghilangkan `kelas` adalah…", opts: ["`setUser({ nama: \"Budi\" })`", "`setUser({ ...user, nama: \"Budi\" })`", "`user.nama = \"Budi\"`", "`setUser(user.nama = \"Budi\")`"], k: "ClcZS0I=",
    why: "Setter **mengganti seluruh objek**. Salin dulu properti lama dengan `...user`, lalu timpa `nama`.", refs: ["rd-obj", "mh-r-state"] },
  { id: "r25", cat: "react", topic: "form", level: "sedang", q: "Pada controlled input berikut, `e.target.value` berisi…", code: `<input
  value={teks}
  onChange={(e) => setTeks(e.target.value)}
/>`, lang: "jsx", opts: ["Nama elemen input", "Isi teks input saat ini (setelah diketik)", "Nilai state sebelumnya", "Jumlah karakter yang diketik"], k: "ClcYS0I=",
    why: "`e.target` adalah elemen input yang memicu event, dan `.value` adalah isinya saat ini. Nilai itu disimpan ke state agar input tetap sinkron.", refs: ["rd-input", "mh-r-form"] },
  { id: "r26", cat: "react", topic: "form", level: "sedang", q: "Mengapa `e.preventDefault()` biasanya dipanggil di handler `onSubmit` sebuah form?", opts: ["Agar input menjadi kosong", "Agar halaman **tidak reload** saat form dikirim", "Agar tombol tidak bisa diklik", "Agar data terkirim ke server"], k: "ClcbS0I=",
    why: "Perilaku bawaan form HTML adalah mengirim data lalu **me-reload** halaman. `preventDefault()` mencegahnya supaya React yang mengolah datanya.", refs: ["mh-r-form", "rd-event"] },
  { id: "r27", cat: "react", topic: "effect", level: "sedang", q: "Kapan efek berikut dijalankan?", code: `useEffect(() => {
  ambilDataSiswa();
}, []);`, lang: "jsx", opts: ["Setiap kali komponen render", "Hanya **sekali** setelah render pertama", "Setiap detik", "Tidak pernah"], k: "ClcaS0I=",
    why: "Dependency array kosong `[]` berarti efek tidak bergantung pada nilai apa pun, jadi hanya jalan sekali setelah komponen pertama tampil. Cocok untuk fetch data awal.", refs: ["rd-useeffect", "mh-r-effect"] },
  { id: "r28", cat: "react", topic: "effect", level: "sedang", q: "Kapan efek berikut dijalankan?", code: `useEffect(() => {
  ambilCuaca(kota);
}, [kota]);`, lang: "jsx", opts: ["Hanya sekali", "Setelah render pertama **dan** setiap kali nilai `kota` berubah", "Hanya saat komponen dihapus", "Setiap kali state apa pun berubah"], k: "ClcVS0I=",
    why: "Efek dijalankan setelah render pertama, lalu diulang setiap kali nilai di dependency array (`kota`) berubah.", refs: ["rd-useeffect", "mh-r-effect"] },
  { id: "r29", cat: "react", topic: "state", level: "sedang", q: "Dua komponen bersaudara, `FormTambah` dan `DaftarTugas`, harus memakai data tugas yang sama. Di mana sebaiknya state `tugas` disimpan?", opts: ["Di `FormTambah` saja", "Di `DaftarTugas` saja", "Di komponen **parent** terdekat, lalu dikirim lewat props", "Di variabel global `window`"], k: "ClcUS0E=",
    why: "Ini disebut **lifting state up**: pindahkan state ke parent bersama, lalu kirim data dan fungsi pengubahnya ke anak-anaknya lewat props.", refs: ["rd-share", "mh-r-lift"] },
  { id: "r30", cat: "react", topic: "state", level: "sulit", q: "Manakah penggunaan hook yang **melanggar** aturan React?", opts: ["Memanggil `useState` di baris awal komponen", "Memanggil `useState` di dalam `if (isLogin) { ... }`", "Memanggil `useEffect` setelah `useState`", "Memanggil `useState` dua kali untuk dua state berbeda"], k: "ClYdS0I=",
    why: "Hook harus dipanggil di **level atas** komponen, tidak boleh di dalam `if`, loop, atau fungsi lain. React mengandalkan urutan pemanggilan hook yang selalu sama di setiap render.", refs: ["rd-usestate", "yt-react-pojok"] },
  { id: "r31", cat: "react", topic: "komponen", level: "sedang", q: "Pada project React yang dibuat dengan Vite, file mana yang biasanya **merender** komponen `App` ke halaman?", opts: ["`index.css`", "`src/main.jsx`", "`package.json`", "`vite.config.js`"], k: "ClYcS0I=",
    why: "`src/main.jsx` adalah titik awal aplikasi. Di sana `createRoot(...).render(<App />)` menempelkan komponen `App` ke elemen `#root` di `index.html`.", refs: ["mh-r-vite", "yt-react-dasar"] },
  { id: "r32", cat: "react", topic: "jsx", level: "sedang", q: "Cara menulis **komentar** di dalam JSX adalah…", opts: ["`<!-- komentar -->`", "`// komentar`", "`{/* komentar */}`", "`# komentar`"], k: "ClYfS0E=",
    why: "Di dalam JSX, komentar ditulis sebagai ekspresi JavaScript: `{/* ... */}`. Komentar HTML `<!-- -->` tidak berlaku di JSX.", refs: ["rd-jsx", "mh-r-jsx"] },
  { id: "r33", cat: "react", topic: "komponen", level: "mudah", q: "Komponen React (function component) pada dasarnya adalah…", opts: ["File CSS khusus", "Fungsi JavaScript yang mengembalikan JSX", "Tag HTML baru bawaan browser", "Objek JSON berisi data"], k: "ClYeS0I=",
    why: "Function component adalah **fungsi JavaScript biasa** yang namanya diawali huruf kapital dan mengembalikan JSX untuk ditampilkan.", refs: ["rd-comp", "mh-r-comp"] },
  { id: "r34", cat: "react", topic: "props", level: "sedang", q: "Apa yang tampil saat `<Tombol />` dipakai tanpa props?", code: `function Tombol({ label = "Kirim" }) {
  return <button>{label}</button>;
}`, lang: "jsx", opts: ["Tombol kosong", "Tombol bertuliskan `Kirim`", "Tombol bertuliskan `label`", "Error karena props wajib diisi"], k: "ClYZS0I=",
    why: "`label = \"Kirim\"` adalah **nilai default** props. Nilai ini dipakai jika parent tidak mengirim props `label`.", refs: ["rd-props", "mh-r-props"] },
  { id: "r35", cat: "react", topic: "props", level: "sedang", q: "Bagaimana cara komponen **anak** mengirim data ke komponen **parent**?", opts: ["Mengubah props secara langsung", "Memanggil fungsi yang dikirim parent lewat props, misalnya `onSimpan(data)`", "Memakai `document.querySelector` ke parent", "Tidak bisa sama sekali"], k: "ClYYS0I=",
    why: "Parent mengirim fungsi lewat props (`<Form onSimpan={simpanData} />`). Anak memanggil `onSimpan(data)`, sehingga data sampai ke parent.", refs: ["rd-share", "mh-r-lift"] },
  { id: "r36", cat: "react", topic: "list", level: "mudah", q: "Berapa elemen `<li>` yang dirender oleh kode berikut?", code: `const buah = ["Apel", "Jeruk", "Mangga"];

<ul>
  {buah.map((b) => <li key={b}>{b}</li>)}
</ul>`, lang: "jsx", opts: ["1", "2", "3", "0"], k: "ClYbS0E=",
    why: "`map()` membuat satu `<li>` untuk **setiap** elemen array. Array berisi 3 buah, jadi ada 3 `<li>`.", refs: ["rd-list", "mh-r-list"] },
  { id: "r37", cat: "react", topic: "list", level: "sedang", q: "Apa yang ditampilkan oleh kode berikut?", code: `{tugas
  .filter((t) => t.selesai)
  .map((t) => <li key={t.id}>{t.judul}</li>)}`, lang: "jsx", opts: ["Semua tugas", "Hanya tugas yang **sudah selesai**", "Hanya tugas yang belum selesai", "Tidak ada, karena `filter` dan `map` tidak boleh digabung"], k: "ClYaS0I=",
    why: "`filter()` menyaring tugas dengan `selesai` bernilai `true`, lalu `map()` mengubah hasilnya menjadi elemen `<li>`. Kedua method boleh dirangkai.", refs: ["rd-list", "mh-pg-array"] },
  { id: "r38", cat: "react", topic: "kondisi", level: "sedang", q: "Jika `user` bernilai `null`, apa yang dirender komponen berikut?", code: `function Profil({ user }) {
  if (!user) return null;
  return <h2>{user.nama}</h2>;
}`, lang: "jsx", opts: ["Error karena `null`", "Tidak menampilkan apa-apa", "Teks `null`", "`<h2>` kosong"], k: "ClYVS0I=",
    why: "Komponen yang mengembalikan `null` **tidak merender apa pun**. Ini cara aman untuk menyembunyikan komponen sekaligus mencegah error saat membaca `user.nama`.", refs: ["rd-cond", "mh-r-cond"] },
  { id: "r39", cat: "react", topic: "state", level: "sedang", q: "Nilai awal `terbuka` adalah `false`. Setelah tombol berikut diklik **dua kali**, berapa nilai `terbuka`?", code: `<button onClick={() => setTerbuka(!terbuka)}>
  Menu
</button>`, lang: "jsx", opts: ["`true`", "`false`", "`2`", "`undefined`"], k: "ClYUS0I=",
    why: "Setiap klik membalik nilai boolean: `false` → `true` → `false`. Pola *toggle* ini sering dipakai untuk membuka dan menutup menu.", refs: ["rd-state", "mh-r-state"] },
  { id: "r40", cat: "react", topic: "state", level: "mudah", q: "Angka berapa yang tampil setelah tombol diklik **dua kali**?", code: `const [angka, setAngka] = useState(5);

<button onClick={() => setAngka(angka - 1)}>Kurangi</button>
<p>{angka}</p>`, lang: "jsx", opts: ["`5`", "`4`", "`3`", "`-2`"], k: "ClEdS0E=",
    why: "Setiap klik memicu render ulang dengan nilai baru: 5 → 4 → 3. Klik kedua terjadi di render berikutnya, jadi memakai nilai yang sudah diperbarui.", refs: ["rd-state", "mh-r-state"] },
  { id: "r41", cat: "react", topic: "form", level: "sedang", q: "Untuk **checkbox** yang dikendalikan state, nilai centang dibaca dari…", code: `<input
  type="checkbox"
  checked={setuju}
  onChange={(e) => setSetuju(/* ??? */)}
/>`, lang: "jsx", opts: ["`e.target.value`", "`e.target.checked`", "`e.checked`", "`e.target.selected`"], k: "ClEcS0I=",
    why: "Checkbox memakai properti `checked` yang bernilai `true` atau `false`. `value` dipakai untuk input teks.", refs: ["rd-input", "mh-r-form"] },
  { id: "r42", cat: "react", topic: "effect", level: "sulit", q: "Kapan efek berikut dijalankan? (perhatikan: tanpa dependency array)", code: `useEffect(() => {
  document.title = "Skor: " + skor;
});`, lang: "jsx", opts: ["Hanya sekali saat pertama tampil", "Setelah **setiap** render komponen", "Hanya saat `skor` berubah", "Tidak pernah"], k: "ClEfS0I=",
    why: "Tanpa argumen kedua, `useEffect` dijalankan setelah **setiap** render. Gunakan `[]` agar hanya sekali, atau `[skor]` agar hanya saat `skor` berubah.", refs: ["rd-useeffect", "mh-r-effect"] },
];
