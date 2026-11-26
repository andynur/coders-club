/* ==========================================================
   JS-AXE — Logika ujian
   Sesi disimpan di localStorage agar tahan refresh.
   ========================================================== */
(() => {
  "use strict";

  /* ---------- Konfigurasi ---------- */
  const DURATION_MS = 45 * 60 * 1000;
  /* Komposisi 30 soal: Git 10% · JavaScript 60% · React 30%.
     JavaScript dibagi kuota per sub-topik (field `topic` di questions.js)
     supaya setiap ujian mencakup seluruh materi semester. */
  const PLAN = [
    { cat: "git", n: 3 },
    { cat: "js", topic: "dasar", n: 3 },   // variabel, tipe data, string
    { cat: "js", topic: "kondisi", n: 3 }, // operator & percabangan
    { cat: "js", topic: "loop", n: 2 },
    { cat: "js", topic: "fungsi", n: 3 },  // fungsi & scope
    { cat: "js", topic: "array", n: 3 },
    { cat: "js", topic: "objek", n: 2 },   // objek, destructuring, spread
    { cat: "js", topic: "dom", n: 1 },     // DOM & event
    { cat: "js", topic: "async", n: 1 },   // JSON, setTimeout, fetch
    { cat: "react", n: 9 },
  ];
  /* Target tingkat kesulitan (±2 soal): 40% mudah, 40% sedang, 20% sulit. */
  const LEVEL_TARGET = { mudah: 12, sedang: 12, sulit: 6 };
  const LEVEL_TOLERANCE = 2;
  const MAX_SULIT = { react: 1 }; // React hanya pengenalan: maksimal 1 soal sulit
  const LEVEL_LABEL = { mudah: "Mudah", sedang: "Sedang", sulit: "Sulit" };
  const CATS = {
    git: { label: "Git & GitHub", sprite: "git" },
    js: { label: "JavaScript Dasar", sprite: "js" },
    react: { label: "React JS Dasar", sprite: "react" },
  };
  const LS_SESSION = "jsaxe.session";
  const LS_PROFILE = "jsaxe.profile";
  const LS_HISTORY = "jsaxe.history";
  const KEY_SALT = "jsaxe-hsi-2026";
  const LETTERS = ["A", "B", "C", "D"];

  /* ---------- Util ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const icons = () => { if (window.lucide) window.lucide.createIcons(); };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const md = (s) => String(s).split(/(`[^`]+`)/g).map((part) => {
    if (/^`[^`]+`$/.test(part)) return `<code>${esc(part.slice(1, -1))}</code>`;
    return esc(part).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>");
  }).join("");
  const store = {
    get(k, d = null) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const fmtTime = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  };
  const fmtDuration = (ms) => {
    const s = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(s / 60);
    return m ? `${m} menit ${s % 60} detik` : `${s} detik`;
  };
  const QMAP = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

  /* Kunci jawaban tersamar (lihat _tools/encode-keys.mjs). */
  function answerOf(q) {
    if (typeof q.a === "number") return q.a;
    try {
      const raw = atob(q.k);
      let out = "";
      for (let i = 0; i < raw.length; i++) out += String.fromCharCode(raw.charCodeAt(i) ^ KEY_SALT.charCodeAt((i + q.id.length) % KEY_SALT.length));
      const [id, a] = out.split("#");
      return id === q.id ? Number(a) : -1;
    } catch (e) { return -1; }
  }

  /* ---------- State ---------- */
  let S = store.get(LS_SESSION);
  let tick = null;

  const save = () => store.set(LS_SESSION, S);
  const screens = { start: $("#screenStart"), exam: $("#screenExam"), result: $("#screenResult") };
  function show(name) {
    Object.entries(screens).forEach(([k, el]) => { el.hidden = k !== name; });
    const inExam = name === "exam";
    $("#timer").hidden = !inExam;
    $("#topProgress").hidden = !inExam;
    $("#topRetryBtn").hidden = name !== "result";
    document.body.classList.toggle("locked", inExam);
    window.scrollTo(0, 0);
  }

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Pixel art statis ---------- */
  function paintArt() {
    $("#brandLogo").innerHTML = pixelSVG("logo", { size: 42, title: "Logo JS-AXE" });
    $("#timerIcon").innerHTML = pixelSVG("hourglass", { size: 14 });
    $("#artMentor").innerHTML = pixelSVG("wizard", { size: 96 }) + `<i class="rpg-shadow"></i>`;
    $("#artGit").innerHTML = pixelSVG("git", { size: 60 });
    $("#artJs").innerHTML = pixelSVG("logo", { size: 72 });
    $("#artReact").innerHTML = pixelSVG("react", { size: 52 });
    $("#artMascot").innerHTML = pixelSVG("hero", { size: 96, mood: "smile" });
    $("#confirmArt").innerHTML = pixelSVG("hourglass", { size: 44 });
    $("#guardArt").innerHTML = pixelSVG("warn", { size: 56 });
    $("#fsArt").innerHTML = pixelSVG("logo", { size: 72 });
    $("#qpHeroArt").innerHTML = pixelSVG("hero", { size: 40, mood: "smile" });
    $("#qpGoal").innerHTML = pixelSVG("chest", { size: 30 });
    $("#partyAva").innerHTML = pixelSVG("hero", { size: 44, mood: "smile" });
    $("#tipAva").innerHTML = pixelSVG("wizard", { size: 48 });
    $$(".cat-ico").forEach((el) => { el.innerHTML = pixelSVG(CATS[el.dataset.cat].sprite, { size: 20 }); });
  }

  /* ---------- Layar penuh ---------- */
  const fullscreen = (() => {
    const root = document.documentElement;
    const enabled = () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
    let unavailable = !enabled(); // mis. iPhone atau iframe tanpa izin fullscreen
    const isOn = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
    /* Keyboard Lock API (Chrome/Edge): Esc tidak langsung keluar dari layar penuh
       (harus ditahan), jadi Esc aman dipakai untuk menutup modal. */
    let escLocked = false;
    const lockEsc = () => {
      const kb = navigator.keyboard;
      if (!kb || !kb.lock) return;
      kb.lock(["Escape"]).then(() => { escLocked = true; }).catch(() => {});
    };
    const unlockEsc = () => {
      escLocked = false;
      try { if (navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock(); } catch (e) {}
    };
    return {
      get usable() { return !unavailable; },
      get escLocked() { return escLocked && isOn(); },
      isOn,
      enter() {
        if (unavailable) return Promise.resolve(true);
        if (isOn()) { lockEsc(); return Promise.resolve(true); }
        const req = root.requestFullscreen || root.webkitRequestFullscreen;
        if (!req) { unavailable = true; return Promise.resolve(false); }
        try {
          const p = req.call(root, { navigationUI: "hide" });
          return Promise.resolve(p).then(() => { lockEsc(); return true; }).catch(() => { unavailable = !enabled(); return false; });
        } catch (e) { return Promise.resolve(false); }
      },
      exit() {
        unlockEsc();
        if (!isOn()) return;
        const ex = document.exitFullscreen || document.webkitExitFullscreen;
        try { const p = ex && ex.call(document); if (p && p.catch) p.catch(() => {}); } catch (e) {}
      },
    };
  })();

  /* Gerbang layar penuh: menutupi soal sampai siswa kembali ke mode layar penuh. */
  function syncFullscreenGate() {
    const need = !!S && !S.done && !S.fsSkip && !screens.exam.hidden && fullscreen.usable && !fullscreen.isOn();
    const gate = $("#fsGate");
    const wasHidden = gate.hidden;
    gate.hidden = !need;
    if (need && wasHidden) { closeSheet(false); closeConfirm(); $("#fsBtn").focus(); }
    if (!need) $("#fsSkip").hidden = true;
  }

  /* ==========================================================
     LAYAR MULAI
     ========================================================== */
  function renderStart() {
    const p = store.get(LS_PROFILE, {});
    $("#nameInput").value = p.name || "";
    $("#classInput").value = p.kelas || "";
    const hist = store.get(LS_HISTORY, []);
    $("#historyBox").hidden = !hist.length;
    $("#historyList").innerHTML = hist.slice(0, 5).map((h) => {
      const rk = verdict(h.score).rank;
      return `<li><span class="h-rank" style="--rank:var(--rank-${rk.toLowerCase()})">${rk}</span><span class="h-when">${esc(new Date(h.at).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }))} · ${h.right}/${h.total} benar</span><b>${h.score}</b></li>`;
    }).join("");
    updatePlate();
    show("start");
    const name = p.name ? p.name.split(" ")[0] : "";
    typeText($("#startText"), name
      ? `Selamat datang kembali, ${name}! 30 tantangan baru sudah diacak di 3 dunia: Git, JavaScript, dan React. Siap naik level lagi?`
      : "Selamat datang, calon Front End Developer! 30 tantangan menunggumu di 3 dunia: Git, JavaScript, dan React. Soal diacak setiap quest. Isi namamu, lalu tekan Mulai Quest.");
  }

  /* Papan nama karakter di banner mengikuti input nama. */
  function updatePlate() {
    const n = $("#nameInput").value.trim();
    $("#plateName").textContent = n ? n.split(/\s+/)[0].slice(0, 14) : "Player";
  }

  /* Ambil soal sesuai PLAN, lalu ulangi pengacakan sampai komposisi
     tingkat kesulitan mendekati LEVEL_TARGET (rejection sampling). */
  function drawOnce() {
    return PLAN.flatMap((p) => shuffle(QUESTIONS.filter((q) => q.cat === p.cat && (!p.topic || q.topic === p.topic))).slice(0, p.n));
  }
  function levelPenalty(set) {
    const count = { mudah: 0, sedang: 0, sulit: 0 };
    set.forEach((q) => { count[q.level] = (count[q.level] || 0) + 1; });
    let pen = 0;
    Object.entries(LEVEL_TARGET).forEach(([lv, t]) => { pen += Math.max(0, Math.abs(count[lv] - t) - LEVEL_TOLERANCE); });
    Object.entries(MAX_SULIT).forEach(([cat, max]) => {
      const n = set.filter((q) => q.cat === cat && q.level === "sulit").length;
      if (n > max) pen += 10 * (n - max);
    });
    return pen;
  }
  function pickQuestions() {
    let best = null;
    let bestPen = Infinity;
    for (let i = 0; i < 500 && bestPen > 0; i++) {
      const set = drawOnce();
      const pen = levelPenalty(set);
      if (pen < bestPen) { best = set; bestPen = pen; }
    }
    return best.map((q) => q.id);
  }

  function startExam() {
    const name = $("#nameInput").value.trim();
    const kelas = $("#classInput").value.trim();
    if (!name) {
      $("#nameInput").classList.add("err");
      $("#nameInput").focus();
      toast("Isi nama dulu ya sebelum mulai.");
      return;
    }
    $("#nameInput").classList.remove("err");
    fullscreen.enter(); // harus dipanggil langsung dari klik tombol
    store.set(LS_PROFILE, { name, kelas });

    const order = shuffle(pickQuestions());
    const perm = {};
    order.forEach((id) => { perm[id] = shuffle([0, 1, 2, 3]); });
    const now = Date.now();
    S = { v: 1, name, kelas, startedAt: now, endAt: now + DURATION_MS, order, perm, ans: {}, flag: {}, cur: 0, viol: 0, violLog: [], done: false };
    save();
    enterExam();
  }

  /* ==========================================================
     LAYAR UJIAN
     ========================================================== */
  function enterExam() {
    show("exam");
    renderNumGrid();
    renderQuestion();
    updateViolNote();
    startTimer();
    guard.start();
    setTimeout(syncFullscreenGate, 300); // beri waktu permintaan layar penuh dari tombol Mulai
  }

  /* Tips Mentor per dunia: strategi umum, bukan bocoran jawaban. */
  const TIPS = {
    git: [
      "Dunia Git: bayangkan urutannya. Ubah file, add, commit, baru push.",
      "Perhatikan kata kuncinya: lokal atau remote? Itu sering jadi pembeda.",
      "Ragu? Tandai dulu, lanjut, lalu kembali di akhir.",
    ],
    js: [
      "Dunia JavaScript: jalankan kodenya di kepala, baris demi baris.",
      "Cek tipe datanya. String, number, dan array punya perilaku berbeda.",
      "Hati-hati dengan == dan ===. Detail kecil sering menentukan.",
    ],
    react: [
      "Dunia React: state berubah, komponen render ulang.",
      "Perhatikan props dan state. Siapa pemilik datanya?",
      "Lihat dependency array pada useEffect: isinya menentukan kapan efek jalan.",
    ],
  };
  const LV_TITLE = ["Front End Apprentice", "Front End Apprentice", "Junior Coder", "Junior Coder", "Senior Coder", "Senior Coder", "Legendary Coder"];
  const levelOf = (answered) => 1 + Math.floor(answered / 5);

  /* Peta quest + kartu status: tampilan RPG dari progres yang sama. */
  function updateQuest() {
    const total = S.order.length;
    const answered = S.order.filter((id) => S.ans[id] !== undefined).length;
    $("#qpTiles").innerHTML = S.order.map((id, i) => {
      const cls = ["qp-tile", S.ans[id] !== undefined ? "ans" : "", S.flag[id] ? "flag" : "", i === S.cur ? "cur" : ""].join(" ");
      return `<i class="${cls}"></i>`;
    }).join("");
    $("#qpHero").style.left = `${((S.cur + 0.5) / total) * 100}%`;
    const cat = CATS[QMAP[S.order[S.cur]].cat];
    $("#qpWorld").innerHTML = `${pixelSVG(cat.sprite, { size: 14 })}<span>${cat.label}</span>`;
    const lv = levelOf(answered);
    $("#qpExp").innerHTML = `<b>Lv.${lv}</b> EXP ${answered}/${total}`;
    $("#qpGoal").classList.toggle("done", answered === total);
    $("#partyName").textContent = (S.name || "Player").split(/\s+/)[0].slice(0, 16);
    $("#partyLv").textContent = `Lv.${lv} · ${LV_TITLE[Math.min(lv, LV_TITLE.length) - 1]}`;
    $("#xpBar").style.width = `${(answered / total) * 100}%`;
    $("#xpText").textContent = `${answered}/${total}`;
  }

  let tipKey = "";
  function updateTip() {
    const q = QMAP[S.order[S.cur]];
    const list = TIPS[q.cat];
    const key = `${q.cat}:${S.cur % list.length}`;
    if (key === tipKey) return;
    tipKey = key;
    typeText($("#tipText"), list[S.cur % list.length]);
  }

  /* Efek kecil saat soal baru terjawab: pahlawan melompat + "+1 EXP". */
  function celebrate(levelUp) {
    if (reduceMotion()) return;
    const hero = $("#qpHero");
    $("#qpPop").textContent = levelUp ? "LEVEL UP!" : "+1 EXP";
    hero.classList.remove("jump");
    void hero.offsetWidth; // mulai ulang animasi
    hero.classList.add("jump");
  }

  function renderQuestion() {
    const idx = S.cur;
    const id = S.order[idx];
    const q = QMAP[id];
    const cat = CATS[q.cat];
    const perm = S.perm[id];
    const picked = S.ans[id];
    const total = S.order.length;
    const code = q.code ? `<pre><code class="language-javascript">${esc(q.code)}</code></pre>` : "";
    const opts = perm.map((orig, di) => `
      <button class="opt ${picked === di ? "sel" : ""}" data-i="${di}" aria-pressed="${picked === di}">
        <span class="key">${LETTERS[di]}</span><span>${md(q.opts[orig])}</span>
      </button>`).join("");
    $("#qCard").innerHTML = `
      <div class="q-meta">
        <span class="q-no">SOAL ${idx + 1}<span>/${total}</span></span>
        <span class="badge">${pixelSVG(cat.sprite, { size: 14 })}${cat.label}</span>
      </div>
      <div class="q-text" tabindex="-1">${md(q.q)}</div>
      ${code}
      <div class="opts" role="group" aria-label="Pilihan jawaban">${opts}</div>
      <p class="kbd-hint small muted"><kbd>1</kbd>–<kbd>4</kbd> pilih jawaban · <kbd>←</kbd><kbd>→</kbd> pindah soal</p>
      <div class="q-foot">
        <button class="btn" id="prevBtn" ${idx === 0 ? "disabled" : ""}><i data-lucide="chevron-left"></i> Sebelumnya</button>
        <button class="btn ${S.flag[id] ? "is-on" : ""}" id="flagBtn" aria-pressed="${!!S.flag[id]}"><i data-lucide="flag"></i> ${S.flag[id] ? "Batal ragu" : "Ragu-ragu"}</button>
        <span class="grow"></span>
        ${idx === total - 1
          ? `<button class="btn btn-primary" id="finishBtn"><i data-lucide="send"></i> Selesai</button>`
          : `<button class="btn btn-primary" id="nextBtn">Berikutnya <i data-lucide="chevron-right"></i></button>`}
      </div>`;
    if (window.hljs) $$("pre code", $("#qCard")).forEach((el) => window.hljs.highlightElement(el));
    updateBar();
    icons();
    updateProgress();
    updateTip();
  }

  /* Bar navigasi bawah (HP/tablet). */
  function updateBar() {
    const id = S.order[S.cur];
    const last = S.cur === S.order.length - 1;
    $("#barPrev").disabled = S.cur === 0;
    const flag = $("#barFlag");
    flag.classList.toggle("is-on", !!S.flag[id]);
    flag.setAttribute("aria-pressed", !!S.flag[id]);
    flag.setAttribute("aria-label", S.flag[id] ? "Batal tandai ragu-ragu" : "Tandai ragu-ragu");
    const next = $("#barNext");
    if (next.dataset.mode !== (last ? "finish" : "next")) {
      next.dataset.mode = last ? "finish" : "next";
      next.innerHTML = last
        ? `<i data-lucide="send"></i> Selesai`
        : `Berikutnya <i data-lucide="chevron-right"></i>`;
    }
  }

  function renderNumGrid() {
    $("#numGrid").innerHTML = S.order.map((id, i) => {
      const ans = S.ans[id] !== undefined;
      const cls = ["num", ans ? "ans" : "", S.flag[id] ? "flag" : "", i === S.cur ? "cur" : ""].join(" ");
      const label = `Soal ${i + 1}, ${ans ? "terjawab" : "belum dijawab"}${S.flag[id] ? ", ragu-ragu" : ""}`;
      return `<button class="${cls}" data-go="${i}" aria-label="${label}"${i === S.cur ? ' aria-current="step"' : ""}>${i + 1}</button>`;
    }).join("");
    const answered = S.order.filter((id) => S.ans[id] !== undefined).length;
    $("#answeredCount").textContent = `${answered}/${S.order.length} terjawab`;
    $("#barCount").textContent = `${answered}/${S.order.length}`;
    $("#barGrid").setAttribute("aria-label", `Navigasi soal, ${answered} dari ${S.order.length} terjawab`);
    updateQuest();
  }

  function updateProgress() {
    const answered = S.order.filter((id) => S.ans[id] !== undefined).length;
    $("#topProgressBar").style.width = `${(answered / S.order.length) * 100}%`;
    const bar = $("#topProgress");
    bar.setAttribute("aria-valuemax", S.order.length);
    bar.setAttribute("aria-valuenow", answered);
    bar.title = `${answered} dari ${S.order.length} soal terjawab`;
  }

  function go(i) {
    if (i < 0 || i >= S.order.length) return;
    S.cur = i;
    save();
    closeSheet(false);
    renderQuestion();
    renderNumGrid();
    const card = $("#qCard");
    if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start" });
    else card.scrollIntoView({ block: "nearest" });
    // pindahkan fokus ke teks soal agar pembaca layar membacakan soal baru
    $(".q-text", card).focus({ preventScroll: true });
  }

  /* ---------- Bottom sheet navigasi (HP/tablet) ---------- */
  function openSheet() {
    $("#navCard").classList.add("open");
    $("#sheetBackdrop").hidden = false;
    $("#barGrid").setAttribute("aria-expanded", "true");
    $("#sheetClose").focus();
  }
  function closeSheet(restoreFocus = true) {
    const card = $("#navCard");
    if (!card.classList.contains("open")) return;
    card.classList.remove("open");
    $("#sheetBackdrop").hidden = true;
    $("#barGrid").setAttribute("aria-expanded", "false");
    if (restoreFocus) $("#barGrid").focus();
  }

  function pick(di) {
    const id = S.order[S.cur];
    const before = S.order.filter((x) => S.ans[x] !== undefined).length;
    const fresh = S.ans[id] === undefined;
    if (S.ans[id] === di) delete S.ans[id]; // klik ulang = batal pilih
    else S.ans[id] = di;
    if (fresh) celebrate(levelOf(before + 1) > levelOf(before));
    save();
    $$(".opt", $("#qCard")).forEach((b) => {
      const on = Number(b.dataset.i) === S.ans[id];
      b.classList.toggle("sel", on);
      b.setAttribute("aria-pressed", on);
    });
    renderNumGrid();
    updateProgress();
  }

  function toggleFlag() {
    const id = S.order[S.cur];
    if (S.flag[id]) delete S.flag[id]; else S.flag[id] = true;
    save();
    const refocus = document.activeElement && document.activeElement.id === "flagBtn";
    renderQuestion();
    renderNumGrid();
    if (refocus) $("#flagBtn").focus(); // tombol dirender ulang: jangan hilangkan fokus
  }

  /* ---------- Timer ---------- */
  function startTimer() {
    clearInterval(tick);
    const el = $("#timer");
    const txt = $("#timerText");
    const step = () => {
      const left = S.endAt - Date.now();
      txt.textContent = fmtTime(left);
      const hp = Math.max(0, left) / (S.endAt - S.startedAt);
      $("#hpBar").style.width = `${hp * 100}%`;
      $("#hpText").textContent = fmtTime(left);
      $(".meter-bar.hp").classList.toggle("low", hp <= 0.22);
      el.classList.toggle("warn", left <= 10 * 60 * 1000 && left > 5 * 60 * 1000);
      el.classList.toggle("danger", left <= 5 * 60 * 1000);
      if (left <= 0) { clearInterval(tick); submit(true); }
    };
    step();
    tick = setInterval(step, 250);
  }

  /* ---------- Kumpulkan ---------- */
  function openConfirm() {
    const empty = S.order.filter((id) => S.ans[id] === undefined).length;
    const flagged = S.order.filter((id) => S.flag[id]).length;
    const parts = [];
    if (empty) parts.push(`<b>${empty} soal</b> masih kosong`);
    if (flagged) parts.push(`<b>${flagged} soal</b> ditandai ragu-ragu`);
    $("#confirmText").innerHTML = parts.length
      ? `Masih ada ${parts.join(" dan ")}. Setelah dikumpulkan, jawaban tidak bisa diubah.`
      : "Semua soal sudah terjawab. Setelah dikumpulkan, jawaban tidak bisa diubah.";
    // Tanpa Keyboard Lock, Esc keluar dari layar penuh (= pelanggaran): ingatkan siswa.
    $("#confirmHint").hidden = !(fullscreen.isOn() && !fullscreen.escLocked);
    const fromSheet = $("#navCard").classList.contains("open");
    confirmReturn = fromSheet ? $("#barGrid") : document.activeElement; // sheet ditutup: kembali ke tombol pembukanya
    closeSheet(false);
    $("#confirmModal").hidden = false;
    $("#confirmNo").focus();
  }
  let confirmReturn = null;
  function closeConfirm() {
    const m = $("#confirmModal");
    if (m.hidden) return;
    m.hidden = true;
    if (confirmReturn && document.contains(confirmReturn)) confirmReturn.focus();
    confirmReturn = null;
  }

  function submit(auto = false) {
    if (!S || S.done) return;
    clearInterval(tick);
    guard.stop();
    closeConfirm();
    fullscreen.exit();
    $("#fsGate").hidden = true;
    S.done = true;
    S.auto = auto;
    S.finishedAt = Math.min(Date.now(), S.endAt);
    const res = grade();
    S.result = { score: res.score, right: res.right };
    save();
    const hist = store.get(LS_HISTORY, []);
    hist.unshift({ at: S.finishedAt, score: res.score, right: res.right, total: S.order.length, viol: S.viol });
    store.set(LS_HISTORY, hist.slice(0, 10));
    renderResult();
    if (auto) toast("Waktu habis! Jawaban otomatis dikumpulkan.");
  }

  /* ==========================================================
     LAYAR HASIL
     ========================================================== */
  function grade() {
    const rows = S.order.map((id) => {
      const q = QMAP[id];
      const key = answerOf(q);
      const perm = S.perm[id];
      const di = S.ans[id];
      const chosen = di === undefined ? null : perm[di];
      const status = chosen === null ? "empty" : chosen === key ? "right" : "wrong";
      return { id, q, key, chosen, perm, status };
    });
    const right = rows.filter((r) => r.status === "right").length;
    const wrong = rows.filter((r) => r.status === "wrong").length;
    const empty = rows.length - right - wrong;
    const byCat = {};
    Object.keys(CATS).forEach((c) => {
      const rs = rows.filter((r) => r.q.cat === c);
      byCat[c] = { total: rs.length, right: rs.filter((r) => r.status === "right").length };
    });
    return { rows, right, wrong, empty, byCat, score: Math.round((right / rows.length) * 100) };
  }

  /* Rank ala game RPG berdasarkan nilai. */
  const RANKS = [
    { min: 90, rank: "S", gelar: "Legendary Coder", title: "Legendaris! Kamu siap ujian", mood: "happy" },
    { min: 75, rank: "A", gelar: "Senior Coder", title: "Mantap, hampir sempurna!", mood: "happy" },
    { min: 60, rank: "B", gelar: "Junior Coder", title: "Lumayan, terus naik level!", mood: "smile" },
    { min: 40, rank: "C", gelar: "Apprentice", title: "Hampir sampai, jangan berhenti!", mood: "smile" },
    { min: 0, rank: "D", gelar: "Novice", title: "Jangan menyerah, ayo latihan lagi!", mood: "sad" },
  ];
  const verdict = (score) => RANKS.find((x) => score >= x.min);

  /* Pesan mentor: arahkan ke kategori terlemah + pengingat soal kosong/pelanggaran. */
  function advice(r, v) {
    if (r.score === 100) return "Sempurna! Semua soal benar. Kamu benar-benar siap menghadapi ujian akhir.";
    const weak = Object.entries(r.byCat)
      .filter(([, b]) => b.total)
      .map(([c, b]) => ({ c, ...b, pct: b.right / b.total }))
      .sort((a, b) => a.pct - b.pct)[0];
    const focus = weak ? `${CATS[weak.c].label} (${weak.right}/${weak.total} benar)` : "soal yang salah";
    const parts = [];
    if (v.rank === "S") parts.push(`Hebat, kamu siap ujian! Cek lagi ${focus} supaya makin mantap.`);
    else if (v.rank === "A") parts.push(`Sedikit lagi menuju rank S. Perkuat dulu ${focus}.`);
    else parts.push(`Mulai dari ${focus} dulu. Baca pembahasan di bawah, lalu tekan Latihan Lagi.`);
    if (r.empty) parts.push(`Ada ${r.empty} soal kosong. Lain kali isi semua, karena tebakan masih punya peluang benar.`);
    if (S.viol) parts.push(`Tercatat ${S.viol} pelanggaran. Tetap fokus di halaman ujian, ya.`);
    return parts.join(" ");
  }

  const reduceMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Efek teks ketik ala kotak dialog RPG. Klik kotak = tampilkan semua. */
  let typeT;
  function typeText(el, text) {
    clearInterval(typeT);
    if (reduceMotion()) { el.textContent = text; return; }
    let i = 0;
    el.textContent = "";
    el.closest(".rpg-dialog").classList.add("typing");
    const done = () => { clearInterval(typeT); el.textContent = text; el.closest(".rpg-dialog").classList.remove("typing"); };
    el.closest(".rpg-dialog").onclick = done;
    typeT = setInterval(() => { i += 2; el.textContent = text.slice(0, i); if (i >= text.length) done(); }, 22);
  }

  function countUp(el, to) {
    if (reduceMotion() || !to) { el.textContent = to; return; }
    const t0 = performance.now();
    const dur = 700;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  let reviewFilter = "all";
  function renderResult() {
    show("result");
    const r = grade();
    const v = verdict(r.score);
    const used = (S.finishedAt || Date.now()) - S.startedAt;
    const total = r.rows.length;
    const statusLabel = { right: "Benar", wrong: "Salah", empty: "Kosong" };
    const cells = r.rows.map((row, i) =>
      `<button class="exp-cell ${row.status}" data-jump="${i + 1}" style="--i:${i}" aria-label="Soal ${i + 1}: ${statusLabel[row.status]}" title="Soal ${i + 1}: ${statusLabel[row.status]}"></button>`).join("");
    $("#resultHero").innerHTML = `
      <div class="rank-panel" style="--rank:var(--rank-${v.rank.toLowerCase()})">
        <div class="rank-top"><span>RANK</span><b class="rank-letter">${v.rank}</b></div>
        <div class="rank-score"><b id="scoreNum">${r.score}</b><span>/100</span></div>
        <small class="rank-caption">Skor akhir</small>
        <div class="rank-gelar"><i data-lucide="crown"></i>${v.gelar}</div>
      </div>
      <div class="result-info">
        <span class="quest-tag ${S.auto ? "late" : ""}"><i data-lucide="${S.auto ? "timer-off" : "swords"}"></i>${S.auto ? "Waktu habis" : "Quest selesai"}</span>
        <h1>${v.title}</h1>
        <p class="who">${esc(S.name)}${S.kelas ? ` · ${esc(S.kelas)}` : ""} · ${new Date(S.finishedAt).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}</p>
        <div class="exp">
          <div class="exp-head"><span>EXP</span><span>${r.right}/${total} benar · klik kotak untuk lihat soalnya</span></div>
          <div class="exp-bar">${cells}</div>
        </div>
        <div class="stats">
          <div class="stat-tile ok"><span><i data-lucide="circle-check"></i>Benar</span><b>${r.right}</b></div>
          <div class="stat-tile no"><span><i data-lucide="circle-x"></i>Salah</span><b>${r.wrong}</b></div>
          <div class="stat-tile"><span><i data-lucide="circle-dashed"></i>Kosong</span><b>${r.empty}</b></div>
          <div class="stat-tile"><span><i data-lucide="hourglass"></i>Waktu</span><b title="${fmtDuration(used)}">${fmtTime(used)}</b></div>
          <div class="stat-tile ${S.viol ? "warn" : ""}"><span><i data-lucide="shield-alert"></i>Pelanggaran</span><b>${S.viol}</b></div>
        </div>
      </div>
      <div class="rpg-dialog">
        <span class="rpg-name">Mentor</span>
        <p id="rpgText" aria-live="polite"></p>
        <span class="rpg-caret" aria-hidden="true">▼</span>
        <span class="rpg-hero" aria-hidden="true">${pixelSVG("hero", { size: 96, mood: v.mood })}<i class="rpg-shadow"></i></span>
      </div>`;
    countUp($("#scoreNum"), r.score);
    typeText($("#rpgText"), advice(r, v));
    $("#resultCats").innerHTML = Object.entries(CATS).map(([c, meta]) => {
      const b = r.byCat[c];
      const pct = b.total ? Math.round((b.right / b.total) * 100) : 0;
      return `<div class="card cat-card">
        <div class="top"><span class="cat-ico">${pixelSVG(meta.sprite, { size: 20 })}</span><b>${meta.label}</b><span>${b.right}/${b.total}</span></div>
        <i class="bar"><i style="width:${pct}%"></i></i>
      </div>`;
    }).join("");
    renderReview(r.rows);
    icons();
  }

  function renderReview(rows) {
    const list = rows.map((row, i) => ({ row, no: i + 1 })).filter(({ row }) =>
      reviewFilter === "all" || (reviewFilter === "right" ? row.status === "right" : row.status !== "right"));
    if (!list.length) {
      $("#reviewList").innerHTML = `<p class="muted center">Tidak ada soal di filter ini.</p>`;
      return;
    }
    $("#reviewList").innerHTML = list.map(({ row, no }) => {
      const { q, key, chosen, perm, status } = row;
      const statusTxt = { right: ["circle-check", "Benar"], wrong: ["circle-x", "Salah"], empty: ["circle-dashed", "Tidak dijawab"] }[status];
      const opts = perm.map((orig, di) => {
        const isKey = orig === key;
        const isPick = orig === chosen && !isKey;
        const tag = isKey ? (orig === chosen ? "Jawabanmu ✓" : "Kunci") : isPick ? "Jawabanmu" : "";
        return `<li class="${isKey ? "is-key" : ""} ${isPick ? "is-pick" : ""}"><span class="k">${LETTERS[di]}</span><span>${md(q.opts[orig])}</span><span class="tag">${tag}</span></li>`;
      }).join("");
      const refs = (q.refs || []).map((k) => REFS[k]).filter(Boolean).map((ref) => {
        const yt = /youtube\.com/.test(ref.u);
        return `<a href="${esc(ref.u)}" target="_blank" rel="noopener" class="${yt ? "yt" : ""}"><i data-lucide="${yt ? "circle-play" : "book-open"}"></i>${esc(ref.t)}</a>`;
      }).join("");
      return `<article class="rv ${status}" id="rv-${no}">
        <div class="rv-head">
          <span class="q-no">SOAL ${no}</span>
          <span class="rv-tags">
            <span class="badge">${pixelSVG(CATS[q.cat].sprite, { size: 14 })}${CATS[q.cat].label}</span>
            ${q.level ? `<span class="lvl lvl-${q.level}">${LEVEL_LABEL[q.level]}</span>` : ""}
          </span>
          <span class="rv-status"><i data-lucide="${statusTxt[0]}"></i>${statusTxt[1]}</span>
        </div>
        <div class="q-text">${md(q.q)}</div>
        ${q.code ? `<pre><code class="language-javascript">${esc(q.code)}</code></pre>` : ""}
        <ul class="rv-opts">${opts}</ul>
        <div class="why"><b>Pembahasan</b><p>${md(q.why)}</p></div>
        ${refs ? `<div class="refs">${refs}</div>` : ""}
      </article>`;
    }).join("");
    if (window.hljs) $$("pre code", $("#reviewList")).forEach((el) => window.hljs.highlightElement(el));
    icons();
  }

  function retry() {
    store.del(LS_SESSION);
    S = null;
    reviewFilter = "all";
    $$("#reviewFilter button").forEach((b) => b.classList.toggle("on", b.dataset.f === "all"));
    renderStart();
  }

  /* ==========================================================
     ANTI-CURANG (penghalang, bukan keamanan mutlak)
     ========================================================== */
  function updateViolNote() {
    const n = $("#violNote");
    n.classList.toggle("has", S.viol > 0);
    n.textContent = S.viol ? `Pelanggaran tercatat: ${S.viol}` : "Fokus ya! Pindah tab akan dicatat.";
  }

  function violation(type, msg) {
    if (!S || S.done) return;
    S.viol += 1;
    S.violLog.push({ t: Date.now(), type });
    save();
    updateViolNote();
    toast(msg);
  }

  const guard = (() => {
    let active = false;
    let devOpen = false;
    let lastLeave = 0;
    let poll = null;

    const blocked = (e) => { if (!active) return; e.preventDefault(); toast("Aksi ini dinonaktifkan selama ujian."); };

    function onKey(e) {
      if (!active) return;
      const k = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      const bad =
        e.key === "F12" ||
        (mod && e.shiftKey && ["i", "j", "c", "k"].includes(k)) ||
        (e.metaKey && e.altKey && ["i", "j", "c", "u"].includes(k)) ||
        (mod && ["u", "s", "p", "c", "x", "a"].includes(k) && !e.target.matches("input, textarea"));
      if (bad) { e.preventDefault(); e.stopPropagation(); toast("Shortcut ini dinonaktifkan selama ujian."); return; }
      // navigasi keyboard: angka 1-4 / A-D untuk memilih, panah untuk pindah soal
      if (e.target.matches("input, textarea") || mod || e.altKey) return;
      if (!$("#confirmModal").hidden || !$("#fsGate").hidden || !$("#guard").hidden) return;
      const n = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[k];
      if (n !== undefined) { pick(n); return; }
      if (e.key === "ArrowRight") go(S.cur + 1);
      if (e.key === "ArrowLeft") go(S.cur - 1);
    }

    // refresh/tutup halaman juga memicu visibilitychange: jangan dihitung pelanggaran
    let unloading = false;
    window.addEventListener("beforeunload", () => { unloading = true; });
    window.addEventListener("pageshow", () => { unloading = false; });
    function leave(type) {
      if (!active || unloading) return;
      const now = Date.now();
      if (now - lastLeave < 1500) return; // blur + visibilitychange datang bersamaan
      lastLeave = now;
      violation(type, "Terdeteksi keluar dari halaman ujian. Pelanggaran dicatat!");
    }
    const onVis = () => { if (document.hidden) leave("tab"); };
    const onBlur = () => leave("blur");

    // HP/tablet: selisih ukuran jendela tidak bisa dipercaya (pinch zoom, address bar).
    // Di dalam iframe (mis. di-embed LMS), outerWidth milik jendela induk: deteksi dimatikan.
    const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
    const touchOnly = inFrame || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    function checkDevtools() {
      if (!active || touchOnly) return;
      const gapW = window.outerWidth - window.innerWidth;
      const gapH = window.outerHeight - window.innerHeight;
      const open = window.outerWidth > 0 && (gapW > 160 || gapH > 200);
      if (open && !devOpen) violation("devtools", "DevTools terdeteksi! Pelanggaran dicatat.");
      devOpen = open;
      $("#guard").hidden = !open;
    }

    document.addEventListener("contextmenu", blocked);
    ["copy", "cut", "paste", "dragstart", "selectstart"].forEach((ev) =>
      document.addEventListener(ev, (e) => { if (active && !(e.target.matches && e.target.matches("input, textarea"))) blocked(e); }));
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("blur", onBlur);
    window.addEventListener("beforeprint", () => { if (active) toast("Mencetak dinonaktifkan selama ujian."); });

    return {
      start() { active = true; devOpen = false; clearInterval(poll); poll = setInterval(checkDevtools, 800); checkDevtools(); },
      stop() { active = false; clearInterval(poll); $("#guard").hidden = true; },
    };
  })();

  /* ==========================================================
     EVENT
     ========================================================== */
  $("#startBtn").addEventListener("click", startExam);
  const onFullscreenChange = () => {
    if (S && !S.done && !S.fsSkip && !screens.exam.hidden && fullscreen.usable && !fullscreen.isOn()) {
      violation("fullscreen", "Keluar dari layar penuh. Pelanggaran dicatat!");
    }
    syncFullscreenGate();
  };
  document.addEventListener("fullscreenchange", onFullscreenChange);
  document.addEventListener("webkitfullscreenchange", onFullscreenChange);
  $("#fsBtn").addEventListener("click", () => {
    fullscreen.enter().then((ok) => {
      if (!ok && !fullscreen.usable) toast("Browser ini tidak mendukung layar penuh. Ujian dilanjutkan seperti biasa.");
      else if (!ok) { $("#fsSkip").hidden = false; toast("Browser menolak layar penuh. Coba lagi, atau lanjut tanpa layar penuh."); }
      syncFullscreenGate();
    });
  });
  /* Jalan keluar jika browser terus menolak layar penuh: dicatat sebagai pelanggaran. */
  $("#fsSkip").addEventListener("click", () => {
    if (!S || S.done) return;
    S.fsSkip = true;
    save();
    violation("fullscreen-skip", "Lanjut tanpa layar penuh. Dicatat sebagai pelanggaran.");
    syncFullscreenGate();
  });
  $("#nameInput").addEventListener("keydown", (e) => { if (e.key === "Enter") startExam(); });
  $("#nameInput").addEventListener("input", updatePlate);
  $("#qCard").addEventListener("click", (e) => {
    const opt = e.target.closest(".opt");
    if (opt) return pick(Number(opt.dataset.i));
    if (e.target.closest("#prevBtn")) return go(S.cur - 1);
    if (e.target.closest("#nextBtn")) return go(S.cur + 1);
    if (e.target.closest("#flagBtn")) return toggleFlag();
    if (e.target.closest("#finishBtn")) return openConfirm();
  });
  $("#numGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) go(Number(b.dataset.go));
  });
  $("#submitOpen").addEventListener("click", openConfirm);
  $("#confirmNo").addEventListener("click", closeConfirm);
  $("#confirmYes").addEventListener("click", () => submit(false));
  $("#confirmModal").addEventListener("click", (e) => { if (e.target.id === "confirmModal") closeConfirm(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeConfirm(); closeSheet(); }
  });

  /* Bar bawah & bottom sheet */
  $("#barPrev").addEventListener("click", () => go(S.cur - 1));
  $("#barFlag").addEventListener("click", toggleFlag);
  $("#barNext").addEventListener("click", () => {
    if (S.cur === S.order.length - 1) openConfirm(); else go(S.cur + 1);
  });
  $("#barGrid").addEventListener("click", openSheet);
  $("#sheetClose").addEventListener("click", () => closeSheet());
  $("#sheetBackdrop").addEventListener("click", () => closeSheet());

  /* Focus trap: Tab berputar di dalam modal / sheet yang sedang terbuka. */
  function activeTrap() {
    if (!$("#confirmModal").hidden) return $("#confirmModal");
    if (!$("#fsGate").hidden) return $("#fsGate");
    if ($("#navCard").classList.contains("open")) return $("#navCard");
    return null;
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const box = activeTrap();
    if (!box) return;
    const items = $$("button:not([disabled]), [href], input, [tabindex]:not([tabindex='-1'])", box)
      .filter((el) => !el.hidden && el.getClientRects().length);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  $("#retryBtn").addEventListener("click", retry);
  $("#topRetryBtn").addEventListener("click", retry);
  /* Kotak EXP: lompat ke pembahasan soal tsb (reset filter jika soalnya tersembunyi). */
  $("#resultHero").addEventListener("click", (e) => {
    const cell = e.target.closest("[data-jump]");
    if (!cell) return;
    let target = $(`#rv-${cell.dataset.jump}`);
    if (!target) {
      reviewFilter = "all";
      $$("#reviewFilter button").forEach((b) => b.classList.toggle("on", b.dataset.f === "all"));
      renderReview(grade().rows);
      target = $(`#rv-${cell.dataset.jump}`);
    }
    target.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
    target.classList.remove("flash");
    void target.offsetWidth;
    target.classList.add("flash");
  });
  $("#reviewFilter").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    reviewFilter = b.dataset.f;
    $$("#reviewFilter button").forEach((x) => x.classList.toggle("on", x === b));
    renderReview(grade().rows);
  });

  /* Tema */
  (() => {
    const btn = $("#themeToggle");
    const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
    const paint = () => { btn.innerHTML = `<i data-lucide="${isDark() ? "sun" : "moon"}"></i>`; icons(); };
    btn.addEventListener("click", () => {
      const t = isDark() ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", t);
      try { localStorage.setItem("jsaxe-theme", t); } catch (e) {}
      paint();
    });
    paint();
  })();

  /* ---------- Boot ---------- */
  paintArt();
  const valid = S && S.v === 1 && Array.isArray(S.order) && S.order.every((id) => QMAP[id]);
  if (!valid) { store.del(LS_SESSION); S = null; renderStart(); }
  else if (S.done) renderResult();
  else if (Date.now() >= S.endAt) submit(true);
  else enterExam();
  icons();
})();
