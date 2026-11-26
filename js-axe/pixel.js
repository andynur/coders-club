/* ==========================================================
   JS-AXE — Pixel art sederhana (inline SVG dari grid teks)
   Setiap karakter = 1 piksel. "." = transparan.
   ========================================================== */
const PIXEL_COLORS = {
  K: "var(--px-ink)", Y: "#F7DF1E", y: "#d9bf0c", S: "#f1c19c", s: "#dea47b",
  H: "#2d2b33", W: "#ffffff", B: "#38bdf8", O: "#f05033", G: "#2d8a4e",
  R: "#e0453a", g: "#a9adb3", d: "#5b5b5b",
  b: "#9a5b2a", n: "#6b3d1a", L: "#e6e9ec",
  P: "#7c3aed", p: "#4c1d95",
  U: "#3b82f6", u: "#1d4ed8", N: "#1e2a4a", e: "#5a3518", c: "#dc2626",
};

const SPRITES = {
  mascot: [
    "................",
    ".....HHHHHH.....",
    "....HHHHHHHH....",
    "...HHHHHHHHHH...",
    "...HHSSSSSSHH...",
    "...HSSSSSSSSH...",
    "...SSKSSSSKSS...",
    "...SSKSSSSKSS...",
    "...SSSSSSSSSS...",
    "....SSSKKSSS....",
    ".....SSSSSS.....",
    "...YYYYYYYYYY...",
    "..YYYYYYYYYYYY..",
    "..YYddddddddYY..",
    "..SSdddYYdddSS..",
    "....gggggggg....",
  ],
  /* Maskot versi RPG (badan penuh, tunik biru + syal merah) untuk layar hasil.
     Baris 8-10 sama dengan `mascot` supaya ekspresi (mood) tetap berlaku. */
  hero: [
    "................",
    ".....HHHHHH.....",
    "....HHHHHHHH....",
    "...HHHHHHHHHH...",
    "...HHSSSSSSHH...",
    "...HSSSSSSSSH...",
    "...SSKSSSSKSS...",
    "...SSKSSSSKSS...",
    "...SSSSSSSSSS...",
    "....SSSKKSSS....",
    ".....SSSSSS.....",
    "...cccccccccc...",
    "..UUUUccUUUUUU..",
    "..UUuUUccUUuUU..",
    "..SSuUUUUUUuSS..",
    "....ueeeeeeu....",
    "....NNNNNNNN....",
    "....NNN..NNN....",
    "....NNN..NNN....",
    "...eeee..eeee...",
  ],
  /* Mentor: penyihir berjubah ungu dengan tongkat orb. */
  wizard: [
    ".......PP.......",
    "......PPPp....B.",
    ".....PPYPPp..BBB",
    "....PPPPPPPp..B.",
    "...PPPPPPPPPp.b.",
    ".pppppppppppppb.",
    "....SSSSSSSS..b.",
    "....SKSSSSKS..b.",
    "....SSSSSSSS..b.",
    "....WSSSSSSW..b.",
    "....WWWWWWWW..b.",
    "....WWWWWWWW.Sb.",
    "...PPWWWWWWPPSb.",
    "..PPPPWWWWPPPPb.",
    "..PPPPPWWPPPPPb.",
    "..PPPPPPPPPPPPb.",
    "..ppPPPPPPPPppb.",
    "...pPPPPPPPPp.b.",
    "...pppppppppp.b.",
    "...ee......ee.b.",
  ],
  /* Logo utama: kotak JS yang tertancap kapak. */
  logo: [
    "....................................",
    "....................................",
    "....................................",
    "....................................",
    "....................................",
    "....................................",
    ".........................KKK........",
    "........................KgddK.......",
    ".......................KgggddK......",
    ".................KKKKKKgggggdK......",
    "................KWLgggggggggbK......",
    "................KWLgggggggdnbnK.....",
    "................KWLggggggdKKnbbK....",
    "................KWLgggggddK.KnbbK...",
    "YYYYYYYYYYYYYYYYYKKKKKKddK...KnbnK..",
    "YYYYYYYYYYYYYYYYYYKyKKKddK....KnbbK.",
    "YYYYYYYYYYYYKKyYKKyyyKKddK.....KnbbK",
    "YYYYYYYYYYYKyyKKyyYKyyKLLK......KnK.",
    "YYYYYYKKyYKyYYyyYYKyYYKWWK.......K..",
    "YYYYKKyyKKyYYYYYYYKyYKyKY...........",
    "YYYKyyYYyyYYYYYYYKyYYKy.............",
    "YYYyYYYYYYYYYYYYYyKyYKy...y.........",
    "YYYYYYYYYYYYYYYYYYKyYyK.............",
    "YYYYYYYYYYYYYYYYYYyYYYKY............",
    "YYYYYYYYYYYKKYYKKKYYYYK.............",
    "YYYYYYYYYYYKKYKKYKKYYKy..y..........",
    "YYYYYYYYYYYKKYKKYYYYYKy.............",
    "YYYYYYYYYYYKKYKKKYYYYKy.............",
    "YYYYYYYYYYYKKYYKKKYYYyK.............",
    "YYYYYYYYYYYKKYYYKKKYYYK.............",
    "YYYYYYYYKKYKKYYYYKKYYYy.............",
    "YYYYYYYYKKKKKYKKYKKYYYY.............",
    "YYYYYYYYYKKKYYYKKKYYYYY.............",
    "YYYYYYYYYYYYYYYYYYYYYYY.............",
    "YYYYYYYYYYYYYYYYYYYYYYY.............",
    "yyyyyyyyyyyyyyyyyyyyyyy.............",
  ],
  js: [
    "YYYYYYYYYYYY",
    "YYYYYYYYYYYY",
    "YYYYYYYYYYYY",
    "YYYYYYYYYYYY",
    "YYYYYYYYYYYY",
    "YYYKKKYYKKYY",
    "YYYYYKYKYYYY",
    "YYYYYKYYKYYY",
    "YYYKYKYYYKYY",
    "YYYYKYYKKYYY",
    "YYYYYYYYYYYY",
    "YYYYYYYYYYYY",
  ],
  git: [
    "...OO.......",
    "...OO.......",
    "....O.......",
    "....O...OO..",
    "....O...OO..",
    "....O...O...",
    "....O..O....",
    "....O.O.....",
    "....OO......",
    "...OO.......",
    "...OO.......",
    "............",
  ],
  react: [
    "......B......",
    ".....B.B.....",
    "....B...B....",
    ".BBBBBBBBBBB.",
    "B..B.....B..B",
    "B.B..BBB..B.B",
    "BB...BBB...BB",
    "B.B..BBB..B.B",
    "B..B.....B..B",
    ".BBBBBBBBBBB.",
    "....B...B....",
    ".....B.B.....",
    "......B......",
  ],
  hourglass: [
    "KKKKKKKKKK",
    ".KYYYYYYK.",
    ".KYYYYYYK.",
    "..KYYYYK..",
    "...KYYK...",
    "....KK....",
    "....KK....",
    "...K..K...",
    "..K.YY.K..",
    ".K.YYYY.K.",
    ".KYYYYYYK.",
    "KKKKKKKKKK",
  ],
  trophy: [
    "..YYYYYYYYYY..",
    "YYYYYYYYYYYYYY",
    "Y.YYYYYYYYYY.Y",
    "Y.YYYYYYYYYY.Y",
    ".YYYYYYYYYYYY.",
    "..yYYYYYYYYy..",
    "...yYYYYYYy...",
    ".....yYYy.....",
    "......YY......",
    "......YY......",
    "....yYYYYy....",
    "...KKKKKKKK...",
    "...KKKKKKKK...",
  ],
  warn: [
    ".....K.....",
    "....KYK....",
    "....KYK....",
    "...KYKYK...",
    "...KYKYK...",
    "..KYYKYYK..",
    "..KYYYYYK..",
    ".KYYYKYYYK.",
    "KYYYYYYYYYK",
    "KKKKKKKKKKK",
  ],
  /* Peti harta di ujung peta quest. */
  chest: [
    "..KKKKKKKK..",
    ".KbbbbbbbbK.",
    "KbbbbbbbbbbK",
    "KnnnnnnnnnnK",
    "KYYYYKKYYYYK",
    "KbbbbYYbbbbK",
    "KbbbbKKbbbbK",
    "KbbbbbbbbbbK",
    "KnnnnnnnnnnK",
    "KKKKKKKKKKKK",
  ],
  spark: ["..Y..", "..Y..", "YYYYY", "..Y..", "..Y.."],
};

/* Variasi ekspresi maskot: ganti baris mulut (index 9). */
const MOUTHS = {
  happy: "....SSKSSKSS....",
  smile: "....SSSKKSSS....",
  sad: "....SSKKKKSS....",
};

function pixelSVG(name, { size = 64, mood, cls = "", title } = {}) {
  let grid = SPRITES[name];
  if (!grid) return "";
  if ((name === "mascot" || name === "hero") && mood && MOUTHS[mood]) {
    grid = grid.slice();
    if (mood === "happy") { grid[8] = "...SSSSSSSSSS..."; grid[9] = "....SKSSSSKS...."; grid[10] = ".....SKKKKS....."; }
    else grid[9] = MOUTHS[mood];
  }
  const h = grid.length, w = grid[0].length;
  let rects = "";
  grid.forEach((row, y) => {
    let x = 0;
    while (x < w) {
      const c = row[x];
      if (c === "." || !PIXEL_COLORS[c]) { x++; continue; }
      let run = 1;
      while (x + run < w && row[x + run] === c) run++;
      rects += `<rect x="${x}" y="${y}" width="${run}" height="1" fill="${PIXEL_COLORS[c]}"/>`;
      x += run;
    }
  });
  const label = title ? `<title>${title}</title>` : "";
  const aria = title ? `role="img" aria-label="${title}"` : `aria-hidden="true"`;
  const height = Math.round((size * h) / w);
  return `<svg class="px ${cls}" ${aria} viewBox="0 0 ${w} ${h}" width="${size}" height="${height}" shape-rendering="crispEdges">${label}${rects}</svg>`;
}
