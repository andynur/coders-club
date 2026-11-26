# Generator sprite logo JS-AXE: kotak JS yang retak karena kapak menancap miring di pojok kanan atas.
# Pemakaian (dari folder js-axe): python3 _tools/gen-logo.py pixel.js
# Atur EYE / BOX / HANDLE_LEN / CRACKS untuk mengubah posisi, panjang gagang, dan retakan.
# Setelah itu buat ulang favicon.svg dari sprite "logo" (ukuran 32).
import math, re, sys

N = 36                          # ukuran kanvas (piksel)
BOX = (0, 14, 22, 35)           # x0, y0, x1, y1 kotak JS
EYE = (26.2, 9.2)               # lubang gagang di kepala kapak
HANDLE_LEN = 11.4               # panjang gagang kayu (diukur dari lubang)
BLADE_DIR = (-1 / math.sqrt(2), 1 / math.sqrt(2))   # mata kapak menghadap pojok (kiri-bawah)
HANDLE_DIR = (1 / math.sqrt(2), 1 / math.sqrt(2))   # gagang menjulur ke kanan-bawah

# Retakan (polyline) di permukaan kotak, dari titik hantaman kapak.
CRACKS = [
    [(18, 15), (15, 17), (12, 16), (9, 19), (6, 18), (3, 20)],
    [(19, 17), (17, 20), (18, 22)],
    [(22, 17), (21, 20), (22, 23), (21, 26), (22, 29)],
]
CHUNK = [(22, 14), (21, 14), (22, 15)]          # bagian pojok yang somplak
DEBRIS = [((24, 19), "Y"), ((26, 21), "y"), ((23, 23), "Y"), ((25, 25), "y")]


def local(px, py):
    dx, dy = px - EYE[0], py - EYE[1]
    return dx * HANDLE_DIR[0] + dy * HANDLE_DIR[1], dx * BLADE_DIR[0] + dy * BLADE_DIR[1]


def material(u, v):
    # mata kapak: leher sempit, melebar cekung ke dua tanduk, sisi tajam melengkung
    if 0.5 <= v <= 10.5:
        half = 1.8 + ((v - 0.5) / 8.0) ** 2 * 6.2
        e = (u / 7.6) ** 2 + ((v - 1.0) / 9.6) ** 2
        if abs(u) <= half and e <= 1.0:
            if e > 0.80: return "W"
            if e > 0.62: return "L"
            return "g" if u < 1.2 else "d"
    if -2.2 <= v <= 0.5 and abs(u) <= 1.9:          # bagian belakang kepala
        return "d" if v < -1.2 else "g"
    if 1.9 < u <= HANDLE_LEN and abs(v) <= 1.15:     # gagang kayu
        if abs(((u - 1.9) % 4.0) - 2.0) < 0.35 and u < HANDLE_LEN - 2:
            return "n"                               # serat / lilitan kayu
        return "n" if v > 0.35 else "b"
    if HANDLE_LEN < u <= HANDLE_LEN + 1.0 and abs(v) <= 1.3:
        return "K"                                   # tutup ujung gagang
    return None


def sample(x, y):
    votes = {}
    for sx in (0.2, 0.5, 0.8):
        for sy in (0.2, 0.5, 0.8):
            m = material(*local(x + sx, y + sy))
            votes[m] = votes.get(m, 0) + 1
    return max(votes, key=votes.get)


def line(a, b):
    (x0, y0), (x1, y1) = a, b
    dx, dy = abs(x1 - x0), -abs(y1 - y0)
    sx, sy = (1 if x0 < x1 else -1), (1 if y0 < y1 else -1)
    err = dx + dy
    while True:
        yield x0, y0
        if (x0, y0) == (x1, y1): return
        e2 = 2 * err
        if e2 >= dy: err += dy; x0 += sx
        if e2 <= dx: err += dx; y0 += sy


inbox = lambda x, y: BOX[0] <= x <= BOX[2] and BOX[1] <= y <= BOX[3]
axe = [[sample(x, y) for x in range(N)] for y in range(N)]
g = [["Y" if inbox(x, y) else "." for x in range(N)] for y in range(N)]
for x in range(BOX[0], BOX[2] + 1): g[BOX[3]][x] = "y"

# retakan + bayangan di sisi kanan-bawahnya
for path in CRACKS:
    for a, b in zip(path, path[1:]):
        for x, y in line(a, b):
            if inbox(x, y): g[y][x] = "K"
for y in range(N):
    for x in range(N):
        if g[y][x] == "K" and inbox(x, y):
            for a, b in ((1, 0), (0, 1)):
                if inbox(x + a, y + b) and g[y + b][x + a] == "Y": g[y + b][x + a] = "y"

# huruf JS (glyph 5x9) di kanan-bawah kotak, seperti logo JS resmi
J = ["...KK", "...KK", "...KK", "...KK", "...KK", "...KK", "KK.KK", "KKKKK", ".KKK."]
S = [".KKK.", "KK.KK", "KK...", "KKK..", ".KKK.", "..KKK", "...KK", "KK.KK", ".KKK."]
for i in range(9):
    for j in range(5):
        if J[i][j] == "K": g[24 + i][8 + j] = "K"
        if S[i][j] == "K": g[24 + i][14 + j] = "K"

# pojok somplak + serpihan
for x, y in CHUNK: g[y][x] = "."
for (x, y), c in DEBRIS: g[y][x] = c

# kapak: di luar kotak digambar penuh, di dalam kotak jadi celah gelap di tepi
for y in range(N):
    for x in range(N):
        m = axe[y][x]
        if not m: continue
        if inbox(x, y):
            if any(not inbox(x + a, y + b) or (x + a, y + b) in CHUNK for a, b in ((1, 0), (0, -1), (1, -1))):
                g[y][x] = "K"
            elif g[y][x] == "Y":
                g[y][x] = "y"
        else:
            g[y][x] = m

# garis luar hitam di sekeliling kapak
out = [r[:] for r in g]
for y in range(N):
    for x in range(N):
        if g[y][x] != ".": continue
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            if 0 <= x + a < N and 0 <= y + b < N and axe[y + b][x + a] and not inbox(x + a, y + b) and g[y + b][x + a] in "gdLWbn":
                out[y][x] = "K"; break

rows = ["".join(r) for r in out]
print("\n".join(rows))
if len(sys.argv) > 1:
    p = sys.argv[1]
    s = open(p).read()
    s = re.sub(r'  logo: \[\n.*?\n  \],', "  logo: [\n" + "\n".join(f'    "{r}",' for r in rows) + "\n  ],", s, flags=re.S)
    open(p, "w").write(s)
