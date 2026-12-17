# P2 — Refactor arsitektur UI/UX

Pemilik: hasil awal kurang memuaskan, minta "kompleks banget UI UX". Maka
halaman datar diganti **komposisi scene** dengan lapisan gerak sendiri.

## Struktur baru

```
lib/motion/hooks.ts          useReducedMotion · useInViewOnce · usePinProgress · usePointerNorm
components/motion/           split-text · magnetic · marquee · cursor · scroll-progress · grain · counter
components/chrome/           masthead (menyusut + sembunyi) · section-nav
components/primitives/       readout · stamp
components/scenes/           hero · works-rail
components/                  capability-matrix · waterfall · spectrum3d · parallax · reveal · tilt-card · command-palette · contact
app/[locale]/page.tsx        komposisi 6 scene
```

Yang dihapus: `components/rail.tsx` (diganti `section-nav`), `components/masthead.tsx`
(diganti `chrome/masthead`), `components/trace.tsx` (sudah lebih dulu).

## Yang kini bergerak

| Lapisan | Perilaku | Mati saat |
|---|---|---|
| **Works rail** | Bagian dipin `100vh + 5×58vh`; 6 kartu bergeser horizontal mengikuti gulir (`translate3d` dari progres) | < 900 px atau reduced-motion → daftar vertikal |
| **Split text** | Judul dipecah per kata, mask + geser 900 ms, stagger 70 ms | reduced-motion → langsung tampil |
| **Counter** | Tiga angka hero menggulir naik saat masuk viewport | reduced-motion |
| **Magnetic** | CTA & toggle tertarik pointer ≤ 8–10 px | sentuh / reduced-motion |
| **Marquee** | Pita 8 host hidup, 48 s per putaran, berhenti saat hover | reduced-motion |
| **Cursor** | Titik sinyal; membesar jadi cincin 44 px di `[data-cursor]` | pointer kasar / reduced-motion |
| **Scroll progress** | Garis 2 px di atas, `scaleX` dari posisi baca | — |
| **Section nav** | 6 entri, label muncul saat aktif, bilah progres per bagian | < 1200 px |
| **Masthead** | Menyusut setelah 120 px, sembunyi saat gulir turun, kembali saat naik | selalu dihormati |
| **Grain** | Noise SVG 180 px, `mix-blend-mode: multiply`, opacity 0,055 | reduced-motion |

## Bukti terukur

### Rail horizontal (1440×900)

| Posisi gulir dalam rail | `transform` track |
|---|---|
| +200 px | `matrix(1,0,0,1,-774.066,0)` |
| +50 % | `matrix(1,0,0,1,-1735.06,0)` |
| −200 px dari akhir | `matrix(1,0,0,1,-2580.73,0)` |

### Tinggi rail dipin per tier

| Lebar | `data-pinned` | Tinggi viewport rail | `scrollWidth−clientWidth` |
|---|---|---|---|
| 320 | off | 2162 (konten) | 0 |
| 900 | on | 3120 px | 0 |
| 1024 | on | 3120 px | 0 |
| 1440 | on | 3510 px | 0 |
| 1920 | on | 4212 px | 0 |
| 2560 | on | 5616 px | 0 |

### Aksesibilitas

```
checked 225 node teks · violations 0 · target sentuh <24px 0 · luapan 0
```

`prefers-reduced-motion: reduce` → rail `pinned=off` (tinggi 1913 = konten),
split `data-split="on"` (langsung tampil), marquee/grain/cursor berhenti.

0 error runtime.

## Dua bug yang ditemukan lewat pengukuran, bukan lewat mata

1. **Bentrokan nama kelas.** Rail baru memakai `.rail`, sama dengan rail
   navigasi lama yang punya `display:none` di <1024 px **dan** ≥1920 px. Di
   lebar itu rail jadi setinggi 0 px. Di-rename ke `.wrail*` dan blok lama dihapus.
2. **Overflow horizontal 2564 px.** Track selebar `max-content` (6 × 620 px)
   tidak terpotong karena `overflow` hanya ada di elemen sticky, yang lebarnya
   ikut melebar. Ditambah `overflow:hidden` + `max-width:100vw` di
   `.wrail`, `.wrail__viewport`, `.wrail__sticky`, `.wrail__window`.

## Catatan

- Belum: halaman dossier `/work/[slug]` (P3), axe audit, OG image.
- `Readout` tetap satu-satunya perender angka; `data-source`/`data-asof` utuh.
