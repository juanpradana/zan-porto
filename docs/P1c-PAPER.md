# P1c — Arah baru: kertas editorial (5 referensi Inspora)

Permintaan pemilik: *"itu template nya bagus bagus. bikin kayak gitu aja."*
Lima referensi dari inspora.design. Halamannya client-rendered, jadi saya buka
dengan browser dan **mengukur** sidik desain kelima situs aslinya, bukan menebak
dari tangkapan layar.

## Sidik desain kelima referensi (diukur di 1440×900)

| Situs | Latar | Tinta | Font judul | Judul | Rasio | Kekhasan |
|---|---|---|---|---|---|---|
| agentcard.com | `#F2F1EC` | `#171818` | Neue Haas Grotesk Display | 72 px, w500, ls −3.96 px | 4.5× | 12 canvas, aksen **biru `#0000FF`** |
| greymac.com | `#121417` | — | Geist · Hedvig Letters Serif · Onest | — | — | 2 video, 29 gambar |
| davidwhyte.com/experience | kertas | — | Canela Text + It | — | — | 2 video, 2 canvas, serif editorial |
| igloo.inc | — | IBM Plex Mono | — | — | — | mono semua |
| contentarchitecture.dev | `#F1EEE7` | `#232323` | Geist Sans | 43 px, w500 | 2.26× | 26 canvas, aksen `#D6A878` |

**Yang berulang di kelimanya:** kertas terang (3 dari 5), grotesk rapat dengan
tracking negatif, satu aksen jenuh, gulir panjang (4.500–17.700 px), media
bergerak (canvas/video), dan **tidak ada** eyebrow, kartu, atau bayangan.

## Yang diubah di situs ini

| Sebelum | Sesudah |
|---|---|
| Permukaan Field gelap `#080A0B` | **Kertas** `#F2EEE6` untuk seluruh situs (`data-surface="stock"` di `<html>`) |
| Aksen amber `#F8D866` | **Sinyal biru** `#0000FF` (7,43:1 di atas kertas; putih di atasnya 8,59:1) |
| Hero 2 kolom, judul condensed 106 px | Judul **satu baris** selebar halaman, 109→128 px, ls −0.045em, wdth 82, w500 |
| Kartu dossier berpanel | **Baris** bergaris atas; hover menggeser padding + judul jadi biru |
| Grid 12 kolom hero | Graticule 12 kolom tipis di belakang judul (mask ke bawah) |
| `--ink-faint` #6E7671 (4,04:1) | **#5B635E (5,35:1)** — label mono 11–12 px sekarang lolos AA |
| Masthead transparan + blur | Solid `--bg-050` + hairline (blur di atas kertas bikin teks redup) |

Komp. yang tetap: Readout wajib bersumber, `privacy-audit`, 3D waterfall
(sekarang biru), parallax, reveal, ⌘K, 9 host.

## Bukti terukur

### Hero mengisi satu layar (semua tier)

| Lebar×tinggi | Tinggi hero | Judul | Baris | `scrollWidth−clientWidth` | Target <24 px |
|---|---|---|---|---|---|
| 320×720 | 602 | 40 px | 1 | 0 | 0 |
| 375×812 | 576 | 40 px | 1 | 0 | 0 |
| 768×1024 | 806 | 58 px | 1 | 0 | 0 |
| 1024×800 | 676 | 78 px | 1 | 0 | 0 |
| 1440×900 | 772 | 109 px | 1 | 0 | 0 |
| 1920×1080 | 895 | 128 px | 1 | 0 | 0 |
| 2560×1440 | 979 | 128 px | 1 | 0 | 0 |

### Kontras (204 node teks, latar di-resolve lewat canvas)

```
checked 204 · skipped 0 · violations 0
```

Regresi yang ditemukan audit ini: di atas kertas, `--ink-faint` lama hanya
4,04:1 pada 11 px (84 pelanggaran). Diperbaiki ke `#5B635E` → 5,35:1.
Dua pelanggaran sisa berasal dari chip readout transparan; dibuat solid.

### Lain-lain

- Kanvas 3D: 24.056 px terisi, **70% piksel biru** (aksen sinyal, bukan amber).
- Font: Archivo (judul, wdth 82) · Instrument Serif (pernyataan) · Geist Mono (data).
- `privacy-audit`: 0 temuan.

## Catatan

- Seluruh situs kini satu material (kertas). PRD §5.2 menyebut Field untuk
  rute instrumen — **PRD perlu diselaraskan** kalau arah kertas ini dipertahankan.
- Belum: filter `/work`, halaman dossier, axe audit, OG image.
