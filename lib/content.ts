import type { Locale } from "@/lib/types";

type L = Record<Locale, string>;

export interface ProfilePoint {
  k: L;
  v: L;
}

/** Empat bidang kerja, dengan penjelasan panjang untuk /about. */
export const FIELDS: { slug: string; name: L; line: L; body: L }[] = [
  {
    slug: "spectrum",
    name: { id: "Spektrum frekuensi radio", en: "Radio frequency spectrum" },
    line: { id: "mengukur, memetakan, memutuskan", en: "measure, map, decide" },
    body: {
      id: "Pengukuran kanal, perhitungan propagasi, okupansi, dan penyusunan berita acara. Alat ukur jadi alat kerja, bukan lampiran laporan.",
      en: "Channel measurement, propagation calculation, occupancy, and formal reporting. The instrument is the working tool, not an appendix to a report.",
    },
  },
  {
    slug: "embedded",
    name: { id: "Embedded & IoT", en: "Embedded & IoT" },
    line: { id: "firmware yang tahan lapangan", en: "firmware that survives the field" },
    body: {
      id: "Sub-GHz, wM-Bus, MQTTS. Perangkat harus tetap hidup saat jaringan buruk, dan tidak menyimpan kredensial di badan firmware.",
      en: "Sub-GHz, wM-Bus, MQTTS. Devices must survive bad networks and never store credentials inside the firmware image.",
    },
  },
  {
    slug: "data",
    name: { id: "Sistem data & GIS", en: "Data systems & GIS" },
    line: { id: "dari berkas mentah ke peta", en: "from raw files to maps" },
    body: {
      id: "Ingest, normalisasi, deduplikasi, lalu disajikan sebagai vector tile. Angka yang tidak bisa ditelusuri tidak dipakai.",
      en: "Ingest, normalise, deduplicate, then serve as vector tiles. Numbers that cannot be traced are not used.",
    },
  },
  {
    slug: "quant",
    name: { id: "Riset kuantitatif", en: "Quantitative research" },
    line: { id: "instrumen, bukan ramalan", en: "instruments, not forecasts" },
    body: {
      id: "Seri harga panjang, ukuran risiko, dan visualisasi kedalaman pasar. Tidak ada rekomendasi trading di sini.",
      en: "Long price series, risk measures, and market-depth visualisation. No trading recommendations here.",
    },
  },
];

export const PROFILE: ProfilePoint[] = [
  {
    k: { id: "Mulai menulis kode", en: "Started writing code" },
    v: { id: "2017 — akun GitHub dibuat 27 Juli", en: "2017 — GitHub account created 27 July" },
  },
  {
    k: { id: "Repo pertama", en: "First repository" },
    v: { id: "2019 — 5 April", en: "2019 — 5 April" },
  },
  {
    k: { id: "Bahasa yang dipakai", en: "Languages used" },
    v: { id: "Python · C · TypeScript · Rust · PHP", en: "Python · C · TypeScript · Rust · PHP" },
  },
  {
    k: { id: "Cara kerja", en: "How I work" },
    v: {
      id: "Alat ukur dulu, baru kode. Kalau angka tidak bisa ditelusuri, angka itu tidak dipakai.",
      en: "Instrument first, then code. If a number cannot be traced, it is not used.",
    },
  },
];

export interface LabItem {
  name: string;
  note: L;
  kind: L;
  status: L;
}

export const ARSIP: LabItem[] = [
  {
    name: "Radio Regulations Book 1–4",
    note: { id: "Pembaca regulasi dengan pencarian dan penanda", en: "Regulation reader with search and bookmarks" },
    kind: { id: "alat", en: "tool" },
    status: { id: "dipakai", en: "in use" },
  },
  {
    name: "Sub-GHz & wM-Bus",
    note: { id: "35 repo firmware: WMBus, CC1312R1, Astronode", en: "35 firmware repos: WMBus, CC1312R1, Astronode" },
    kind: { id: "firmware", en: "firmware" },
    status: { id: "berjalan di lapangan", en: "running in the field" },
  },
  {
    name: "Okupansi kanal SA124B",
    note: { id: "Pembacaan okupansi berbasis ITU-R dari perangkat lapangan", en: "ITU-R based occupancy reading from field hardware" },
    kind: { id: "alat", en: "tool" },
    status: { id: "dipakai", en: "in use" },
  },
  {
    name: "Konversi satuan daya",
    note: { id: "S-Meter · dBm · dBµV · dBV dalam satu layar", en: "S-Meter · dBm · dBµV · dBV on one screen" },
    kind: { id: "alat", en: "tool" },
    status: { id: "dipakai", en: "in use" },
  },
  {
    name: "Waterfall & trace spektrum",
    note: { id: "Komponen kanvas 3D untuk data spektrum", en: "3D canvas component for spectrum data" },
    kind: { id: "eksperimen", en: "experiment" },
    status: { id: "dipakai di situs ini", en: "used on this site" },
  },
  {
    name: "RF-Spectrum-Analyzer-Dashboard",
    note: { id: "Dasbor analisis spektrum, belum selesai", en: "Spectrum analysis dashboard, unfinished" },
    kind: { id: "eksperimen", en: "experiment" },
    status: { id: "arsip", en: "archived" },
  },
  {
    name: "MarketPulse",
    note: { id: "Pemantau pasar, belum selesai", en: "Market monitor, unfinished" },
    kind: { id: "eksperimen", en: "experiment" },
    status: { id: "arsip", en: "archived" },
  },
  {
    name: "zanTV",
    note: { id: "Eksperimen siaran, belum selesai", en: "Broadcast experiment, unfinished" },
    kind: { id: "eksperimen", en: "experiment" },
    status: { id: "arsip", en: "archived" },
  },
];

export const COLOPHON = {
  stack: {
    id: [
      ["Framework", "Next.js 16.5.2 — App Router, 24 rute statis"],
      ["Bahasa", "TypeScript 7.0.2, strict, tanpa any"],
      ["Gaya", "Tailwind 4.3.5 + design/tokens.css"],
      ["Gerak", "Canvas 2D + CSS; tanpa pustaka animasi"],
      ["Data", "Snapshot GitHub di-commit; build tanpa token"],
      ["Host", "apex farzani.my.id di belakang reverse proxy"],
    ] as [string, string][],
    en: [
      ["Framework", "Next.js 16.5.2 — App Router, 24 static routes"],
      ["Language", "TypeScript 7.0.2, strict, no any"],
      ["Styling", "Tailwind 4.3.5 + design/tokens.css"],
      ["Motion", "Canvas 2D + CSS; no animation library"],
      ["Data", "GitHub snapshot committed; tokenless build"],
      ["Host", "farzani.my.id apex behind a reverse proxy"],
    ] as [string, string][],
  },
  numbers: {
    id: [
      ["Kontribusi", "contributionsCollection, 12 bulan terakhir"],
      ["Repo", "user/repos?affiliation=owner,collaborator,organization_member"],
      ["Bahasa", "partisi byte per repo, bukan hitung repo"],
      ["Host", "scripts/check-domains.mjs, HTTPS GET + judul halaman"],
    ] as [string, string][],
    en: [
      ["Contributions", "contributionsCollection, last 12 months"],
      ["Repos", "user/repos?affiliation=owner,collaborator,organization_member"],
      ["Languages", "byte partition per repo, not a repo count"],
      ["Hosts", "scripts/check-domains.mjs, HTTPS GET + page title"],
    ] as [string, string][],
  },
};

export const WORK_PAGE = {
  title: { id: "Indeks karya", en: "Work index" } as L,
  lede: {
    id: "Tiga belas dossier. Enam di antaranya dipamerkan di beranda; sisanya hanya di sini.",
    en: "Thirteen dossiers. Six are featured on the homepage; the rest live only here.",
  } as L,
  all: { id: "semua", en: "all" } as L,
};
