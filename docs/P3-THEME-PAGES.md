# P3 — Tema ganda + seluruh halaman

Permintaan pemilik: tema lebih menarik, modern-futuristik tapi bukan slop AI,
harus ada tema **gelap dan terang**, dan semua halaman lengkap sampai tahap produksi.

## Tema gelap/terang

| | Gelap (default) | Terang |
|---|---|---|
| Kanvas | `#070A0C` | `#F2EEE6` |
| Tinta | `#E6E4DE` | `#15181A` |
| Sinyal | `#7F9CF5` (peri) | `#0000FF` (biru elektrik) |
| Grid/glow | `rgb(127 156 245 / .10)` | `rgb(0 0 255 / .07)` |

- `data-surface` di `<html>` menentukan token; **semua** warna berasal dari
  `design/tokens.css` (tidak ada warna mentah di komponen).
- Toggle di masthead → menulis `localStorage.theme`; skrip inline di `<head>`
  menerapkan tema **sebelum paint** supaya tidak ada kedipan.
- Terbukti bertahan antar-navigasi: field → klik → stock → pindah ke /about → tetap stock.

## Halaman (24 rute statis)

| Rute | Isi |
|---|---|
| `/id`, `/en` | beranda: 6 scene + pita dial + poster + rail dipin |
| `/{l}/work` | indeks 13 dossier, **filter domain** (13 → 4 untuk `spectrum`), state di `?domain=`, `aria-pressed` |
| `/{l}/work/[slug]` | **26 halaman dossier** (13 × 2 bahasa): masalah → pendekatan → hasil → stack → redaksi (amber) → tautan → prev/next |
| `/{l}/lab` | 8 entri alat & arsip, status apa adanya (dipakai / berjalan / arsip) |
| `/{l}/about` | 4 bidang + 5 baris profil + CTA email |
| `/{l}/colophon` | tumpukan, asal angka, batas privasi |

`redaksi:` wajib untuk tier amber — sudah diisi untuk `prism-gate`, `kuala-la`,
`simponi`, `rf-controller-suite`.

## Audit

### Kontras — dua tema, 0 pelanggaran

| Halaman | Tema | Node | Pelanggaran |
|---|---|---|---|
| `/id` | gelap | 272 | 0 |
| `/id` | terang | 272 | 0 |
| `/id/colophon` | gelap | 38 | 0 |
| `/id/about` | terang | 41 | 0 |

### Luapan & target sentuh — 6 halaman × 5 lebar (320/768/1024/1440/1920)

```
/id, /id/work, /id/work/prism-gate, /id/lab, /id/about, /id/colophon
→ 30 kombinasi: ovf 0, target <24px 0
```

### Bug yang ditemukan audit ini

1. `.grain` fixed `inset:-50%` → menambah `scrollWidth` 53 px di 320 px.
   Diganti `inset:0` + pola berulang (animasi pindah ke background).
2. `.colo` grid kolom `auto` → kolom melebar mengikuti string panjang
   (`user/repos?affiliation=…`) → 80 px luapan di 320 px. `grid-template-columns:
   minmax(0,1fr)` + `overflow-wrap:anywhere`.
3. `.masthead__name` dengan `min-width:0` menyusut jadi < 24 px pada 768 px
   karena bersaing dengan nav → `min-width:9ch`, nav `flex:1 1 auto; min-width:0`.
4. `privacy-audit` menangkap kata terlarang di teks **aturan** colophon
   (satu istilah terlarang muncul di kalimat "tidak memuat …"). Diganti "posisi".

## Angka

- 38 halaman statis (12 + 26 dossier), semua 200.
- JS `/` 180,1 KB gz · 7 chunk.
- `privacy-audit` 0 temuan.
