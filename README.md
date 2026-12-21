# portofolio

Situs portofolio pribadi **Farzani Ryuga B.A.** — bilingual ID/EN, dibangun sebagai
instrumen yang mengukur dirinya sendiri.

> **Status: P0 selesai, implementasi belum dimulai.**
> Dokumen ini adalah titik masuk. Spesifikasi lengkap ada di [`docs/PRD.md`](docs/PRD.md).

---

## Isi repo saat ini

```
docs/PRD.md                      Spesifikasi produk lengkap (v1.3, 22 bagian + 2 lampiran)
docs/REVIEW.md                   Lembar review owner: project & domain mana yang masuk
design/tokens.css                Token desain — sudah diverifikasi kontras WCAG
data/github-snapshot.json        Snapshot GitHub schema 2: 78 publik · 58 privat (2 dikecualikan) · 11 kolaborator (dihitung)
data/hosts.json                  Registry host → repo (9 entri, manual)
data/domains.json                Hasil probe host (8/9 reachable) — digenerate
scripts/snapshot-github.mjs      Generator snapshot (butuh `gh auth login`)
scripts/check-domains.mjs        Prober host → data/domains.json
scripts/privacy-audit.mjs        Gate privasi: 0 temuan sebelum rilis
```

Belum ada kode aplikasi. Fase berikutnya (P1) adalah shell + beranda.

## Empat hal yang perlu diketahui sebelum menyentuh apa pun

1. **Setiap angka wajib punya sumber.** Angka statistik hanya boleh dirender lewat
   komponen `<Readout value source asOf>`. Build gagal kalau `source` kosong.
   Ini prinsip inti produk, bukan saran gaya.
2. **Nama repo privat boleh tampil** (izin pemilik, 16 Des 2026). 58 repo privat
   ada di `repos_private`; 2 dikecualikan lewat `data/excluded.local.json`
   (gitignored). Balik `INCLUDE_PRIVATE_METADATA = false` untuk menahan semuanya.
3. **Yang tidak boleh muncul**: identitas institusi/posisi pemilik, NIK,
   kredensial, token, koordinat presisi, nama orang, endpoint internal
   (PRD §16). Gate otomatis: `node scripts/privacy-audit.mjs` → 0 temuan.
   Repo kolaborator hanya dihitung, namanya tidak dipublikasikan.
4. **Dua material, bukan dark/light mode.** `Field` (gelap) untuk halaman yang
   mengukur, `Stock` (kertas) untuk halaman yang dibaca. Material ditentukan oleh
   rute.

## Data

```bash
gh auth login                                   # sekali, scope: repo, read:org
node scripts/snapshot-github.mjs                # snapshot GitHub + inventaris lokal
node scripts/check-domains.mjs                  # probe 22 host → data/domains.json
```

Menulis empat berkas:

| Berkas | Dilacak git | Isi |
|---|---|---|
| `data/github-snapshot.json` | ya | identitas, total, seri 368 hari, byte bahasa, 78 publik, 58 privat, 2 dikecualikan |
| `data/hosts.json` | ya | registry manual: host → app → repo → `visibility` |
| `data/domains.json` | ya | status probe per host + ringkasan terekonsiliasi |
| `data/private-inventory.local.json` | **tidak** | cadangan lokal metadata privat |
| `data/excluded.local.json` | **tidak** | nama repo yang tidak boleh publik |
| `data/privacy-terms.local.json` | **tidak** | istilah terlarang + allowlist host |

Snapshot di-commit supaya build tidak pernah memanggil GitHub (tanpa token di CI,
tanpa rate limit, tanpa kegagalan jaringan). Tanggal `generated_at` selalu
ditampilkan di UI. `check-domains.mjs` keluar dengan kode 1 kalau angkanya tidak
rekonsiliasi (`reachable + parked + dead + unresolved ≠ hosts_checked`).

## Inventaris host (ringkas)

**9 host dilacak**: 8 showcase (200 OK) + apex `farzani.my.id` (503, target deploy).
`node scripts/check-domains.mjs` → `8/9 reachable · reconciled: yes`.
Daftar + keputusan konten: [`docs/REVIEW.md`](docs/REVIEW.md) dan PRD §16/§18.

## Token desain

`design/tokens.css` adalah sumber kebenaran warna, tipe, spasi, dan motion.
Semua rasio kontras yang tercantum sudah dihitung terhadap latarnya
(lihat §8.1 PRD untuk tabel lengkap).

- Field: `--ink` 15,60:1 · `--ink-muted` 7,54:1 · `--border-ui` 3,51:1
- Stock: `--ink` 15,41:1 · `--ink-muted` 5,77:1 · `--border-ui` 3,85:1

## Keputusan yang masih terbuka

Rinci di [`docs/PRD.md` §21](docs/PRD.md):

| # | Pertanyaan | Dibutuhkan sebelum |
|---|---|---|
| R1 | Nama subdomain final (`me.` / `juan.` / apex `farzani.my.id` yang sedang 503) | P5 deploy |
| R2 | Pin Next 15 (pilihan awal) atau 16.5.2 (stabil saat PRD ditulis) | P1 |
| R3 | Konfirmasi tier untuk 6 proyek (PRD §16.2) | P3 |
| R9 | 7 layanan internal berbagi domain publik dengan sistem yang dipamerkan | di luar lingkup, tapi perlu keputusan |

## Git

Remote belum dipasang. Setelah URL tersedia:

```bash
git remote add origin <url>
git push -u origin main
```

## Referensi

PRD §22 mencatat apa yang diambil (dan tidak diambil) dari tiap referensi:
motionsites.ai, recordmee.com, kesai.dev, xikhar/papercraft, alexgreensh/anidoodle.

---

## Deploy

### Docker (disarankan)

```bash
docker compose up -d --build      # http://127.0.0.1:3010
docker compose logs -f web
```

Image memakai `output: "standalone"` — runtime hanya `node server.js` + `public/`
+ `.next/static`, tanpa `node_modules` penuh.

### Tanpa Docker

```bash
npm ci
npm run build
PORT=3000 npm start               # atau: node .next/standalone/server.js
```

### Reverse proxy (nginx)

```nginx
server {
  server_name farzani.my.id;

  location / {
    proxy_pass http://127.0.0.1:3010;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Real-IP $remote_addr;
  }

  # aset ber-hash: cache panjang
  location /_next/static/ {
    proxy_pass http://127.0.0.1:3010;
    expires 365d;
    add_header Cache-Control "public, immutable";
  }

  # manifest & ikon: jangan di-cache lama, MIME manifest harus benar
  location = /manifest.webmanifest {
    proxy_pass http://127.0.0.1:3010;
    default_type application/manifest+json;
    expires -1;
    add_header Cache-Control "no-cache" always;
  }

  location = /favicon.ico { proxy_pass http://127.0.0.1:3010; expires 7d; }
}
```

### Pemeriksaan sebelum rilis

```bash
npm run check                      # tsc + privacy-audit (harus 0 temuan)
npm run build
curl -s -o /dev/null -w '%{http_code} %{content_type}\n' https://farzani.my.id/manifest.webmanifest
curl -s -o /dev/null -w '%{http_code} %{content_type}\n' https://farzani.my.id/icons/icon-512.png
curl -s https://farzani.my.id/robots.txt | head -3
curl -s https://farzani.my.id/sitemap.xml | head -3
```

### Aset statis yang ikut terbit

| Path | Isi |
|---|---|
| `/icons/icon-192.png`, `icon-512.png` | ikon PWA (wajib 192 + 512) |
| `/icons/icon-maskable-512.png` | varian maskable (safe zone 80%) |
| `/icons/apple-touch-icon.png` | 180×180 untuk iOS |
| `/favicon.ico` | 16/32/48 |
| `/og.png` | 1200×630 kartu Open Graph |
| `/shots/*.webp` | 11 tangkapan karya |
| `/manifest.webmanifest` | manifest PWA (`start_url: /id`) |
| `/robots.txt`, `/sitemap.xml` | dibangkitkan dari data nyata |
### Catatan service worker

`sw.js` dibangkitkan otomatis oleh `scripts/gen-sw.mjs` (postbuild) dengan versi
`BUILD_ID` — tidak perlu ditulis tangan, tidak ada daftar precache ber-
hardcode. Perilaku: navigasi network-first (offline → `/id`), aset `/_next/static`
cache-first, selebihnya stale-while-revalidate. Hanya didaftarkan di produksi
(`components/pwa-register.tsx`).

Karena itu, di balik proxy:

- `/sw.js` dan `/manifest.webmanifest` **harus** `no-cache` (sudah di-set
  `next.config.headers`, tapi proxy agresif bisa menimpa — kunci dengan aturan
  nginx di atas).
- Tanpa HTTPS, service worker tidak aktif di browser; situs tetap berfungsi
  normal tanpa mode offline.
## Sinkronisasi data otomatis

Angka di situs berasal dari dua snapshot: `data/github-snapshot.json`
(kontribusi, repo, bahasa) dan `data/domains.json` (status + judul 9 host).
Keduanya digenregasi oleh skrip:

```bash
npm run data:github    # butuh gh auth login (scopes: repo, read:org)
npm run data:domains   # probe HTTPS semua host
```

Jadwal harian dijalankan oleh cronjob Hermes **zan-porto snapshot sync**
(hari ini 05:00) yang mem-panggil `scripts/refresh-deploy.sh`:

1. snapshot GitHub + probe host
2. bandingkan isi (tanggal & latency diabaikan — tidak memicu commit kosong)
3. jika berubah: `tsc` + `privacy-audit`, commit, push ke `juanpradana/zan-porto`
4. build ulang & restart container di server lewat SSH key (tanpa password)

Server selalu menampilkan `as of <tanggal snapshot>` di samping angkanya,
jadi kalau sinkron telat, situsnya tetap jujur soal usianya.
