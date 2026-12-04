// Entry program for "Cerita Pendek Terbaik untuk Animasi AI".
//
// The whole submission is one short story in Indonesian (715 characters):
// a drought-market stall sells bottled rain, each bottle labelled with a
// memory, and a boy buys the cheapest one — the rain from the day his
// mother laughed. Opening it over the dry field brings that day back: a
// small cloud, rain on one roof only, and his mother laughing for the
// first time since his father left. This program does almost nothing on
// purpose — it checks the story against the competition gate and writes
// it, unchanged, to entry.txt inside the output directory the runner
// provides (or /output when run standalone).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The story itself. It is the entire entry, so it is kept as one literal
// and never assembled from pieces at runtime.
const STORY =
  "Di ujung pasar yang retak oleh kemarau, Mak Tini menjual hujan dalam botol. " +
  "Setiap botol berlabel tulisan tangan: Hujan Pernikahan, Hujan Pertama Anakku Lahir, Hujan Terakhir Sebelum Ayah Pergi. " +
  "Harganya mahal — kecuali satu botol kecil berdebu di rak paling bawah. " +
  "'Itu hujan hari ibumu tertawa,' kata Mak Tini pada Danu, sepuluh tahun, yang menabung tiga bulan untuk membelinya. " +
  "Malam itu Danu membuka tutup botol di tengah sawah kering. " +
  "Awan kecil mekar di atas kepalanya; hujan turun hanya di atas rumahnya — rimbun, hangat, berbau tanah basah. " +
  "Ibunya keluar, menengadah, lalu tertawa untuk pertama kalinya sejak ayah pergi. " +
  "Di langit, awan itu menguap, menyisakan pelangi tipis yang hanya Danu bisa melihatnya.";

// The gate allows at most 1000 characters.
const LIMIT = 1000;

// Checks the story against every gate rule and returns its length measured
// in Unicode code points, which is how the gate counts. Spreading the
// string into an array is what makes the count code points rather than
// UTF-16 code units, so the em dash in the story counts as one character.
function validate(text: string): number {
  const count = [...text].length;
  if (count < 1 || count > LIMIT) {
    throw new Error(`entry must be 1 to ${LIMIT} characters, but it is ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank or only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  return count;
}

function main(): void {
  const count = validate(STORY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
  const words = STORY.split(/\s+/).length;
  console.log(`entry.txt written with ${count} characters (${words} words)`);
}

main();
