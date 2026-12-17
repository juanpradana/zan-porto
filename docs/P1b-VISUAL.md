# P1b — Lapisan visual: 3D + parallax + reveal

Permintaan pemilik: "masih jelek banget, mau yang model kompleks UI UX,
parallax dan 3D". Referensi yang dirujuk: Uizze, Anthropic skills, Taste Skill,
Hallmark, Impeccable. Yang diambil dari kelima referensi itu bukan gaya
masing-masing, melainkan aturan yang sama yang mereka semua tegakkan:

- satu layar penuh untuk hero, tanpa eyebrow di atas judul (Hallmark: "eyebrow
  above every heading" = tanda AI);
- tepi kiri dan kanan konten sejajar;
- satu aksen, sisanya netral;
- gerak hanya untuk menjelaskan perubahan state;
- 3D harus membawa data, bukan hiasan.

## Yang ditambahkan

| Berkas | Isi |
|---|---|
| `lib/spectrum3d.ts` | Matematika proyeksi: `layout`, `project`, `fitTransformRange`, `toScreen`. Murni, tanpa DOM |
| `components/spectrum3d.tsx` | Waterfall spektrum 3D di canvas 2D — 53 minggu × 7 hari, kamera menunduk saat masuk viewport, yaw mengikuti pointer |
| `components/parallax.tsx` | Parallax scroll `translate3d`, dibatasi 24 px (PRD §8.4), hormat `prefers-reduced-motion` |
| `components/reveal.tsx` | Reveal sekali saat masuk viewport; tanpa JS konten tetap `opacity: 1` |
| `components/tilt-card.tsx` | Kemiringan 3D kartu mengikuti pointer (mouse saja) |
| `components/trace.tsx` | **dihapus** — digantikan `spectrum3d` |

## Perubahan tata letak

- Hero = `100dvh`, dua kolom ≥1024 px: teks kiri (judul 2 baris, 6.25rem),
  instrumen kanan (kanvas 52vh). Di bawah 1024 px menumpuk satu kolom.
- Latar hero: graticule miring (`perspective(1200px) rotateX(62deg)`) +
  satu sumber cahaya amber. Keduanya `aria-hidden`, `pointer-events: none`.
- Kepala bagian bernomor (`02`…`06`) dan **sticky** ≥1024 px.
- Tiap bagian dibungkus `.wrap`; sebelumnya hero full-bleed sementara isi
  dibatasi `--content-max`.

## Bukti terukur

### Kanvas 3D

| Metrik | Nilai |
|---|---|
| Piksel terisi (1440×900, 270 px kanvas) | 37.594 px |
| Rasio lebar objek / lebar kanvas | 0,54–0,57 (sebelumnya < kanvas selebar halaman) |
| Posisi kamera berubah saat pointer digerakkan | ya — hash piksel berbeda (3.237 → 2.884 lit) |
| Parallax `hero__viz` | `matrix(1,0,0,1,0,-9.71)` → `matrix(1,0,0,1,0,-3.73)` saat scroll 120 px |
| Loop rAF | berhenti saat kamera diam (`settle` 2 frame lalu tidur) |

### Fit kamera (diuji di Node, 15 pose × 368 titik = 5.520 proyeksi)

```
poses 15 outside 0 of 5520 scale 146.2
```

Satu `fitTransformRange` dipakai untuk semua pose — geometri tidak "bernapas"
saat kamera berputar, dan tidak ada titik yang keluar kanvas pada yaw ±0,35
dan pitch 0,5–0,78.

### Hero satu layar

| Lebar × tinggi | Tinggi hero | `scrollWidth − clientWidth` | Target sentuh < 24 px |
|---|---|---|---|
| 320 × 720 | 720 | 0 | 0 |
| 375 × 812 | 812 | 0 | 0 |
| 768 × 1024 | 1024 | 0 | 0 |
| 1024 × 800 | 800 | 0 | 0 |
| 1440 × 900 | 900 | 0 | 0 |
| 1920 × 1080 | 1080 | 0 | 0 |
| 2560 × 1440 | 1440 | 0 | 0 |

### Komposisi (1440 px)

| | Nilai |
|---|---|
| Tepi kiri judul / pernyataan / kanvas | 64 / 64 / 64 — sejajar |
| Judul | 2 baris, 106 px, `wdth` 74 |
| Kontras judul di latar | 15,60 : 1 (AAA) |
| Kontras pernyataan | 7,54 : 1 (AAA) |
| Kepala bagian sticky (≥1024) | 4 dari 4 |

### Gerak & aksesibilitas

- `prefers-reduced-motion: reduce` → 21/21 reveal terlihat, kanvas tetap
  digambar statis, kamera tidak beranimasi.
- Keyboard pada kanvas: `role="slider"`, ← → / Home / End / PgUp / PgDn
  (sama seperti trace sebelumnya).
- 0 error runtime (`window.onerror` kosong setelah 1,2 s).

### Anggaran

| Metrik | Terukur |
|---|---|
| JS `/` gzip | 177,7 KB (7 chunk) — naik 2,3 KB dari 175,4 |
| CSS gzip | 8,8 KB |
| Font preload | 140,6 KB |

## Catatan jujur

- Menambah 3D dan parallax menaikkan JS hanya 2,3 KB karena kanvas 2D tanpa
  dependency; `motion` tetap tidak dipakai (belum perlu).
- Belum ada: filter `/work` dengan URL state, halaman dossier, axe audit,
  OG image. Itu P2/P4 dan belum saya sentuh di putaran ini.
