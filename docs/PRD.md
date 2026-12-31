# PRD — Portofolio Farzani Ryuga B.A.

| | |
|---|---|
| **Produk** | Situs portofolio pribadi, bilingual ID/EN |
| **Pemilik** | Farzani Ryuga B.A. (`juanpradana`) |
| **Repo** | `D:\WEB\portofolio` — remote menyusul |
| **Versi dokumen** | 1.4 — 16 Des 2026 |
| **Status** | Siap untuk fase P1 (implementasi belum dimulai) |
| **Stack** | **Next.js 16.5.2** (App Router) · React 19.3.1 · TypeScript 7.0.2 · Tailwind v4.3.5 · Motion 15.0.3 |
| **Deploy** | **apex `farzani.my.id`** (keputusan pemilik, 16 Des 2026) di belakang `web-proxy` yang sudah ada |

---

> **Catatan izin (pemilik, 16 Des 2026).** Nama repo privat **boleh** tampil;
> 58 repo privat ada di `repos_private` (2 dikecualikan). Hanya **9 host** yang
> dilacak (`data/hosts.json`). Yang **tidak boleh** muncul: identitas institusi
> maupun posisi pemilik — hanya bidang kerja (§16). Gate:
> `scripts/privacy-audit.mjs` harus `0 temuan` sebelum rilis.

---

## 0. Ringkasan eksekutif

Portofolio ini bukan galeri gambar. Ini **instrumen yang mengukur dirinya sendiri**.

Setiap angka di situs — jumlah commit, repo, bahasa, ukuran kode — berasal dari
`data/github-snapshot.json` yang di-generate ulang oleh `scripts/snapshot-github.mjs`
dan selalu membawa cap tanggal. Situs tidak boleh menampilkan satu pun angka yang
tidak bisa ditelusuri ke sumbernya. Itu bukan efek visual; itu constraint teknis
yang ditegakkan oleh tipe (`<Readout>`) dan oleh build.

Dua material membentuk seluruh situs:

- **Field** — panel instrumen gelap. Untuk permukaan yang *mengukur*: beranda,
  indeks karya, telemetri.
- **Stock** — kertas hangat. Untuk permukaan yang *dibaca*: dossier (studi kasus),
  tentang, kolofon.

Pekerjaan privat (60 repo) tampil sebagai **dossier** — dokumen kertas dengan nama
repo yang jujur, arsitektur yang bisa dibaca, dan bagian yang tetap disensor
(NIK, kredensial, koordinat). Bukan disembunyikan, bukan dibocorkan: yang
sensitif diberi stempel, yang bisa diceritakan diceritakan.

Dan 8 host yang dipamerkan — semuanya 200 OK saat diprobe — memberi situs ini
sesuatu yang tidak dimiliki portofolio lain: **bukti operasional yang bisa
diprobe ulang kapan saja** (`scripts/check-domains.mjs`).

---

## 1. Konteks & masalah

### 1.1 Kondisi sekarang

| Aset | Kondisi terukur (16 Des 2026) |
|---|---|
| `farzani.my.id` (apex) | HTTP 503 — halaman "Sedang Dalam Perbaikan"; DNS wildcard `*.farzani.my.id` → Cloudflare, host tak terdaftar = 522 |
| Profil GitHub | README profil sudah kuat, tapi bergantung pada 6 penyedia badge/gambar pihak ketiga |
| Karya terkuat | Ada di **60 repo privat** — tidak terlihat oleh siapa pun |
| Permukaan live | **8 host showcase** 200 OK + apex 503 siap deploy (§18.1). Semuanya berjalan sendiri, tidak saling terhubung |
| Domain mati | zona `farzani.space` NXDOMAIN (5 subdomain masih ditautkan README/nginx); 2 host Vercel 404; 1 relay email DNS-only — ketiganya dikeluarkan dari lacakan (§18.1) |

Jadi masalahnya bukan "tidak punya portofolio". Masalahnya:
1. **Bukti terkuat tidak terlihat** — 529 dari 1.015 kontribusi setahun bersifat
   restricted (privat). Rasio sinyal-terhadap-derau buruk untuk perekrut.
2. **Tidak ada narasi** — README adalah daftar, bukan argumen. Tidak ada yang
   menjelaskan *kenapa* keputusan teknisnya diambil.
3. **Tidak ada permukaan yang dikendalikan sendiri** — profil GitHub tidak bisa
   mengekspresikan urutan, konteks, atau redaksi.
4. **Infrastruktur nyata tidak terdokumentasi di satu tempat** — 8 host showcase
   tersebar di 2 zona DNS; semuanya bisa diprobe ulang dan diberi cap waktu.

### 1.2 Peluang

Data mentahnya sudah kuat dan tidak perlu dibesar-besarkan:

- 140 repo milik sendiri (80 publik, 60 privat), 134 non-fork
- 1.015 kontribusi 12 bulan terakhir (463 commit publik + 529 restricted)
- 24 bahasa, 63,1 MiB kode, Python 37,7% / C 35,7% — profil *embedded + data*, bukan web-only
- Rentang 2019-04-05 → sekarang, dengan 34 repo dibuat di 2026
- 8 host showcase 200 OK + apex siap deploy, 2 zona DNS (§18.1)

Yang kurang hanya kemasan yang jujur dan presisi.

---

## 2. Tujuan, non-tujuan, metrik

### 2.1 Tujuan

| # | Tujuan | Terukur lewat |
|---|---|---|
| G1 | Perekrut teknis paham *apa* dan *seberapa dalam* dalam < 30 detik di beranda | 5 dari 5 peserta uji menyebut ≥ 3 domain dengan benar |
| G2 | Karya privat punya representasi publik tanpa membocorkan data sensitif | 100% dossier lolos checklist §16.3; 0 NIK/token/koordinat presisi di artefak publik |
| G3 | Setiap klaim angka bisa ditelusuri | 100% angka lewat `<Readout source asOf>`; build gagal jika tidak |
| G4 | Situs ini sendiri adalah bukti kemampuan engineering | Lighthouse mobile ≥ 95 performance/a11y/best-practices/SEO |
| G5 | Bisa dirawat oleh satu orang di sela pekerjaan | Tambah 1 dossier < 15 menit, tanpa menyentuh layout |

### 2.2 Non-tujuan (tegas)

- **Bukan** blog/CMS. Tulisan panjang = dossier, bukan feed.
- **Bukan** form kontak dengan backend. Tidak ada server state di v1.
- **Bukan** hero WebGL. Anggaran performa menang atas demo teknis.
- **Bukan** dark/light "mode" sebagai brand. Material dipilih oleh jenis konten.
- **Bukan** dashboard palsu. Tidak ada satu pun grafik dekoratif.
- **Bukan** marketplace template. Tidak ada galeri template, tidak ada monetisasi.

### 2.3 Metrik keberhasilan

**Utama (pasca-rilis 60 hari):** ≥ 3 percakapan profesional dimulai dari situs
(email/LinkedIn yang menyebut situs), dan 100% request halaman dossier mencapai
garis bawah baca (bukti dibaca, bukan sekadar dikunjungi).

**Kesehatan teknis (gate rilis):**

| Metrik | Ambang | Alat |
|---|---|---|
| LCP (mobile, 4G, mid-tier) | < 1,8 s | Lighthouse CI |
| INP | < 150 ms | RUM/field |
| CLS | < 0,02 | Lighthouse CI |
| JS terkirim `/` | ≤ 185 KB gzip (revisi P1: kerangka Next 16 = ± 160 KB, lihat `docs/P1-REPORT.md`) | `next build` report |
| JS terkirim `/work/[slug]` | ≤ 180 KB gzip | `next build` report |
| Font woff2 total | ≤ 160 KB | cek manual |
| axe violations (serious+critical) | 0 | `@axe-core/playwright` |
| Angka tanpa sumber | 0 | typecheck |

---

## 3. Audiens & jobs-to-be-done

| Persona | Konteks | Yang dicari | Yang menang |
|---|---|---|---|
| **P1 — Perekrut teknis / hiring engineer** | 20 tab terbuka, 90 detik | Bukti kedalaman, bukan slogan | Angka + arsitektur + keputusan |
| **P2 — Peer / kolaborator** (spectrum, embedded, GIS, quant) | Suka detail, benci marketing | Cara kerja, trade-off, kode | Dossier dengan bagian "yang akan saya ubah" |
| **P3 — Klien / pemberi kerja kontrak** | Konservatif, butuh kredibilitas formal | Rekam jejak, kemampuan, hasil | Halaman yang tenang (Stock), bilingual ID |
| **P4 — Diri sendiri (arsip)** | 5 tahun lagi, lupa detail | Kronologi keputusan | Kolofon + cap tanggal di setiap angka |

**Implikasi desain:** P1 butuh jawaban dalam 30 detik (beranda harus selesai
bicara cepat). P2 butuh kedalaman (dossier panjang, 7 bagian). P3 butuh
kesan tenang dan formal (Stock, bukan Field). P4 butuh metadata yang tidak
pernah kedaluwarsa (cap tanggal, bukan "baru-baru ini").

---

## 4. Narasi & positioning

**Satu kalimat:** *Insinyur spektrum frekuensi dan embedded yang juga menulis
sistem data yang menjalankannya.*

**Tangga bukti** (urutan yang harus dialami pengunjung):

1. **Nama + peran** (0–3 dtk) — tiga domain, bukan satu.
2. **Angka nyata** (3–10 dtk) — 1.015 kontribusi, 138 repo, 24 bahasa.
3. **Karya terpilih** (10–60 dtk) — 6 unggulan dari 14 dossier, tiap satu baris masalah + satu angka hasil.
4. **Kedalaman** (1–10 mnt) — dossier: arsitektur, keputusan, retrospective.
5. **Provenance** (opsional) — kolofon: bagaimana situs ini dibuat dan diukur.

**Nada:** kalimat pendek, kata kerja aktif, tanpa kata sifat yang tidak bisa
diukur. "383 titik mentah → 370 kamera unik setelah deduplikasi", bukan "sangat lengkap".
Bahasa Indonesia sebagai default; Inggris sebagai terjemahan penuh, bukan
afterthought.

---

## 5. Konsep desain — dua material

### 5.1 Kenapa konsep ini

Pemiliknya menghabiskan hari kerja di depan penganalisis spektrum: graticule,
trace, marker, readout numerik, waterfall. Dan malamnya menulis berita acara:
kertas, tinta, stempel, tanggal. Dua benda itu — **instrumen** dan **dossier** —
adalah kosakata visual yang otentik, bukan pinjaman dari tren.

Ini juga jawaban langsung atas masalah §1.1: materi privat tampil sebagai
dokumen tersensor, bukan sebagai kotak abu-abu "private repository".

### 5.2 Aturan material

| | **Field** | **Stock** |
|---|---|---|
| Latar | `#080A0B` (near-black, tint hijau netral) | `#F2EEE6` (kertas hangat) |
| Tinta | `#E6E4DE` | `#15181A` |
| Dipakai di | `/`, `/work`, `/lab`, `/colophon` | `/work/[slug]`, `/about` |
| Rasa | instrumen, presisi, gelap, bernapas | dokumen, tenang, terbaca lama |
| Aksen dekoratif | amber (sinyal) | amber (tinta stempel) |

> **REVISI 17 Des 2026 — arah kertas editorial.** Setelah lima referensi
> Inspora diukur (lihat `docs/P1c-PAPER.md`), seluruh situs memakai **Stock**
> (`data-surface="stock"` di `<html>`), aksen **biru sinyal `#0000FF`**
> (7,43:1 di atas kertas), dan `--ink-faint` naik ke `#5B635E` (5,35:1) karena
> label mono 11–12 px gagal AA dengan nilai lama. Field tetap ada di token dan
> bisa dihidupkan lagi per rute kalau arahnya berubah.

**Penting:** Field/Stock bukan dark/light mode. Material ditentukan oleh rute,
karena jenis kontennya berbeda. Satu-satunya toggle ada di halaman Stock
(untuk pembaca yang butuh latar gelap saat membaca panjang), disimpan di
cookie `surface=field`, dan **tidak** mengubah halaman Field.

### 5.3 Aturan aksen — pagar anti-pelangi

Empat aksen ada, masing-masing dengan satu pekerjaan. Tidak ada pengecualian.

| Aksen | Peran | Boleh dipakai untuk | Dilarang untuk |
|---|---|---|---|
| **Amber** `#F8D866` / `#7A5A0E` | Sinyal — satu-satunya aksen dekoratif | marker, garis sweep, stempel, penekanan | teks paragraf, tombol besar |
| **Peri** `#7F9CF5` / `#3C51A8` | Fungsional | tautan, fokus, item terpilih | dekorasi, heading |
| **Rose** `#F85D7F` / `#A32B45` | Semantik | stempel REDACTED, error, peringatan | apa pun yang bukan status |
| **Teal** `#6FD3C7` / `#0B5D50` | Status | titik "live", indikator sehat | teks isi |

Maksimal **satu** aksen dekoratif terlihat per layar. Jika sebuah bagian terasa
butuh dua, hierarki tipografinya yang salah.

### 5.4 Yang sengaja tidak dipakai (audit anti-slop)

Ini daftar komitmen, bukan preferensi. Setiap item punya alasan.

| Dilarang | Kenapa |
|---|---|
| Gradient ungu/biru di hero | Tanda tangan generatif AI; bukan identitas pemilik |
| Glassmorphism / backdrop-blur | Tidak ada sistem elevasi nyata di baliknya |
| Grid 3 kartu fitur dengan ikon di atas judul | Template SaaS; tidak memprioritaskan apa pun |
| Angka raksasa dekoratif tanpa satuan | Melawan prinsip provenance (§0) |
| Foto stok / ilustrasi SVG dekoratif | Menggantikan bukti dengan hiasan |
| Emoji di UI | Bukan bagian dari kosakata visual |
| Marquee logo klien | Tidak ada klien; akan jadi karangan |
| Kartu dengan garis aksen kiri | Dekorasi menyamar sebagai struktur |
| Hero 100vh di ponsel landscape | Memaksa scroll buta; lihat §11 |
| Animasi yang menunda interaksi | Motion hanya untuk menjelaskan perubahan state |

---

## 6. Arsitektur informasi

```
/                        Field  — instrumen: trace kontribusi + karya terpilih + telemetri
/en                      Field  — versi Inggris
/work                    Field  — indeks semua dossier, bisa difilter
/work/[slug]             Stock  — dossier (studi kasus), 7 bagian
/lab                     Field  — sistem yang benar-benar berjalan + eksperimen
/about                   Stock  — biografi panjang, linimasa, bahasa
/colophon                Field  — provenance: data, token, build, atribusi
```

**Aturan rute**
- `id` tanpa prefiks, `en` dengan prefiks. `x-default` → `id`.
- Negosiasi bahasa lewat middleware: `Accept-Language` + cookie `NEXT_LOCALE`.
  Crawler (UA dikenal) **tidak** di-redirect — hanya disajikan `id` dengan
  `hreflang` lengkap.
- Semua rute statis kecuali `/api/hit` (analytics, fase P5).
- `sitemap.xml` + `robots.txt` digenerate dari registry dossier.

---

## 7. Model konten & kontrak data

### 7.1 Sumber data

| Sumber | File | Sifat |
|---|---|---|
| GitHub | `data/github-snapshot.json` | committed, digenerate `scripts/snapshot-github.mjs` |
| Host/deploy | `data/hosts.json` → `data/domains.json` | registry manual → hasil probe `scripts/check-domains.mjs` |
| GitHub (cadangan lokal) | `data/private-inventory.local.json` | **gitignored**, salinan lokal metadata privat |
| Dossier | `content/dossiers.json` → MDX per slug | committed |
| Registry repo | diturunkan dari snapshot saat build | tidak manual |

**Kebijakan metadata (keputusan pemilik, 16 Des 2026):** nama + deskripsi repo
privat **boleh** tampil. Satu konstanta `INCLUDE_PRIVATE_METADATA` di generator
mengendalikan ini; `false` mengembalikan perilaku lama (nama ditahan) tanpa
perubahan lain. Repo kolaborator **hanya dihitung** — namanya tidak dipublikasikan
karena sebagian besar mengidentifikasi institusi (keputusan pemilik, 16 Des 2026).

Status host **selalu** hasil probe, bukan tulisan tangan. `data/domains.json`
membawa `generated_at`; UI menampilkan cap itu di samping setiap status.

### 7.2 Kontrak `github-snapshot.json` (schema 2)

```jsonc
{
  "schema": "github-snapshot/2",
  "generated_at": "2026-12-16",         // WAJIB tampil di UI
  "identity": { "login", "name", "bio", "location", "followers", ... },
  "totals": {
    "repos_reachable": 149, "owned": 138, "owned_private": 60,
    "owned_public": 78, "collaborator_repos": 11, "forks": 6,
    "stars_on_owned": 4, "first_repo": "2019-04-05"
  },
  "contributions_12mo": {
    "total": 1015, "commits_public": 463, "restricted_private": 529,
    "pull_requests": 1, "issues": 3,
    "series": [{ "d": "2025-12-14", "n": 0 }, ...]   // 368 hari
  },
  "languages": { "scope": "132 owned repos, excluding forks",
                 "total_bytes": 66573319, "by_language": { "Python": 24884002, ... } },
  "repos_public":       [{ "name", "private": false, "lang", "stars", "size_kb", "created", "pushed", "desc", "topics", "homepage" }],  // 78
  "repos_private":      [{ ...sama, "private": true }],   // 58 (60 dikurangi 2 yang dikecualikan)
  "excluded_from_public": { "count": 2, "rule": "…" },
  "repos_collaborator": "dihitung saja — nama tidak dipublikasikan (bisa mengidentifikasi tempat kerja)",
  "private_metadata_policy": "included — owner approved publishing private repo names (2026-12-16)"
}
```

### 7.3 Kontrak `domains.json`

```jsonc
{
  "schema": "domains/1",
  "generated_at": "2026-12-16",
  "method": "HTTPS GET via Node fetch, redirects followed, 12 s timeout; <title> from body",
  "summary": { "hosts_checked": 9, "reachable": 8, "showcase": 8,
               "apex": 1, "apex_broken": 1, "unresolved": 0 },
  "hosts": [{
    "host": "pdf.farzani.my.id", "app": "Secure PDF Utility Suite",
    "repo": "juanpradana/pdf-utility", "visibility": "showcase",  // showcase | apex
    "status": 200, "final_url": "https://pdf.farzani.my.id/",
    "title": "Secure PDF Utility Suite — …", "server": "cloudflare", "cf_ray": true, "ms": 252
  }]
}
```

Hanya ada dua bucket: `showcase` (ditautkan) dan `apex` (rumah portofolio itu
sendiri). Host yang tidak boleh tampil **tidak dicatat** di file ini (§16.5).

### 7.4 Kontrak dossier (`content/dossiers.json`)

```jsonc
{
  "slug": "prism-gate",
  "order": 10,
  "tier": "amber",                      // green | amber  (red tidak pernah jadi dossier)
  "domain": "embedded",                 // spectrum | embedded | web | quant | instrument
  "year": "2026",
  "title": { "id": "…", "en": "…" },
  "problem": { "id": "…", "en": "…" },  // satu kalimat, maks 120 karakter
  "outcome": { "id": "…", "en": "…" },  // satu angka + satuan, bukan kata sifat
  "stack": ["ESP32-S2", "MQTTS", "Fastify", "PostgreSQL 16", "React 19"],
  "metrics": [{ "label": {…}, "value": "…", "source": "…" }],
  "repo": "prism-gate",                 // nama repo boleh tampil (izin pemilik)
  "live": "prism.balmonlampung.cloud",  // harus cocok dengan data/domains.json, atau null
  "redaksi": "kredensial MQTT, topologi VLAN, IP LAN"  // wajib untuk tier amber
}
```

**Aturan tipe (ditegakkan TypeScript):**

```ts
type ReadoutProps = {
  value: string | number;
  source: string;      // wajib — "github-snapshot.json" / "domains.json" / "dossier:prism-gate"
  asOf?: string;       // wajib jika value numerik
};
```

`<Readout>` adalah satu-satunya komponen yang boleh merender angka statistik.
Build gagal (`tsc`) jika `source` kosong. Ini yang membuat G3 bisa diverifikasi,
bukan sekadar dijanjikan.

---

## 8. Design system

Token lengkap dan bisa dieksekusi ada di `design/tokens.css`. Angka di bawah
sudah dihitung, bukan diperkirakan.

### 8.1 Warna & kontras (terverifikasi WCAG)

**Field**

| Token | Nilai | Di `bg-050` | Di `bg-100` | Pemakaian |
|---|---|---|---|---|
| `--field-bg-000` | `#050606` | — | — | letterbox, tepi |
| `--field-bg-050` | `#080A0B` | — | — | kanvas |
| `--field-bg-100` | `#0F1416` | — | — | kartu |
| `--field-bg-200` | `#161D1F` | — | — | kartu hover |
| `--field-ink` | `#E6E4DE` | 15,60 | 14,59 | teks utama |
| `--field-ink-muted` | `#98A29C` | 7,54 | 7,05 | teks sekunder |
| `--field-ink-faint` | `#7D8782` | 5,35 | 5,00 | label mono, ≥ 12 px |
| `--field-border` | `#5E6A63` | 3,51 | 3,28 | border interaktif (≥ 3:1) |
| `--field-hairline` | `#1E272A` | — | — | garis dekoratif (bukan pembawa info) |

**Stock**

| Token | Nilai | Di `bg-050` | Di `bg-100` | Pemakaian |
|---|---|---|---|---|
| `--stock-bg-000` | `#FBF8F2` | — | — | kartu terangkat |
| `--stock-bg-050` | `#F2EEE6` | — | — | kanvas |
| `--stock-bg-100` | `#E8E3D8` | — | — | blok kutipan |
| `--stock-ink` | `#15181A` | 15,41 | 13,94 | teks utama |
| `--stock-ink-muted` | `#565E5A` | 5,77 | 5,22 | teks sekunder |
| `--stock-ink-faint` | `#6E7671` | 4,04 | 3,65 | **hanya** non-teks / ≥ 18,66 px bold |
| `--stock-border` | `#7C776B` | 3,85 | 3,49 | border interaktif |

**Aksen** (pasangan field/stock supaya kontras tetap sah di dua material)

| Nama | Field | Kontras | Stock | Kontras |
|---|---|---|---|---|
| amber | `#F8D866` | 14,18 | `#7A5A0E` | 5,51 |
| peri | `#7F9CF5` | 7,53 | `#3C51A8` | 6,18 |
| rose | `#F85D7F` | 6,48 | `#A32B45` | 6,07 |
| teal | `#6FD3C7` | 11,16 | `#0B5D50` | 6,73 |
| ok / warn / err | `#5FD68A` / `#F5B84D` / `#FF8A80` | 10,84 / 11,19 / 8,69 | `#12703A` / `#8A5200` / `#B3261E` | 5,33 / 5,52 / 5,65 |

Semua pasangan teks utama ≥ 7:1 (AAA). Semua border interaktif ≥ 3:1
(WCAG 1.4.11). `hairline` sengaja di bawah 3:1 dan karena itu **tidak boleh**
menjadi satu-satunya penanda keadaan apa pun.

### 8.2 Tipografi

Tiga keluarga, masing-masing satu pekerjaan. Semua tersedia di Google Fonts
(sudah diverifikasi 200 OK).

| Peran | Keluarga | Kenapa |
|---|---|---|
| Display + UI | **Archivo** (variabel, sumbu `wdth` 62–125, `wght` 400–700) | Bisa di-condense sampai 62% untuk headline besar — persis label instrumen |
| Data + label | **Geist Mono** | Readout numerik harus tabular dan tidak ambigu (0/O, 1/l) |
| Prosa dossier | **Instrument Serif** (roman + italic) | Memberi nada dokumen pada halaman Stock |

Skala fluid `clamp()` (min 360 px → maks 1600 px):

```
--text-display-1   clamp(2.500rem, 1.121rem + 6.13vw, 7.250rem)   /* 40 → 116 px */
--text-display-2   clamp(2.000rem, 1.274rem + 3.23vw, 4.500rem)   /* 32 →  72 px */
--text-h1          clamp(1.750rem, 1.315rem + 1.94vw, 3.250rem)   /* 28 →  52 px */
--text-h2          clamp(1.500rem, 1.246rem + 1.13vw, 2.375rem)   /* 24 →  38 px */
--text-h3          clamp(1.188rem, 1.060rem + 0.56vw, 1.625rem)   /* 19 →  26 px */
--text-body-lg     clamp(1.062rem, 1.008rem + 0.24vw, 1.250rem)   /* 17 →  20 px */
--text-body        clamp(0.969rem, 0.942rem + 0.12vw, 1.062rem)   /* 15,5 → 17 px */
--text-body-sm     clamp(0.875rem, 0.857rem + 0.08vw, 0.938rem)   /* 14 →  15 px */
--text-mono-label  clamp(0.688rem, 0.660rem + 0.12vw, 0.781rem)   /* 11 → 12,5 px */
--text-mono-data   clamp(0.750rem, 0.714rem + 0.16vw, 0.875rem)   /* 12 → 14 px */
```

Aturan:
- Display memakai `wdth` 72–84 dan `wght` 600–700. Body memakai `wdth` 100 `wght` 400.
- Semua angka memakai `font-variant-numeric: tabular-nums`.
- `letter-spacing` negatif hanya untuk display (`-0.02em` … `-0.03em`); body tetap 0.
- Maksimum 2 ukuran display per layar.
- `text-wrap: pretty` untuk prosa; `balance` untuk heading ≤ 4 baris.

### 8.3 Spasi, radius, elevasi

- Skala spasi basis 4: `4 8 12 16 20 24 32 40 48 64 80 96 128 160` (px).
- Ritme vertikal bagian: `clamp(64px, 9vw, 160px)`.
- Radius: `0` (Field — instrumen bersudut), `2px` (kartu Field), `3px` (Stock — kertas), `999px` hanya untuk titik status.
- Elevasi di Field: bukan bayangan, tapi **perubahan permukaan** (`bg-100` → `bg-200`) + hairline. Bayangan di latar gelap terlihat palsu.
- Elevasi di Stock: bayangan berlapis dua, ditint hangat — meniru tumpukan kertas:
  `0 1px 0 rgba(90,74,48,.10), 0 12px 24px -12px rgba(90,74,48,.22)`.

### 8.4 Motion

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--dur-instant` | 80 ms | feedback tekan |
| `--dur-fast` | 140 ms | hover, fokus, warna |
| `--dur-base` | 240 ms | buka/tutup panel, tab |
| `--dur-slow` | 420 ms | transisi rute, reveal |
| `--ease-out` | `cubic-bezier(.22,.61,.36,1)` | hampir semua |
| `--ease-inout` | `cubic-bezier(.65,0,.35,1)` | panel geser |
| `--ease-mech` | `cubic-bezier(.2,0,0,1)` | garis sweep, hinge |

Aturan keras:
1. Tidak ada animasi yang menunda aksi pengguna. Hover harus selesai < 160 ms.
2. Motion hanya menjelaskan perubahan state (masuk, keluar, terpilih).
3. `prefers-reduced-motion: reduce` → semua durasi `1ms`, trace statis, tanpa parallax.
4. Tidak ada `scroll-jacking`. IntersectionObserver hanya untuk menandai bagian aktif.
5. Parallax maksimum 24 px, dan hanya pada elemen non-teks.

---

## 9. Spesifikasi per bagian

### 9.1 Beranda — Field (`/`)

**Tujuan:** P1 paham domain + skala dalam 30 detik.

**Isi, berurutan:**

| # | Blok | Isi | Angka (dari snapshot) |
|---|---|---|---|---|
| — | Masthead | Nama pendek, tiga domain, toggle ID/EN, tombol ⌘K, titik status | — |
| 01 | Hero | Nama besar (Archivo condensed), satu kalimat, trace kontribusi | 368 titik data |
| 02 | Readout strip | 4 angka kunci, mono, dengan sumber | 1.015 · 138 · 24 · 60 privat |
| 03 | Karya terpilih | 6 unggulan (dari 14), tiap: nomor, domain, judul, masalah, hasil, stack, status host | — |
| 04 | Matriks kapabilitas | 4 domain × 3 kapabilitas, tiap baris punya tautan bukti | — |
| 05 | Telemetri | Waterfall 53×7 kontribusi + distribusi bahasa (byte nyata) | 62,7 MiB |
| 06 | Instrumen live | 10 sistem showcase berjalan, URL + status + `domains.json` | 200 OK |
| 07 | Kontak | Email (copy-to-clipboard), LinkedIn, GitHub | — |

**Wireframe — desktop ≥ 1280 px**

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ ◉ Farzani Ryuga B.A.      spectrum · embedded · data     ID/EN  ⌘K  ●        │
├──┬───────────────────────────────────────────────────────────────────────────┤
│01│                                                                           │
│  │  FARZANI                                                                  │
│02│  RYUGA B.A.          ← Archivo wdth 72, clamp 40→116px                    │
│  │  ───────────────────────────────────────────────────────────              │
│03│  Insinyur spektrum frekuensi. Menulis perangkat lunak yang                │
│  │  menjalankannya.                                                          │
│  │                                                                           │
│  │  ···············╱╲·····╱╲╱╲···········╱╲·····  ← trace 368 hari (SVG)     │
│  │  2025-12        2026-03        2026-06     2026-12    marker: +7          │
│  │                                                                           │
│04│  1.015         138          24          60                                │
│  │  kontribusi    repo         bahasa      privat                            │
│  │  └ snapshot 2026-12-16 ─────────────────────────                          │
├──┤                                                                           │
│05│  KARYA TERPILIH                                 6 unggulan → 14           │
│  │  ┌───────────────────────┬───────────────────────┬───────────────────────┐│
│  │  │ 01 · embedded         │ 02 · spectrum         │ 03 · web              ││
│  │  │ PRISM GATE            │ KUALA-LA              │ Bandar Lampung CCTV   ││
│  │  │ Kontrol akses pintu…  │ QoS GIS 15 kab…       │ 370 kamera, satu dash ││
│  │  │ 0 kredensial di fw    │ 15 kab/kota, MVT      │ 383→370 kamera unik   ││
│  │  │ [REDACTED]            │ [REDACTED]            │ ● PUBLIC              ││
│  │  └───────────────────────┴───────────────────────┴───────────────────────┘│
├──┤                                                                           │
│07│  TELEMETRI                                 sumber: snapshot 2026-12-16    │
│  │  ░░▓█░░▓░░░█▓░░░  ← 53 minggu × 7 hari, intensitas = kontribusi/hari      │
│  │  Python ████████████████████ 37,8%   C ██████████████████ 35,9%           │
│  │  TypeScript ███ 6,4%   HTML ██ 5,0%   JavaScript █ 3,3%                   │
└──┴───────────────────────────────────────────────────────────────────────────┘
   ↑ rail kanan 01–07 (≥1280 px), menandai bagian aktif saat scroll
```

**Wireframe — tablet 768–1023 px**

```
┌────────────────────────────────────────────┐
│ Farzani Ryuga B.A.        ID/EN   ⌘K   ●   │
├────────────────────────────────────────────┤
│  FARZANI RYUGA B.A.        ← wdth 76, 56px │
│  Insinyur spektrum frekuensi…              │
│  ·········╱╲···╱╲╱╲·········╱╲············ │
│  1.015     138      24     60 privat       │
├────────────────────────────────────────────┤
│  KARYA TERPILIH         6 unggulan → 14    │
│  ┌─────────────────┬─────────────────┐     │
│  │ 01 embedded     │ 02 spectrum     │     │
│  │ PRISM GATE      │ KUALA-LA        │     │
│  └─────────────────┴─────────────────┘     │
│  ┌─────────────────┬─────────────────┐     │
│  │ 03 web          │ 04 quant        │     │
│  └─────────────────┴─────────────────┘     │
└────────────────────────────────────────────┘
```

**Wireframe — ponsel ≤ 479 px**

```
┌───────────────────────────┐
│ Farzani R.B.A.  ID/EN ⌘K  │
├───────────────────────────┤
│ FARZANI                   │
│ RYUGA B.A.                │
│ Insinyur spektrum…        │
│ ····╱╲··╱╲╱╲···╱╲········ │
│                           │
│ 1.015  138  24  60        │
│ kontr repo bhsa privat    │
├───────────────────────────┤
│ KARYA TERPILIH            │
│ ┌───────────────────────┐ │
│ │ 01 · embedded         │ │
│ │ PRISM GATE            │ │
│ │ Kontrol akses pintu…  │ │
│ │ 0 kredensial di fw    │ │
│ │ [REDACTED]            │ │
│ └───────────────────────┘ │
│ ┌───────────────────────┐ │
│ │ 02 · spectrum         │ │
│ │ KUALA-LA              │ │
│ └───────────────────────┘ │
└───────────────────────────┘
```

**Trace kontribusi — spesifikasi**
- SVG path dari 368 titik (`contributions_12mo.series`), bukan gambar.
- Tinggi 88–176 px tergantung viewport; baseline + graticule bulanan (garis hairline).
- Interaksi: pointer menggerakkan **marker** (garis amber 1 px) → readout mono
  menampilkan `2026-12-16 · 7 kontribusi`. Di sentuh: drag. Keyboard: ←/→ per hari,
  Home/End.
- `aria-label` pada `<figure>`: ringkasan tekstual ("368 hari, 1.015 kontribusi,
  puncak 53 dalam sehari").
- Tanpa animasi gambar garis di layar `reduce-motion`; kalau tidak, 900 ms `strokeDashoffset`.

**Keadaan yang wajib ada:** default, hover, fokus keyboard, data kosong
(snapshot tidak ditemukan → tampilkan kalimat, bukan grafik kosong), `reduce-motion`.

### 9.2 Indeks karya (`/work`)

- Grid dossier, **dapat difilter**: domain (5), tahun, tier (green/amber).
- Filter = tombol chip mono, state di URL (`?domain=embedded&tier=amber`) supaya
  bisa dibagikan dan di-back. Tanpa JS → tetap tampil semua, filter disembunyikan.
- Urutan default: `order` manual, bukan tanggal. Pemilik menentukan urutan naratif.
- Hitungan hasil hidup di samping filter: `14 dari 14 dossier`.
- Kosong: "Tidak ada dossier yang cocok. [reset filter]" — bukan halaman kosong.
- Setiap kartu: nomor, domain, judul, masalah 1 baris, hasil 1 angka, stack (maks 4),
  indikator tier, dan status host dari `domains.json` (`● 200` / `—`).

### 9.3 Dossier (`/work/[slug]`) — Stock

Halaman baca. Tujuh bagian, urutan tetap:

| # | Bagian | Isi wajib |
|---|---|---|
| 01 | **Brief** | Masalah, siapa yang terdampak, batasan (waktu, regulasi, perangkat) |
| 02 | **Batasan & keputusan** | Tabel: keputusan → alternatif yang ditolak → alasan |
| 03 | **Arsitektur** | Diagram (SVG/Mermaid, dirender statis) + legenda teks |
| 04 | **Yang saya bangun** | Daftar kemampuan konkret, bukan daftar teknologi |
| 05 | **Hasil terukur** | Tabel angka + sumber + cara ukur |
| 06 | **Artefak** | 0–4 tangkapan layar; jika redacted → plat "REDACTED" bermotif |
| 07 | **Retrospektif** | "Yang akan saya ubah" — minimal 2 butir, jujur |

**Wireframe — desktop**

```
┌────────────────────────────────────────┬───────────────────────────┐
│ ← Semua karya      PRISM GATE                ID/EN ⌘K              │
├────────────────────────────────────────┼───────────────────────────┤
│ embedded · 2026                        │ ISI                       │
│ PRISM GATE                             │ 01 Brief                  │
│ Smart access OS v2                     │ 02 Batasan                │
│ ──────────────────────────────         │ 03 Arsitektur             │
│                                        │ 04 Yang dibangun          │
│ ESP32-S2 → MQTTS → Fastify →           │ 05 Hasil                  │
│ PostgreSQL → React 19                  │ 06 Artefak                │
│ Kredensial lahir dari dashboard        │ 07 Retrospektif           │
│                                        │ ────────────              │
│ ┌──────────────────────────┐           │ Peran                     │
│ │  [ diagram arsitektur ]  │           │ Desain + implementasi     │
│ └──────────────────────────┘           │ Durasi 8 minggu           │
│                                        │ [REDACTED]                │
│ 01 · BRIEF                             │                           │
│ Pintu laboratorium dikelola            │ (sticky, 240px)           │
└────────────────────────────────────────┴───────────────────────────┘
```

**Aturan tipografi Stock:** lebar baris 62–72 karakter; `Instrument Serif` 19–21 px
untuk prosa; Geist Mono untuk tabel hasil; Archivo untuk heading. Kutipan penting
dalam blok `stock-bg-100` dengan garis amber 2 px di kiri (satu-satunya tempat
garis aksen diizinkan, karena di sini ia memisahkan kutipan dari prosa).

**Print:** `@media print` mengubah dossier jadi dokumen A4 bersih: rail kanan
hilang, meta jadi tabel di atas, tautan ditulis eksplisit, plat redacted tetap
tampil. Ini penting untuk P3 yang suka mencetak.

### 9.4 Lab (`/lab`)

Bukan galeri. Sumber datanya `data/domains.json` (hasil probe), bukan tulisan tangan.

- **Berjalan — 8 showcase** (§18.1): kartu dengan nama, satu kalimat fungsi,
  URL, status `200`, dan cap waktu probe. Urutan: yang paling relevan dengan
  kemampuan pemilik lebih dulu (KUALA, PRISM GATE, SIMPONI, CCTV, PDF …).
- **Catatan cakupan:** satu baris mono — `8 sistem · 200 OK · diperiksa
  2026-12-16 · probe ulang: node scripts/check-domains.mjs`.
- **Eksperimen:** proyek menarik yang belum produksi, label jelas "eksperimen".
  Tidak ada klaim produksi di sini.
- **Mati:** tidak ditampilkan sebagai kartu; disebut di kolofon (2 host 404 + 1 DNS-only,
  plus zona `farzani.space` yang NXDOMAIN) sebagai bagian kejujuran data.

### 9.5 Tentang (`/about`) — Stock

Biografi panjang dalam 5 bagian: asal & pendidikan → bidang kerja (spektrum,
embedded, sistem data) → dua jalur (spektrum vs quant) → cara kerja → yang sedang
dipelajari. **Tanpa** nama institusi, unit, jabatan, atau pangkat. <!-- privacy-ok -->
Linimasa vertikal dengan tahun dari data repo (2019, 2021, 2022, 2023, 2024,
2025, 2026 — semuanya nyata dari `created` repo). Bilingual: dua kolom penuh,
bukan ringkasan.

### 9.6 Kolofon (`/colophon`) — Field

Halaman kejujuran teknis:
- Sumber data + `generated_at` + perintah regenerate
- Daftar token desain + tautan ke `design/tokens.css`
- Font + lisensi (OFL) + substitusi
- Keputusan yang ditolak (ringkasan §5.4)
- Cara build & deploy
- Atribusi referensi desain (§22)

Halaman ini yang membedakan portofolio engineer dari portofolio desainer.

---

## 10. Model interaksi

### 10.1 Navigasi

**≥ 1280 px:** masthead tipis (56 px) + rail indeks vertikal kanan (01–07) pada
beranda, muncul ≥ 1280 px. Rail menandai bagian aktif lewat IntersectionObserver;
klik = lompat. Rail bukan navigasi utama — masthead tetap otoritatif.

**< 1024 px:** masthead saja. Menu = sheet penuh layar (bukan drawer samping),
judul besar berurutan, nomor, dan pengalih bahasa. Fokus terjebak di dalam,
Esc menutup, tombol tutup 44×44 px.

### 10.2 Command palette (⌘K / Ctrl-K)

- Membuka dari mana saja. Fuzzy search atas: rute, 14 dossier, repo (publik + privat, maks 20
  hasil), dan 10 host showcase dari `domains.json`.
- Setiap hasil mono: `tipe · judul · konteks`.
- Panah atas/bawah, Enter, Esc. Fokus kembali ke pemicu saat ditutup.
- `aria-modal`, `role="dialog"`, hasil diumumkan lewat `aria-live="polite"`.
- Ini fitur engineer-native dan sekaligus bukti kecepatan navigasi.

### 10.3 Papan ketik

| Tombol | Aksi |
|---|---|
| `Tab` / `Shift+Tab` | urutan fokus logis, selalu terlihat (`:focus-visible`, ring 2 px amber) |
| `⌘K` / `Ctrl+K` | palette |
| `←/→` pada trace | geser marker per hari |
| `Home` / `End` | awal/akhir trace |
| `Esc` | tutup sheet / palette |
| `g h` / `g w` / `g a` | beranda / karya / tentang (bila terdaftar) |

### 10.4 Keadaan wajib per komponen interaktif

default · hover · focus-visible · active · disabled · loading · empty · error.
Tidak ada komponen yang boleh dikirim tanpa `focus-visible` yang terlihat.

---

## 11. Matriks viewport & perilaku responsif

Sembilan tingkat. Bukan "mobile/desktop" — layar TV dinding CCTV itu nyata
bagi pemiliknya, dan 320 px juga.

| Tier | Lebar | Kolom | Perubahan kunci |
|---|---|---|---|
| **XS** | 320–479 | 4 | Hanya 1 kolom. Trace 88 px. Readout 2×2. Rail hilang. `wdth` display 78–84. Readout strip dipisah label 2 baris. |
| **SM** | 480–639 | 4 | Sama seperti XS, tapi readout 4×1 bila muat (≥ 520 px). Kartu dossier mulai menampilkan stack. |
| **MD** | 640–767 | 8 | Kartu 2 kolom. Trace 112 px. |
| **LG** | 768–1023 | 8 | Kartu 2 kolom, masthead penuh. Dossier: rail kanan jadi daftar isi horizontal di atas. |
| **XL** | 1024–1279 | 12 | Kartu 3 kolom. Rail vertikal beranda muncul. Margin halaman 32 px. |
| **2XL** | 1280–1535 | 12 | Konten maks 1240 px. Rail kanan aktif. |
| **3XL** | 1536–1919 | 12 | Konten maks 1360 px. Gutter 32 px. |
| **4XL** | 1920–2559 | 12 | Konten maks 1520 px. Tipografi naik satu step (bukan skala linear). |
| **5XL** | ≥ 2560 | 12 | Konten dikunci 1520 px, sisa jadi ruang napas simetris. Tidak ada peregangan. |

**Aturan lintas-tier**

1. **Landscape pendek** (`max-height: 500px`): hero tidak boleh `100dvh`;
   tinggi = `auto`, trace 72 px, masthead jadi 44 px.
2. **`hover: none` / `pointer: coarse`**: semua affordance hover punya padanan
   statis yang selalu terlihat (chevron, garis bawah, atau label). Target sentuh ≥ 44×44 px,
   jarak antar target ≥ 8 px.
3. **`prefers-reduced-motion`**: dihormati di level token, bukan per komponen.
4. **Zoom 200%** pada 1280 px: harus reflow ke 640 CSS px tanpa scroll horizontal
   (WCAG 1.4.10). Diuji di matriks QA.
5. **Container queries** untuk kartu dossier: kartu beradaptasi pada lebar
   kontainer, bukan viewport, supaya bisa dipakai di beranda, indeks, dan "terkait".
6. **Foldable / layar terlipat**: tidak ada layout yang berasumsi satu bidang;
   semua grid memakai `minmax(0, 1fr)` agar tidak meluap.
7. **Print** (khusus Stock): lihat §9.3.

---

## 12. Aksesibilitas — target WCAG 2.2 AA

| Kriteria | Implementasi konkret |
|---|---|
| 1.4.3 Kontras | Semua teks ≥ 4,5:1; body utama ≥ 7:1 (§8.1) |
| 1.4.11 Non-teks | Border input/tombol ≥ 3:1; hairline tidak pernah satu-satunya penanda |
| 1.4.4 Resize | `rem` di seluruh skala tipe; uji 200% |
| 1.4.10 Reflow | Tanpa scroll horizontal pada 320 px |
| 2.1.1 Keyboard | Semua fungsi bisa dicapai; tidak ada `tabindex` positif |
| 2.4.7 Fokus terlihat | Ring 2 px amber + offset 2 px, kontras ≥ 3:1 terhadap dua latar |
| 2.5.8 Target | ≥ 24×24 px (praktik: 44×44 px untuk aksi utama) |
| 3.2.3 Konsisten | Nav & istilah identik antar halaman |
| 3.3.2 Label | Setiap kontrol punya label programatis |
| 4.1.2 Nama/peran | `aria-current` untuk rute aktif; `aria-pressed` untuk chip filter |
| 2.3.3 Motion | `prefers-reduced-motion` menonaktifkan semua non-esensial |

Tambahan: `lang` benar per rute (`id`/`en`); teks Inggris di halaman Indonesia
dibungkus `lang="en"`. Skip-link ke `<main>`. Trace punya alternatif tekstual.
Tidak ada `aria-live` agresif; hanya untuk palette dan hasil filter.

---

## 13. Anggaran performa

| Aset | Anggaran |
|---|---|
| JS `/` (gzip) | ≤ 120 KB |
| JS `/work/[slug]` | ≤ 180 KB |
| CSS | ≤ 24 KB gzip |
| Font woff2 (3 keluarga, subset latin + latin-ext, `woff2` saja) | ≤ 160 KB |
| Gambar beranda | 0 byte (beranda 100% tipografi + SVG inline) |
| Gambar dossier | AVIF, `loading="lazy"`, `decoding="async"`, ≤ 220 KB/berkas, `width`/`height` wajib |
| LCP element | teks display (bukan gambar) — dijaga dengan preload font hanya untuk Archivo subset latin |
| CLS | < 0,02 — semua gambar & embed punya dimensi eksplisit |

**Strategi:** beranda tidak memakai satu pun foto. Ini keputusan sadar: situs
jadi cepat, dan tidak bergantung pada aset yang belum ada (§19).

Font: `font-display: swap`, `size-adjust` pada fallback untuk menekan CLS.
Hanya Archivo latin yang di-preload. Geist Mono dan Instrument Serif dimuat
saat dibutuhkan (`preload` dimatikan).

---

## 14. Internasionalisasi

- Bahasa: `id` (default, tanpa prefiks) dan `en` (`/en/...`).
- Konten diterjemahkan **penuh**, bukan diringkas. Dossier punya dua versi MDX.
- Negosiasi: cookie `NEXT_LOCALE` → `Accept-Language` → `id`. Crawler tidak di-redirect.
- `hreflang` dua arah + `x-default` di setiap halaman.
- Toggle bahasa mempertahankan rute saat ini, bukan kembali ke beranda.
- Tanggal: `Intl.DateTimeFormat` dengan locale aktif. Angka: `id-ID` memakai
  koma desimal (`37,8%`) — jangan pernah hardcode string persen.
- Istilah teknis yang tidak diterjemahkan (MQTTS, PostGIS, OLS) dibiarkan.

---

## 15. SEO & metadata

- `<title>` pola: `PRISM GATE — embedded — Farzani Ryuga B.A.`
- Meta description per dossier, dari `problem` (maks 155 karakter).
- OG image digenerate saat build (`next/og`): latar Field, nama, judul dossier,
  satu angka hasil. Tidak ada OG image generik.
- `JSON-LD`: `Person` di beranda, `Article`/`TechArticle` di dossier, `BreadcrumbList` di `/work`.
- `sitemap.xml` dari registry; `robots.txt` mengizinkan semua kecuali `/api/`.
- Kanonik absolut per locale.
- Tidak ada `noindex` (kecuali halaman error).

---

## 16. Privasi, disclosure, & risiko kredibilitas

**Aturan pemilik (16 Des 2026):**

1. **Jangan memuat tempat kerja, unit kerja, jabatan, atau pangkat.** Yang boleh <!-- privacy-ok -->
   hanya *bidang kerja*: spektrum frekuensi radio, embedded/IoT, sistem data & GIS,
   riset kuantitatif. Tidak ada nama instansi, nama unit, nama jabatan, atau <!-- privacy-ok -->
   singkatan institusi di situs maupun repo ini.
2. **Host yang diizinkan hanya 9** (§18.1): apex + 8 showcase. Semua layanan
   operasional lain sudah dihapus dari repo ini — bukan ditandai `internal`,
   benar-benar tidak ada.
3. **Tiga belas dossier** sudah ditetapkan (§16.2). Beberapa proyek pindah ke
   arsip karena belum selesai (§16.4). Empat host/proyek dikeluarkan total.

### 16.1 Tier konten

| Tier | Arti | Tampil sebagai |
|---|---|---|
| **Green** | Publik, tidak sensitif | Dossier penuh + tautan repo + tangkapan layar |
| **Amber** | Privat, isinya bisa diceritakan tanpa data nyata | Dossier + nama repo + arsitektur + hasil; tangkapan layar hanya setelah lolos §16.3 |
| **Arsip** | Ada di repo, belum/tidak dipamerkan sebagai karya | Disebut di daftar arsip; tetap dihitung di statistik |
| **Keluar** | Tidak disebut sama sekali | — |

### 16.2 Dossier (14)

| Tier | Proyek | Catatan |
|---|---|---|
| Amber | `prism-gate` + `PRISM_Node` | arsitektur boleh; kredensial MQTT & topologi internal tidak |
| Amber | `KUALA-LA` | metode (MVT, PostGIS, agent deterministik) boleh; data wilayah tidak |
| Amber | `SIMPONI` | arsitektur + alur dokumen; tangkapan layar hanya versi demo |
| Amber | `rf-controller-suite` | kapabilitas boleh diceritakan penuh |
| Green | `bandarlampung-view` | publik, live |
| Green | `btc-cycle-radar` | publik, live |
| Green | `email-receive` | publik, live |
| Green | `pdf-utility` | publik, live |
| Green | `3d-btc` | publik, live |
| Green | `pdf-sign` | publik |
| Green | `spa-web` | publik — okupansi spektrum SA124B (ITU-R) |
| Green | `dbm-converter` | publik — PWA S-Meter |
| Green | `FINTRA` | publik — bot Telegram finance tracker |\n| Green | `rol-identifikasi-helper` | ekstensi browser identifikasi spektrum |

### 16.3 Checklist redaksi tangkapan layar

Semua harus ya sebelum sebuah tangkapan layar masuk:

- [ ] Tidak ada NIK / NPWP / nomor sertifikat / nomor izin nyata
- [ ] Tidak ada nama orang atau badan usaha nyata
- [ ] Tidak ada koordinat presisi atau alamat nyata
- [ ] Tidak ada token, API key, cookie, atau header otorisasi
- [ ] Tidak ada endpoint internal, nama host, atau IP LAN
- [ ] Tidak ada nomor surat / nomor berita acara nyata
- [ ] Tidak ada nama instansi, unit, atau posisi (lihat `privacy-terms.local.json`)
- [ ] Data yang tampil adalah data demo/fiktif
- [ ] Sudah ditinjau pemilik sebelum commit

Jika satu butir tidak terpenuhi: **tidak dipublikasikan**. Default aman untuk
sistem operasional adalah **diagram arsitektur**, bukan tangkapan layar.

### 16.4 Pindah ke arsip — belum selesai

Empat proyek yang pemilik nilai belum selesai: **tidak** jadi dossier, **tidak**
dipamerkan sebagai karya, hanya masuk daftar arsip (tetap dihitung di statistik
repo).

| Proyek | Kenapa di arsip |
|---|---|
| `zanTV` | belum selesai |
| `RF-Spectrum-Analyzer-Dashboard` | belum selesai |
| `MarketPulse` | belum selesai |
| `wedding-invitation-platform` | belum selesai (host Vercel-nya juga dikeluarkan) |

### 16.5 Dikeluarkan total

Tidak boleh muncul di situs maupun repo ini:

| Yang keluar | Alasan |
|---|---|
| 1 proyek hasil reverse engineering (+ host-nya) | pemilik tidak ingin dipamerkan |
| `wedding-invitation-platform` (+ host demo Vercel) | belum selesai; hosting diminta keluar |
| **8 layanan operasional** (host tidak dicatat di repo ini) | diminta keluar oleh pemilik; nama host sengaja tidak disimpan di sini |
| 1 host kolaborator (repo Next.js, 0 commit pemilik) | bukan karya pemilik |
| 2 host Vercel yang sudah 404 | mati |
| 6 proyek etika/ToS/kredensial (nama tidak dicatat di sini) | otomasi presensi, bypass captcha, generator akun, sinkronisasi token orang lain, farming klaim |

Nama host yang dikeluarkan **tidak** dicatat di dokumen ini maupun di
`data/hosts.json`.

> **Catatan historis, penting sebelum repo ini dibuka publik.** Commit
> `a5366e9` dan `8588949` di riwayat git masih memuat daftar host lama.
> Sebelum remote dipasang, pilih satu: (a) biarkan repo tetap privat, atau
> (b) mulai riwayat baru (`git checkout --orphan` + commit tunggal) supaya
> riwayat publik tidak memuatnya. Ini keputusan pemilik — lihat R14.

### 16.6 RISFRI — dikeluarkan (keputusan pemilik, 16 Des 2026)

RISFRI **tidak ditampilkan** — bukan dossier, bukan arsip, bukan bagian statistik
situs. Pemilik memutuskan drop setelah dicek bahwa tidak ada repo RISFRI
berbahasa JS di akunnya (yang ada semuanya Laravel/Blade; repo Next.js terkait
dimiliki kolaborator dengan 0 commit pemilik).

- Host-nya sudah tidak ada di `data/hosts.json` (§18.1).
- Repo-nya tetap ada di GitHub — hanya tidak dipakai di portofolio ini.
- Jangan dihidupkan lagi tanpa keputusan baru dari pemilik.

### 16.7 Aturan teknis

- `data/hosts.json` hanya memuat 9 host yang diizinkan; `scripts/check-domains.mjs`
  memprobe ulang dan merekonsiliasi angka.
- Snapshot memuat `repos_private` karena pemilik mengizinkannya; balik
  `INCLUDE_PRIVATE_METADATA = false` untuk menahan lagi.
- Repo kolaborator: **hanya dihitung**. Nama, deskripsi, dan pemiliknya tidak ditulis.
- Dossier Amber wajib punya baris `redaksi:` yang menyebut apa yang dihilangkan.
- **Atribusi diverifikasi**: sebuah host hanya boleh masuk `showcase` bila
  `juanpradana` adalah owner repo atau punya ≥ 1 commit di sana
  (`gh api repos/<repo>/commits?author=juanpradana`).
- Tidak ada analytics pihak ketiga. Jika ada, self-hosted dan tanpa cookie (P5).

---

## 17. Arsitektur teknis

```
portofolio/
├─ app/
│  ├─ [locale]/
│  │  ├─ layout.tsx              # material resolver (Field/Stock)
│  │  ├─ page.tsx                # beranda
│  │  ├─ work/page.tsx           # indeks + filter
│  │  ├─ work/[slug]/page.tsx    # dossier (Stock)
│  │  ├─ lab/page.tsx
│  │  ├─ about/page.tsx
│  │  └─ colophon/page.tsx
│  ├─ api/hit/route.ts           # P5
│  ├─ sitemap.ts · robots.ts · opengraph-image.tsx
├─ components/
│  ├─ readout.tsx                # angka wajib bersumber (tipe memaksa)
│  ├─ trace.tsx                  # SVG kontribusi + marker
│  ├─ waterfall.tsx              # 53×7
│  ├─ dossier-card.tsx
│  ├─ command-palette.tsx
│  ├─ masthead.tsx · rail.tsx · sheet-menu.tsx
│  └─ stamp.tsx                  # REDACTED / PUBLIC
├─ content/dossiers/*.{id,en}.mdx
├─ data/github-snapshot.json      # schema 2 — repos_public + repos_private + collaborator
├─ data/hosts.json                # registry manual host → repo (9 entri)
├─ data/domains.json              # hasil probe check-domains.mjs
├─ design/tokens.css
├─ scripts/snapshot-github.mjs
├─ scripts/check-domains.mjs
└─ next.config.ts · tsconfig.json
```

**Keputusan stack**

| Keputusan | Alternatif ditolak | Alasan |
|---|---|---|
| Next.js App Router | Astro, Vite SPA | Butuh RSC untuk membaca snapshot saat build, ISR untuk data live, dan OG image dinamis. Astro akan butuh dua sistem; Vite mengorbankan SEO. |
| Tailwind v4 + token CSS | CSS-in-JS, vanilla CSS | Token di `tokens.css` adalah sumber kebenaran; Tailwind hanya memetakannya. Bisa dicabut tanpa menulis ulang desain. |
| Motion (bukan GSAP) | GSAP, anime.js | Cukup untuk kebutuhan; API deklaratif; `useReducedMotion` bawaan; ukuran lebih kecil. |
| SVG trace, bukan canvas/WebGL | three.js, canvas 2D | 368 titik; SVG = tajam, bisa diakses, bisa di-print, 0 dependency. |
| Data snapshot committed | fetch runtime | Build deterministik, tanpa token di CI, tanpa rate limit, tanpa kegagalan jaringan. |
| MDX per dossier | CMS | Satu penulis; git sudah jadi CMS-nya. |

**Versi yang dipin (registry npm, 16 Des 2026):** `next@16.5.2`, `react@19.3.1`,
`typescript@7.0.2`, `tailwindcss@4.3.5`, `motion@15.0.3`.
> Keputusan pemilik 16 Des 2026: **pakai 16.5.2** (bukan 15.x). App Router sama,
> jadi tidak ada bagian PRD ini yang berubah.

---

## 18. Deployment & host

### 18.1 Host yang diizinkan — 9 (diprobe 16 Des 2026)

Semua dari `data/hosts.json`, diverifikasi ulang `node scripts/check-domains.mjs`
(HTTPS GET, redirect diikuti, timeout 12 s). **8 showcase 200 OK + 1 apex 503.**

| Host | Status | Aplikasi | Repo |
|---|---|---|---|
| `farzani.my.id` (apex) | 503 → **target deploy** | halaman maintenance default proxy | — |
| `pdf.farzani.my.id` | 200 | Secure PDF Utility Suite | `pdf-utility` |
| `btc.farzani.my.id` | 200 | BTC/USDT 3D Order Flow | `3d-btc` |
| `4btc.farzani.my.id` | 200 | BTC Cycle Radar | `btc-cycle-radar` |
| `bdlcctv.farzani.my.id` | 200 | CCTV Bandar Lampung | `bandarlampung-view` |
| `remail.farzani.my.id` | 200 | remail — email-receive + webmail | `email-receive` |
| `kuala.balmonlampung.cloud` | 200 | KUALA — Kualitas Layanan Infrastruktur Digital | `KUALA-LA` |
| `prism.balmonlampung.cloud` | 200 | PRISM GATE — Smart Access OS | `prism-gate` |
| `simponi.balmonlampung.cloud` | 200 | SIMPONI — Sistem Monitoring dan Penertiban | `SIMPONI` |

**Yang tidak dilacak lagi.** Semua layanan operasional lain, satu host kolaborator,
dua host Vercel yang mati, dan satu relay email sudah dihapus dari `data/hosts.json`
atas permintaan pemilik (16 Des 2026). Repo ini tidak menyimpan namanya (§16.5).

### 18.2 Aturan tampilan host

| `visibility` | Di situs |
|---|---|
| `showcase` (8) | Kartu dengan URL, judul, satu kalimat fungsi, status + cap waktu |
| `apex` (1) | Bukan kartu — ini rumah portofolio itu sendiri |

Tidak ada bucket `internal` lagi: yang tidak boleh tampil, tidak dicatat.

**URL tiga host tetap ditampilkan apa adanya** (keputusan pemilik, 16 Des 2026):
`kuala.`, `prism.`, `simponi.` memakai domain yang ada sekarang. Pemilik sudah
menimbang bahwa domain itu mengandung identitas institusi dan tetap
mengizinkannya — jadi ini bukan pelanggaran aturan §16, melainkan pengecualian
yang disengaja dan dicatat. Yang tetap dilarang adalah **isi** halaman (NIK,
kredensial, koordinat, nama orang) dan **identitas institusi/posisi** dalam
teks situs.

### 18.3 Deploy situs ini

- **Target:** Docker multi-stage → `node:22-alpine`, output `standalone`.
- **Port kontainer:** 3007.
- **Proxy:** `web-proxy` (`/home/ubuntu/web-proxy`) yang sudah memegang 80/443.
  Vhost baru `nginx/conf.d/farzani.my.id.conf` → `host.docker.internal:3007`.
  Pola ini sudah terbukti untuk pdf (3001), btc (3857), bdlcctv (3447).
- **Hostname:** **apex `farzani.my.id`** (keputusan pemilik, 16 Des 2026). Apex
  sekarang menyajikan 503 `maintenance.html` dari default server proxy — cukup
  tambah vhost apex dan keluarkan dari blok 503. `www.farzani.my.id` belum
  resolve → 301 ke apex di vhost yang sama. Subdomain `porto.`/`me.`/`juan.`
  tetap 522 dan **tidak dipakai**.
- **Cache:** `/_next/static` = `immutable, max-age=31536000`;
  HTML = `s-maxage=3600, stale-while-revalidate`.
- **Healthcheck:** `GET /` → 200.
- **Build CI:** `npm ci && npm run build && npm run check` (typecheck + lint +
  axe smoke). Gagal pada angka tanpa sumber.

---

## 19. Kebutuhan aset dari pemilik

Beranda tetap 100% tipografi + data (tanpa foto). Yang butuh aset: dossier dan
`/about`. Pemilik sudah menyatakan siap melengkapi tangkapan layar.

### 19.1 Permintaan tangkapan layar

Ambil **1440×900** desktop dan **390×844** mobile bila responsif; simpan PNG asli
(jangan di-resize). Semua wajib lolos checklist §16.3.

| # | Dossier | Yang dibidik | Jumlah |
|---|---|---|---|
| S1 | `bandarlampung-view` | peta + grid multi-stream, panel filter kamera | 2–3 |
| S2 | `btc-cycle-radar` | dashboard indikator utama, heatmap likuiditas | 2 |
| S3 | `pdf-utility` | halaman alat utama (drop zone + hasil) | 1–2 |
| S4 | `3d-btc` | hero 3D order flow | 1 |
| S5 | `email-receive` | webmail + status admin | 1–2 |
| S6 | `prism-gate` | dashboard audit + modal kredensial (**tanpa token**) | 1–2 |
| S7 | `KUALA-LA` | peta QoS + panel AI agent (**data wilayah disamarkan**) | 1–2 |
| S8 | `SIMPONI` | hanya jika ada data demo; kalau tidak → diagram arsitektur | 0–2 |
| S9 | `pdf-sign` | layar tanda tangan PDF | 1 |
| S10 | `spa-web` | dashboard okupansi spektrum SA124B | 1–2 |
| S11 | `dbm-converter` | layar konversi S-Meter/dBm | 1 |
| S12 | `FINTRA` | chat bot Telegram (data fiktif) | 1 |
| S13 | `rf-controller-suite` | diagram modul / output CLI (bukan tangkapan UI) | 0–1 |
| S14 | `/about` | foto potret, ≥ 1200×1600 | 0–1 (opsional) |

### 19.2 Aset non-gambar

| # | Aset | Untuk | Catatan |
|---|---|---|---|
| A1 | ~~Email kontak publik~~ — **selesai:** `mjuanpradana@gmail.com` di `data/site.json` | footer | — |
| A2 | Konfirmasi tier 14 dossier (§16.2) | gate | **wajib sebelum P3** |
| A4 | Konfirmasi Next 15 vs 16.x | P1 | lihat R2 |

> Tangkapan layar yang belum datang tidak menahan rilis: dossier tampil dengan plat
> `[REDACTED]` bermotif.

---

## 20. Roadmap

| Fase | Isi | Selesai bila |
|---|---|---|
| **P0** ✅ | Repo, PRD, snapshot (schema 2), registry host + probe, token | `snapshot-github.mjs` + `check-domains.mjs` jalan; `reconciled: yes`; PRD disetujui |
| **P1** ✅ | Shell + beranda Field — **selesai**, bukti di `docs/P1-REPORT.md` | 12 rute statis 200; trace keyboard terverifikasi; 4/4 readout bersumber; 0 luapan 320–2560 px; ⌘K berfungsi |
| **P2** | Indeks karya + 9 dossier Green (`bandarlampung-view`, `btc-cycle-radar`, `email-receive`, `pdf-utility`, `3d-btc`, `pdf-sign`, `spa-web`, `dbm-converter`, `fintra`) | Filter berfungsi dengan URL state; print CSS dossier lolos cek A4 |
| **P3** | Dossier Amber (`prism-gate`, `kuala-la`, `simponi`, `rf-controller-suite`) + `/lab` + `/about` | 100% dossier lolos checklist §16.3; setiap dossier Amber punya `redaksi:`; 0 host terlarang tertaut |
| **P4** | Motion polish, ⌘K, a11y audit, SEO/OG | axe 0 serious+critical; 4/4 Lighthouse ≥ 95; uji 9 tier viewport |
| **P5** | Deploy ke apex `farzani.my.id` + i18n EN penuh + analytics opsional | Live di apex, HTTP 200, `hreflang` benar |

**Kriteria penerimaan global (Definition of Done):** setiap butir di §2.3
terpenuhi, dan `npm run check` hijau di commit yang di-deploy.

---

## 21. Risiko & pertanyaan terbuka

| # | Risiko / pertanyaan | Dampak | Mitigasi / yang dibutuhkan |
|---|---|---|---|
| R1 | ~~Subdomain final~~ — **selesai:** apex `farzani.my.id` | — | vhost `farzani.my.id.conf` → `host.docker.internal:3007`; `www` 301 → apex (§18.3) |
| R2 | ~~Versi Next~~ — **selesai: 16.5.2** | — | dipin di `package.json` |
| R3 | Tier 14 dossier (§16.2) belum dikonfirmasi | Blokir P3 | Default: ikut tabel §16.2 |
| R4 | Dua bahasa = dua kali perawatan konten | Sedang | MDX terpisah; CI memeriksa slug sama di kedua file; terjemahan boleh menyusul |
| R5 | Snapshot & status host bisa basi | Rendah | `generated_at` selalu tampil; skrip bisa dijalankan ulang kapan saja |
| R6 | Snapshot butuh `gh` auth di mesin build | Rendah | Snapshot committed; build tidak memanggil GitHub |
| R7 | 6 proyek etika/ToS tetap ada di indeks repo | Rendah | Kolofon menjelaskan kebijakan tier |
| R8 | Font variabel Archivo `wdth` tidak didukung browser lama | Rendah | `@supports (font-variation-settings: normal)` → fallback `wdth` 100 |
| R9 | ~~7 layanan internal di domain publik~~ — **selesai:** semuanya dikeluarkan dari repo & situs | — | tidak dilacak lagi (§18.1) |
| R10 | 3 README masih menautkan domain lama yang sudah NXDOMAIN | Kredibilitas | Jangan salin tautan itu ke situs; perbaiki README atau ganti dengan URL hidup |
| R11 | Nama 60 repo privat kini publik (izin pemilik) | Sedang | Satu konstanta `INCLUDE_PRIVATE_METADATA` membalikkan |
| R12 | ~~Repo RISFRI versi JS~~ — **selesai:** RISFRI di-drop | — | Tidak ditampilkan sama sekali (§16.6) |
| R13 | Privasi identitas pemilik (institusi/posisi) | **Tinggi** | Aturan keras §16: hanya bidang kerja. Jalankan `privacy-audit.mjs` sebelum rilis (Lampiran B) |
| R14 | ~~Riwayat git memuat daftar host lama~~ — **selesai:** riwayat baru dibuat | — | riwayat lama diarsipkan di `C:\Users\Hp\AppData\Local\hermes\cache\portofolio-git-archive\` (di luar repo) | <!-- privacy-ok -->

---

## 22. Referensi yang dipelajari (dan apa yang diambil)

| Referensi | Kondisi saat diperiksa | Yang diambil |
|---|---|---|
| **motionsites.ai** | 200 · latar `#121212`, Geist, 24 `<video>` di satu halaman, grid galeri rapat | Kepadatan galeri + hover-yang-mengungkap, **bukan** video autoplay (bertentangan dengan anggaran performa) |
| **recordmee.com** / **design.recordmee.com** | 402 (dipause/paywall) — tidak bisa diverifikasi | Tidak ada yang diambil; dicatat sebagai tidak tersedia agar tidak mengarang |
| **kesai.dev** | 200 | Semangat "bandingkan secara terukur": tabel padat, label mono, angka nyata. Diterapkan ke matriks kapabilitas & telemetri |
| **launchpad.com** | 403 → redirect HostGator | Tidak ada yang diambil (bukan situs desain) |
| **xikhar/papercraft** | 200 · 4.708 ★ | **Paling berpengaruh:** material kertas — "ink, not black; cream, not white", bayangan berlapis yang ditint warna dunia, tepi potong tipis. Ini dasar material Stock |
| **alexgreensh/anidoodle** | 200 · 2.633 ★ | "Every mark is a function" — semua digambar kode, deterministik. Dasar keputusan trace SVG dan plat REDACTED bergaya plotter |
| **Profil GitHub sendiri** | 200 | Palet yang sudah ada (`#1F222E`, `#7F9CF5`, `#F8D866`, `#F85D7F`) dilanjutkan, diperbaiki kontrasnya, dan diberi pagar peran |

Yang **tidak** diambil dari motionsites/recordmee: estetika "3D render + gradient
gelap + video autoplay". Itu bahasa visual mereka, bukan identitas pemiliknya,
dan bertabrakan langsung dengan §13.

---

## Lampiran A — Registry dossier (13)

Enam unggulan tampil di beranda; tujuh sisanya hanya di `/work`.

| Order | Slug | Domain | Tier | Host live | Angka hasil |
|---|---|---|---|---|---|
| 10 | `prism-gate` | embedded | amber | `prism.balmonlampung.cloud` | 0 kredensial MQTT di firmware (lahir dari dashboard) |
| 20 | `kuala-la` | spectrum | amber | `kuala.balmonlampung.cloud` | MVT dari PostGIS, multi-level zoom |
| 30 | `bandarlampung-view` | web | green | `bdlcctv.farzani.my.id` | 383 titik mentah → 370 kamera unik |
| 40 | `btc-cycle-radar` | quant | green | `4btc.farzani.my.id` | 5.974 baris harian sejak 2010 |
| 50 | `rf-controller-suite` | spectrum | amber | — (CLI/library) | ITU-R P.1812-6 & P.368-9, 3GPP TR 38.901 |
| 60 | `email-receive` | web | green | `remail.farzani.my.id` | HMAC ingest + outbox retry |
| 70 | `simponi` | spectrum | amber | `simponi.balmonlampung.cloud` | alur 6 dokumen berita acara, generator DOCX/PDF |
| 80 | `pdf-utility` | web | green | `pdf.farzani.my.id` | PDF.js 3.11 |
| 90 | `3d-btc` | quant | green | `btc.farzani.my.id` | order flow 3D, live |
| 100 | `pdf-sign` | web | green | — | PWA tanda tangan PDF, offline-ready |
| 110 | `spa-web` | spectrum | green | — | okupansi kanal SA124B, ITU-R |
| 120 | `dbm-converter` | instrument | green | — | konversi S-Meter / dBm / dBµV / dBV |
| 130 | `fintra` | web | green | — | bot Telegram, ekstraksi transaksi dari teks bebas |

> Angka di kolom terakhir **wajib** diverifikasi ulang saat menulis dossier —
> berasal dari README repo, bukan pengukuran independen, dan harus dinyatakan
> sebagai `source` di UI.

**Di luar daftar ini:**

| Kelompok | Perlakuan |
|---|---|
| 35 repo firmware (`WMBus*`, `CC1312R1*`, `Astronode*`, `learn_*`) | **satu dossier** "Sub-GHz & wM-Bus" — menunggu keputusan pemilik, saat ini arsip |
| `zanTV`, `RF-Spectrum-Analyzer-Dashboard`, `MarketPulse`, `wedding-invitation-platform` | arsip — belum selesai (§16.4) |
| 61 repo bootcamp/latihan/eksperimen | arsip, hanya dihitung di statistik |
| 6 proyek etika/ToS | keluar |
| RISFRI | dikeluarkan — pemilik drop (§16.6) |

## Lampiran B — Checklist pra-rilis

- [ ] `node scripts/snapshot-github.mjs` dijalankan, `generated_at` hari ini
- [ ] `node scripts/check-domains.mjs` dijalankan, `reconciled: yes`
- [ ] **Audit privasi**: `node scripts/privacy-audit.mjs` → `0 temuan` (exit 1 kalau ada istilah terlarang)
- [ ] Hanya 9 host dari `data/hosts.json` yang muncul di HTML publik
- [ ] `grep` pola sensitif (NIK 16 digit, `sk-`, `gho_`, `Bearer `, `192.168.`) → 0 hasil di `out/`
- [ ] Setiap `<Readout>` punya `source`; typecheck hijau
- [ ] Setiap dossier Amber punya baris `redaksi:` yang menyebut apa yang dihilangkan
- [ ] axe: 0 serious + 0 critical
- [ ] Lighthouse mobile: perf/a11y/bp/seo ≥ 95
- [ ] Uji 320 / 375 / 414 / 768 / 834 / 1024 / 1280 / 1536 / 1920 / 2560 px
- [ ] Uji landscape 667×375 dan 844×390
- [ ] Uji zoom 200% pada 1280 px (tanpa scroll horizontal)
- [ ] `prefers-reduced-motion: reduce` → tidak ada animasi
- [ ] Keyboard-only: seluruh rute + palette + filter
- [ ] Print dossier → 1 halaman A4 tanpa terpotong
- [ ] `hreflang` dua arah + `x-default` valid
- [ ] Semua tautan keluar `rel="noopener"`, tanpa `target` paksa
- [ ] Tidak ada tautan ke `*.farzani.space` (NXDOMAIN) — 3 README + 2 konfigurasi masih memuatnya
