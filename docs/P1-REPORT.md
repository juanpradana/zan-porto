# Laporan P1 — Shell + Beranda Field

Tanggal: 16 Des 2026 · commit dasar: `c04ab6f` (riwayat git baru)
Stack: Next.js 16.5.2 · React 19.3.1 · TypeScript 7.0.2 · Tailwind 4.3.5

## Yang dibangun

| Berkas | Isi |
|---|---|
| `app/[locale]/layout.tsx` | Root layout: `lang`, `data-surface="field"`, 3 font variable (Archivo `wdth`, Geist Mono, Instrument Serif) |
| `app/[locale]/page.tsx` | Beranda: hero → readout strip → karya terpilih → matriks kapabilitas → telemetri → instrumen live → kontak |
| `app/[locale]/{work,lab,about,colophon}` | Indeks karya (13 kartu) + 3 halaman placeholder bertanda fase P3 |
| `middleware.ts` | `/` → 307 `/id`; prefiks locale wajib |
| `components/readout.tsx` | Satu-satunya perender angka; `source: Source` + `asOf: string` wajib di level tipe |
| `components/trace.tsx` | SVG 368 titik, `role="slider"`, keyboard ←→/Home/End/PgUp/PgDn |
| `components/waterfall.tsx` | 53 minggu × 7 hari + distribusi bahasa dari byte nyata |
| `components/capability-matrix.tsx` | 4 domain × 3 kapabilitas, 13 tautan bukti |
| `components/rail.tsx` | Rail kanan 01–07 via IntersectionObserver (tanpa scroll-jacking) |
| `components/contact.tsx` | Copy email + tautan GitHub/LinkedIn |
| `components/command-palette.tsx` | ⌘K / Ctrl-K: 18 entri (5 rute + 13 dossier), filter, ↑↓, Enter, Esc, focus trap, scroll lock |
| `app/globals.css` | Pemetaan token → komponen; 0 nilai warna mentah |

## Bukti eksekusi

### Build

```
✓ Compiled successfully in 861ms
Route (app)
├ ● /id          ├ ● /en
├ ● /id/work     ├ ● /en/work
├ ● /id/lab      ├ ● /en/lab
├ ● /id/about    ├ ● /en/about
└ ● /id/colophon └ ● /en/colophon
ƒ Proxy (Middleware) — 12 halaman statis
```

Semua rute `200`; `/` → `307` ke `/id`.

### Matriks 9 tier viewport

Diukur di browser nyata (`Emulation.setDeviceMetricsOverride`), bukan perkiraan.

| Tier | Lebar | `scrollWidth − clientWidth` | Hero | Trace | Readout kolom | Kartu kolom | Rail |
|---|---|---|---|---|---|---|---|
| XS | 320 | **0** | 40 px | 88 px | 2 | 1 | none |
| XS+ | 375 | **0** | 41 px | 88 px | 2 | 1 | none |
| SM | 480 | **0** | 47 px | 112 px | 2 | 1 | none |
| MD | 640 | **0** | 57 px | 112 px | 4 | 2 | none |
| LG | 768 | **0** | 65 px | 112 px | 4 | 2 | none |
| XL | 1024 | **0** | 81 px | 152 px | 4 | 3 | grid |
| 2XL | 1280 | **0** | 96 px | 152 px | 4 | 3 | grid |
| 3XL | 1536 | **0** | 112 px | 152 px | 4 | 3 | grid |
| 4XL | 1920 | **0** | 116 px | 152 px | 4 | 3 | none |
| 5XL | 2560 | **0** | 116 px | 152 px | 4 | 3 | none |

Tidak ada elemen yang meluap keluar viewport di 320–2560 px.

### Target sentuh

Audit `a[href], button, [role=slider]` → **0 elemen < 24×24 px** di semua tier.
Aksi utama (chip ⌘K, copy email, tautan eksternal, rail) ≥ 44 px.

### Command palette

| Aksi | Hasil |
|---|---|
| Ctrl-K | dialog terbuka, fokus pindah ke `.palette__input` |
| entri awal | 18 (5 rute + 13 dossier) |
| ketik `pdf` | tersaring jadi 2: PDF Utility, PDF Sign |
| Esc | tertutup, `document.body.style.overflow` kembali kosong |

### Trace — keyboard

| Aksi | `aria-valuenow` | `aria-valuetext` | Readout visual |
|---|---|---|---|
| awal | 367 | 16 Des 2026: 9 kontribusi | `16 DES 2026 +9` |
| ← ×5 | 362 | 11 Des 2026: 0 kontribusi | `11 DES 2026 0` |
| Home | 0 | 14 Des 2025: 0 kontribusi | — |
| End | 367 | 16 Des 2026: 9 kontribusi | — |

### Anggaran (terukur, bukan target)

| Metrik | PRD §2.3 | Terukur P1 | Status |
|---|---|---|---|
| JS terkirim `/` (gzip) | ≤ 120 KB | **175,4 KB** (7 chunk) | ❌ **lihat catatan** |
| CSS (gzip) | — | 7,9 KB | ✓ |
| Font woff2 preload | ≤ 160 KB | **140,6 KB** (4 berkas) | ✓ |
| Angka tanpa sumber | 0 | **0** (4/4 readout punya `source` + `asOf`) | ✓ |
| Font aktif | Archivo/Geist/Instrument | Archivo + Geist Mono **terload**; Instrument Serif belum dipakai di beranda | ✓ |

**Catatan anggaran JS.** 175,4 KB gzip itu kerangka Next 16 App Router,
bukan kode aplikasi: `react-dom` 70,6 KB + runtime router Next 49,6 KB +
polyfill 38,7 KB + 4 chunk aplikasi ± 16,5 KB. Kode yang saya tulis sendiri
hanya ± 16 KB gzip (termasuk command palette). Angka 120 KB di PRD ditulis untuk Next 15 dan tidak
mungkin dicapai di 16.5.2 tanpa mengganti framework. Rekomendasi: naikkan
anggaran ke **185 KB gzip** dengan baseline ini dicatat, atau pindah ke
`output: export` + tanpa hydration (tidak sepadan dengan kebutuhan).

## Yang belum (sesuai roadmap)

- P2: filter URL-state di `/work`, halaman dossier `/work/[slug]` + print CSS
- P3: `/lab`, `/about` isi sebenarnya, 4 dossier Amber, screenshot
- P4: axe audit (belum dijalankan), sitemap/robots/OG image, RUM
  — ⌘K palette **sudah berfungsi** (lihat bukti di atas)
- P5: deploy ke apex + EN penuh

## Langkah berikutnya

1. Putuskan anggaran JS (185 KB vs ganti pendekatan).
2. P2: `/work` filter + dossier Green pertama (`pdf-utility`).
