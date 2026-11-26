#!/usr/bin/env node
/* Menyamarkan kunci jawaban di questions.js.
   Mengubah setiap `], a: N,` menjadi `], k: "...",` sesuai id soalnya.
   Aman dijalankan berulang: soal yang sudah memakai `k` dilewati.
   Pemakaian (dari folder js-axe):  node _tools/encode-keys.mjs
   Catatan: ini hanya penyamaran, bukan enkripsi. Garam harus sama dengan KEY_SALT di app.js. */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const KEY_SALT = "jsaxe-hsi-2026";
const file = join(dirname(fileURLToPath(import.meta.url)), "..", "questions.js");
const src = readFileSync(file, "utf8");

const encode = (id, a) => {
  const plain = `${id}#${a}`;
  let out = "";
  for (let i = 0; i < plain.length; i++) out += String.fromCharCode(plain.charCodeAt(i) ^ KEY_SALT.charCodeAt((i + id.length) % KEY_SALT.length));
  return Buffer.from(out, "binary").toString("base64");
};

let count = 0;
const parts = src.split(/(?=\{ id: ")/);
const outParts = parts.map((chunk) => {
  const m = chunk.match(/^\{ id: "([^"]+)"/);
  if (!m) return chunk;
  return chunk.replace(/\], a: (\d),/, (_, a) => { count++; return `], k: "${encode(m[1], Number(a))}",`; });
});
writeFileSync(file, outParts.join(""));
console.log(`Selesai: ${count} kunci jawaban disamarkan.`);
