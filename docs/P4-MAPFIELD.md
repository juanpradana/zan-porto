# P4 — Bidang 3D tanpa tepi (map field)

Permintaan pemilik: "diit banget parallax dan 3d-nya, harus kayak openmap atau
ada kesan infinity". Grafik batang datar tidak memenuhi itu.

## Yang dibangun

`components/artifacts/mapfield.tsx` — lantai grid perspektif di canvas 2D yang
memenuhi seluruh hero, **tanpa bingkai**:

| Mekanisme | Cara kerja |
|---|---|
| **Tanpa tepi** | garis melintang digambar modulo `cells` sepanjang 26 sel; tidak ada ujung yang terlihat |
| **Infinity** | kamera bergerak maju terus (0,55 sel/detik saat diam) — horizon tidak pernah tercapai |
| **Parallax** | pointer menggeser yaw ±0,5 rad dan pitch ±0,5 rad, diinterpolasi 0,07/frame |
| **Scroll boost** | setiap gulir menambah dorongan kecepatan (maks 6), meluruh 0,94/frame |
| **Kabut** | gradasi hairline di atas horizon → kedalaman, bukan garis potong |
| **Pin host** | 8 host tertambat di koordinat dunia, berulang sepanjang z, label memudar sesuai jarak |
| **HUD** | koordinat kamera (`0.00, 2.34`) dan zoom (`1.00×`) diperbarui dari state kamera |
| **Berhenti sendiri** | rAF hanya jalan saat terlihat (`IntersectionObserver`); reduced-motion = satu gambar statis |

## Bukti terukur

### Mengalir terus (1440×900)

| Waktu | HUD coord | Piksel terisi |
|---|---|---|
| awal | `0.00, 0.51` | 114.272 |
| +1,5 s | `0.00, 1.36` | — |
| setelah scroll | `0.00, 2.34` (lebih cepat) | — |

### Parallax mengubah geometri, bukan cuma frame

| Pointer | bbox piksel `[x1,y1,x2,y2]` |
|---|---|
| kiri-atas | `[0, 333, 1422, 897]` |
| kanan-bawah | `[0, 330, 1422, 726]` |

### Lain-lain

- Hero = 900 px = tinggi viewport, di 320/768/1440.
- Kontras 252–254 node teks **0 pelanggaran** di dua tema × tiga lebar.
- Luapan 0, target sentuh < 24 px = 0.
- Reduced-motion: kanvas digambar sekali (228.985 piksel), split langsung tampil.
- `privacy-audit` 0 temuan.

## Dihapus

`components/artifacts/weekly-bars.tsx` (pengganti sementara) tidak dipakai lagi di
hero; `Spectrum3D` sudah dihapus pada iterasi sebelumnya.

## Catatan

- Bidang ini dekoratif (`aria-hidden`); informasi tetap di teks, jadi tidak ada
  data yang hanya bisa dibaca dari kanvas.
- Selubung radial tipis di belakang teks menjaga huruf tetap tenang tanpa
  menutup grid.
