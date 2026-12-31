import type { Source } from "@/lib/types";

export interface Dossier {
  order: number;
  slug: string;
  domain: "spectrum" | "embedded" | "web" | "quant" | "instrument";
  tier: "green" | "amber";
  title: { id: string; en: string };
  problem: { id: string; en: string };
  outcome: { id: string; en: string };
  stack: string[];
  repo: string;
  live: string | null;
  featured: boolean;
  /** Wajib untuk tier amber (PRD §16.3): apa yang tidak ditampilkan. */
  redaksi?: { id: string; en: string };
  /** Sumber angka outcome — wajib (PRD §7.4). */
  source: Source;
}

const S = "github-snapshot" as const;
const D = "domains" as const;

export const DOSSIERS: Dossier[] = [
  {
    order: 10,
    slug: "prism-gate",
    domain: "embedded",
    tier: "amber",
    title: { id: "PRISM GATE", en: "PRISM GATE" },
    problem: {
      id: "Kontrol akses pintu laboratorium masih memakai kunci fisik; tidak ada jejak siapa masuk, kapan, dan dari mana.",
      en: "Lab door access still used physical keys; no record of who entered, when, and from where.",
    },
    outcome: {
      id: "0 kredensial MQTT tersimpan di firmware",
      en: "0 MQTT credentials stored in firmware",
    },
    stack: ["ESP32-S2", "MQTTS", "Fastify", "PostgreSQL 16", "React 19"],
    repo: "prism-gate",
    live: "prism.balmonlampung.cloud",
    redaksi: {
      id: "Kredensial MQTT, topologi VLAN, alamat IP LAN, dan peta titik pintu.",
      en: "MQTT credentials, VLAN topology, LAN IP addresses, and the door-point map.",
    },
    featured: true,
    source: S,
  },
  {
    order: 20,
    slug: "kuala-la",
    domain: "spectrum",
    tier: "amber",
    title: { id: "KUALA", en: "KUALA" },
    problem: {
      id: "Kualitas layanan infrastruktur digital tersebar di spreadsheet; tidak bisa dipetakan per wilayah.",
      en: "Digital-infrastructure QoS lived in spreadsheets; not mappable per region.",
    },
    outcome: {
      id: "15 kabupaten/kota dalam satu peta MVT",
      en: "15 districts in one MVT map",
    },
    stack: ["PostGIS", "Mapbox Vector Tiles", "Fastify", "React 19"],
    repo: "KUALA-LA",
    live: "kuala.balmonlampung.cloud",
    redaksi: {
      id: "Nilai QoS per titik, nama pelanggan, dan batas wilayah administratif rinci.",
      en: "Per-point QoS values, customer names, and fine-grained administrative boundaries.",
    },
    featured: true,
    source: D,
  },
  {
    order: 30,
    slug: "bandarlampung-view",
    domain: "web",
    tier: "green",
    title: { id: "Bandar Lampung CCTV", en: "Bandar Lampung CCTV" },
    problem: {
      id: "383 titik CCTV mentah: banyak duplikat, tanpa konteks lokasi.",
      en: "383 raw CCTV points: many duplicates, no location context.",
    },
    outcome: {
      id: "383 → 370 kamera unik setelah deduplikasi",
      en: "383 → 370 unique cameras after dedup",
    },
    stack: ["Next.js", "PostgreSQL", "React 19", "Leaflet"],
    repo: "bandarlampung-view",
    live: "bdlcctv.farzani.my.id",
    featured: true,
    source: D,
  },
  {
    order: 40,
    slug: "btc-cycle-radar",
    domain: "quant",
    tier: "green",
    title: { id: "BTC Cycle Radar", en: "BTC Cycle Radar" },
    problem: {
      id: "Siklus pasar BTC dibaca manual dari chart, tanpa baseline historis.",
      en: "BTC market cycles read manually off charts, with no historical baseline.",
    },
    outcome: {
      id: "5.974 baris harian sejak 2010",
      en: "5,974 daily bars since 2010",
    },
    stack: ["Python", "Pandas", "FastAPI", "React 19"],
    repo: "btc-cycle-radar",
    live: "4btc.farzani.my.id",
    featured: true,
    source: S,
  },
  {
    order: 50,
    slug: "rf-controller-suite",
    domain: "spectrum",
    tier: "amber",
    title: { id: "RF Controller Suite", en: "RF Controller Suite" },
    problem: {
      id: "Propagasi radio dan kontrol kanal dihitung manual per kasus.",
      en: "RF propagation and channel control computed manually per case.",
    },
    outcome: {
      id: "ITU-R P.1812-6, P.368-9, 3GPP TR 38.901",
      en: "ITU-R P.1812-6, P.368-9, 3GPP TR 38.901",
    },
    stack: ["Python", "NumPy", "ITU-R", "3GPP"],
    repo: "rf-controller-suite",
    live: null,
    redaksi: {
      id: "Tabel alokasi frekuensi instansi dan koordinat stasiun.",
      en: "Agency frequency allocations and station coordinates.",
    },
    featured: true,
    source: S,
  },
  {
    order: 60,
    slug: "email-receive",
    domain: "web",
    tier: "green",
    title: { id: "remail", en: "remail" },
    problem: {
      id: "Email masuk tidak ber-antrean; pengiriman gagal hilang tanpa jejak.",
      en: "Inbound email had no queue; failed deliveries vanished without a trace.",
    },
    outcome: {
      id: "HMAC ingest + outbox dengan retry",
      en: "HMAC ingest + outbox with retries",
    },
    stack: ["Fastify", "PostgreSQL", "React 19", "HMAC"],
    repo: "email-receive",
    live: "remail.farzani.my.id",
    featured: true,
    source: D,
  },
  {
    order: 70,
    slug: "simponi",
    domain: "spectrum",
    tier: "amber",
    title: { id: "SIMPONI", en: "SIMPONI" },
    problem: {
      id: "Berita acara disusun manual di Word; angka sering salah salin.",
      en: "Proceedings written manually in Word; numbers mis-transcribed.",
    },
    outcome: {
      id: "6 dokumen berita acara, generator DOCX/PDF",
      en: "6 proceeding docs, DOCX/PDF generator",
    },
    stack: ["Fastify", "PostgreSQL", "React 19", "DOCX"],
    repo: "SIMPONI",
    live: "simponi.balmonlampung.cloud",
    redaksi: {
      id: "Isi berita acara, nama pihak yang diperiksa, dan nomor dokumen.",
      en: "Proceeding contents, inspected party names, and document numbers.",
    },
    featured: false,
    source: D,
  },
  {
    order: 80,
    slug: "pdf-utility",
    domain: "web",
    tier: "green",
    title: { id: "PDF Utility", en: "PDF Utility" },
    problem: {
      id: "Alat PDF daring menuntut dokumen diunggah ke server pihak lain.",
      en: "Online PDF tools forced documents to third-party servers.",
    },
    outcome: {
      id: "PDF.js 3.11, 0 byte keluar dari perangkat",
      en: "PDF.js 3.11, 0 bytes leave the device",
    },
    stack: ["Next.js", "PDF.js 3.11", "React 19"],
    repo: "pdf-utility",
    live: "pdf.farzani.my.id",
    featured: false,
    source: D,
  },
  {
    order: 90,
    slug: "3d-btc",
    domain: "quant",
    tier: "green",
    title: { id: "BTC 3D Order Flow", en: "BTC 3D Order Flow" },
    problem: {
      id: "Order book sulit dibaca sebagai teks; kedalaman pasar tidak terasa.",
      en: "Order books hard to read as text; market depth intangible.",
    },
    outcome: {
      id: "order flow 3D, live",
      en: "3D order flow, live",
    },
    stack: ["React 19", "Three.js", "WebSocket"],
    repo: "3d-btc",
    live: "btc.farzani.my.id",
    featured: false,
    source: D,
  },
  {
    order: 100,
    slug: "pdf-sign",
    domain: "web",
    tier: "green",
    title: { id: "PDF Sign", en: "PDF Sign" },
    problem: {
      id: "Tanda tangan dokumen butuh aplikasi desktop dan koneksi.",
      en: "Signing documents required desktop apps and a connection.",
    },
    outcome: {
      id: "PWA, offline-ready",
      en: "PWA, offline-ready",
    },
    stack: ["React 19", "PWA", "Canvas"],
    repo: "pdf-sign",
    live: null,
    featured: false,
    source: S,
  },
  {
    order: 110,
    slug: "spa-web",
    domain: "spectrum",
    tier: "green",
    title: { id: "SPA Web", en: "SPA Web" },
    problem: {
      id: "Okupansi kanal SA124B hanya bisa dibaca dari perangkat di lapangan.",
      en: "SA124B channel occupancy was only readable on field gear.",
    },
    outcome: {
      id: "okupansi kanal, basis ITU-R",
      en: "channel occupancy, ITU-R basis",
    },
    stack: ["React 19", "Spectrum API"],
    repo: "spa-web",
    live: null,
    featured: false,
    source: S,
  },
  {
    order: 120,
    slug: "dbm-converter",
    domain: "instrument",
    tier: "green",
    title: { id: "dBm Converter", en: "dBm Converter" },
    problem: {
      id: "Konversi S-Meter / dBm / dBµV / dBV rawan salah satuan.",
      en: "S-Meter / dBm / dBµV / dBV conversions error-prone.",
    },
    outcome: {
      id: "4 satuan, satu konversi tunggal",
      en: "4 units, one converter",
    },
    stack: ["React 19", "PWA"],
    repo: "dbm-converter",
    live: null,
    featured: false,
    source: S,
  },
  {
    order: 130,
    slug: "fintra",
    domain: "web",
    tier: "green",
    title: { id: "FINTRA", en: "FINTRA" },
    problem: {
      id: "Transaksi keuangan tercatat di teks bebas chat; sulit diaudit.",
      en: "Financial transactions recorded in free chat text; hard to audit.",
    },
    outcome: {
      id: "bot Telegram, ekstraksi dari teks bebas",
      en: "Telegram bot, extraction from free text",
    },
    stack: ["Python", "Telegram Bot", "NLP"],
    repo: "FINTRA",
    live: null,
    featured: false,
    source: S,
  },
  {
    order: 140,
    slug: "rol-identifikasi-helper",
    domain: "spectrum",
    tier: "green",
    title: { id: "ROL Identifikasi Helper", en: "ROL Identifikasi Helper" },
    problem: {
      id: "Di dashboard identifikasi spektrum 80–806 MHz, hapus marker dan edit baris dilakukan satu per satu, berulang kali.",
      en: "On the 80–806 MHz spectrum identification dashboard, deleting markers and editing rows was one-by-one, repeated.",
    },
    outcome: {
      id: "Ekstensi MV3: hapus massal, edit status/client/teknis berjenjang, cocokkan XLSX — tanpa mengirim data ke luar.",
      en: "MV3 extension: bulk delete, chained status/client/technical edits, XLSX matching — no data leaves the browser.",
    },
    stack: ["Chrome MV3", "chrome.storage.local", "XLSX parse", "Vanilla JS"],
    repo: "rol-identifikasi-helper",
    live: null,
    featured: false,
    source: S,
  },
];

export function featuredDossiers(): Dossier[] {
  return DOSSIERS.filter((d) => d.featured).sort((a, b) => a.order - b.order);
}

export function dossierBySlug(slug: string): Dossier | undefined {
  return DOSSIERS.find((d) => d.slug === slug);
}
