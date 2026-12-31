# Keputusan konten portofolio — 16 Des 2026

Catatan keputusan pemilik setelah review. Ini yang berlaku; PRD §16 mengikutinya.

## Aturan privasi

- **Tempat kerja, unit kerja, jabatan, pangkat: tidak boleh muncul** <!-- privacy-ok --> — di situs
  maupun di repo ini. Yang boleh hanya *bidang kerja*: spektrum frekuensi radio,
  embedded/IoT, sistem data & GIS, riset kuantitatif.
- Gate otomatis: `node scripts/privacy-audit.mjs` → harus `0 temuan`.
  Daftar istilahnya ada di `data/privacy-terms.local.json` (gitignored), jadi
  nama-nama itu tidak ikut ter-commit. Tiga host yang diizinkan di-allowlist.

## Host yang ditautkan — 8 + apex

| Host | Aplikasi |
|---|---|
| `farzani.my.id` | **apex — rumah portofolio** (sekarang 503, target deploy) |
| `pdf.farzani.my.id` | Secure PDF Utility Suite |
| `btc.farzani.my.id` | BTC/USDT 3D Order Flow |
| `4btc.farzani.my.id` | BTC Cycle Radar |
| `bdlcctv.farzani.my.id` | CCTV Bandar Lampung |
| `remail.farzani.my.id` | remail (email + webmail) |
| `kuala.balmonlampung.cloud` | KUALA — Kualitas Layanan Infrastruktur Digital |
| `prism.balmonlampung.cloud` | PRISM GATE — Smart Access OS |
| `simponi.balmonlampung.cloud` | SIMPONI — Sistem Monitoring dan Penertiban |

Semua 8 → 200 OK saat diprobe. Diverifikasi `node scripts/check-domains.mjs`
(`8/9 reachable · 8 showcase · apex=1 (1 belum live) · reconciled: yes`).

## Dossier — 14

| # | Slug | Tier | Host |
|---|---|---|---|
| 1 | `prism-gate` | amber | prism.balmonlampung.cloud |
| 2 | `kuala-la` | amber | kuala.balmonlampung.cloud |
| 3 | `simponi` | amber | simponi.balmonlampung.cloud |
| 4 | `rf-controller-suite` | amber | — |
| 5 | `bandarlampung-view` | green | bdlcctv.farzani.my.id |
| 6 | `btc-cycle-radar` | green | 4btc.farzani.my.id |
| 7 | `email-receive` | green | remail.farzani.my.id |
| 8 | `pdf-utility` | green | pdf.farzani.my.id |
| 9 | `3d-btc` | green | btc.farzani.my.id |
| 10 | `pdf-sign` | green | — |
| 11 | `spa-web` | green | — |
| 12 | `dbm-converter` | green | — |
| 13 | `fintra` | green | — |
| 14 | `rol-identifikasi-helper` | green | — |

Enam unggulan di beranda, tujuh sisanya di `/work`.

## Arsip — belum selesai, bukan dossier

`zanTV` · `RF-Spectrum-Analyzer-Dashboard` · `MarketPulse` ·
`wedding-invitation-platform`

Tetap dihitung di statistik repo (138 repo · 24 bahasa · 62,7 MiB), tidak
dipamerkan sebagai karya. Bisa dinaikkan jadi dossier kalau nanti sudah selesai.

Juga di arsip: 35 repo firmware (`WMBus*`/`CC1312R1*`/`Astronode*`/`learn_*`) —
calon satu dossier "Sub-GHz & wM-Bus", menunggu keputusan.

## Dikeluarkan total

- Proyek hasil reverse engineering (+ host-nya)
- 8 layanan operasional (nama host tidak disimpan di repo ini)
- 1 host kolaborator — repo Next.js, 0 commit pemilik
- 1 hosting demo undangan (belum selesai)
- 2 host Vercel yang sudah 404
- 1 relay email tanpa HTTPS
- 6 proyek etika/ToS/kredensial

## RISFRI — dikeluarkan

Pemilik memutuskan **drop**. Setelah dicek, tidak ada repo RISFRI berbahasa JS di
akun pemilik: tiga repo RISFRI yang ada semuanya Laravel/Blade, dan satu repo
Next.js di akun kolaborator punya 0 commit pemilik. Tidak ditampilkan sama
sekali — bukan dossier, bukan arsip.

## Masih terbuka

| # | Pertanyaan |
|---|---|
| R2 | Next 15 atau 16.5.2? |
| R3 | Konfirmasi tier 13 dossier |
| R14 | Riwayat git masih memuat daftar host lama: repo tetap privat, atau mulai riwayat baru sebelum `git remote add`? |
| — | Email kontak publik |
