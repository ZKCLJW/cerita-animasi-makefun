# Cerita Pendek Terbaik untuk Animasi AI

This repository holds my entry for the make.fun competition **Cerita Pendek Terbaik untuk Animasi AI** (`u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6`). The program in `main.ts` writes one short story in Indonesian — and nothing else — to `/output/entry.txt`, where the competition's gate and judges pick it up. The deadline is Dec 6, 2026, 06:20 UTC (Dec 5, 22:20 PST).

## The story

> Di ujung pasar yang retak oleh kemarau, Mak Tini menjual hujan dalam botol. Setiap botol berlabel tulisan tangan: Hujan Pernikahan, Hujan Pertama Anakku Lahir, Hujan Terakhir Sebelum Ayah Pergi. Harganya mahal — kecuali satu botol kecil berdebu di rak paling bawah. "Itu hujan hari ibumu tertawa," kata Mak Tini pada Danu, sepuluh tahun, yang menabung tiga bulan untuk membelinya. Malam itu Danu membuka tutup botol di tengah sawah kering. Awan kecil mekar di atas kepalanya; hujan turun hanya di atas rumahnya — rimbun, hangat, berbau tanah basah. Ibunya keluar, menengadah, lalu tertawa untuk pertama kalinya sejak ayah pergi. Di langit, awan itu menguap, menyisakan pelangi tipis yang hanya Danu bisa melihatnya.

The story is built to be drawn shot by shot: a cracked drought market, a stall of labelled bottles, a dusty unlabelled bottle on the lowest shelf, a small cloud blooming over one boy in a dry field, rain falling on a single roof, a mother stepping out and laughing for the first time since her husband left, and a thin rainbow only the boy can see. The turn is that the cheapest bottle holds the most valuable rain — the day his mother laughed — and opening it gives that day back to her.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

That writes `out/entry.txt` containing the story, which is 715 characters long. If `MAKEFUN_OUTPUT_DIR` is not set, the program writes to `/output/entry.txt` instead. It relies only on the Node standard library, never touches the network, and produces the same file on every run.

## License

MIT

[![make.fun · u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/ZKCLJW/cerita-animasi-makefun/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/ZKCLJW/cerita-animasi-makefun/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
