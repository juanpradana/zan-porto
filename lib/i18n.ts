export type Locale = "id" | "en";

export interface Dict {
  nav: {
    works: string;
    lab: string;
    about: string;
    colophon: string;
    id: string;
    en: string;
    openMenu: string;
    search: string;
  };
  hero: {
    eyebrow: string;
    domains: string;
    statement: string;
    traceCaption: string;
    markerLabel: string;
    cue: string;
  };
  readout: {
    contributions: string;
    repos: string;
    languages: string;
    private: string;
    source: string;
  };
  works: {
    heading: string;
    of: string;
    viewAll: string;
    live: string;
    notLive: string;
    tierGreen: string;
    tierAmber: string;
    hasil: string;
    hint: string;
  };
  capability: {
    heading: string;
    spectrum: string;
    embedded: string;
    data: string;
    quant: string;
    c1: string;
    c2: string;
    c3: string;
  };
  telemetry: {
    heading: string;
    source: string;
    week: string;
    lang: string;
  };
  instruments: {
    heading: string;
    source: string;
    probe: string;
    status: string;
    ms: string;
    link: string;
  };
  contact: {
    heading: string;
    email: string;
    copied: string;
    github: string;
    linkedin: string;
    open: string;
  };
  palette: {
    placeholder: string;
    empty: string;
    hint: string;
  };
}

export const DICT: Record<Locale, Dict> = {
  id: {
    nav: {
      works: "Karya",
      lab: "Lab",
      about: "Tentang",
      colophon: "Kolofon",
      id: "ID",
      en: "EN",
      openMenu: "Buka menu",
      search: "Cari (⌘K)",
    },
    hero: {
      eyebrow: "Instrumen yang mengukur dirinya sendiri",
      domains: "spektrum · embedded · data · kuantitatif",
      statement: "Insinyur spektrum frekuensi. Menulis perangkat lunak yang menjalankannya.",
      traceCaption: "368 hari terakhir · 1.015 kontribusi",
      markerLabel: "hari terpilih",
      cue: "gulir untuk masuk",
    },
    readout: {
      contributions: "kontribusi",
      repos: "repo",
      languages: "bahasa",
      private: "privat",
      source: "sumber",
    },
    works: {
      heading: "Karya terpilih",
      of: "dari",
      viewAll: "Semua karya",
      live: "berjalan",
      notLive: "belum online",
      tierGreen: "PUBLIK",
      tierAmber: "TERSENSOR",
      hasil: "hasil",
      hint: "geser · gulir untuk lanjut",
    },
    capability: {
      heading: "Matriks kapabilitas",
      spectrum: "Spektrum",
      embedded: "Embedded",
      data: "Data & GIS",
      quant: "Kuantitatif",
      c1: "Pengukuran & analisis",
      c2: "Sistem yang menjalankannya",
      c3: "Instrumen & arsip",
    },
    telemetry: {
      heading: "Telemetri",
      source: "sumber: snapshot",
      week: "minggu",
      lang: "distribusi bahasa (byte nyata)",
    },
    instruments: {
      heading: "Instrumen aktif",
      source: "diprobes ulang",
      probe: "diperiksa",
      status: "status",
      ms: "ms",
      link: "buka",
    },
    contact: {
      heading: "Kontak",
      email: "Salin alamat email",
      copied: "Tersalin",
      github: "GitHub",
      linkedin: "LinkedIn",
      open: "Buka",
    },
    palette: {
      placeholder: "Cari karya, halaman, atau repo…",
      empty: "Tidak ada hasil",
      hint: "↑↓ pilih · Enter buka · Esc tutup",
    },
  },
  en: {
    nav: {
      works: "Work",
      lab: "Lab",
      about: "About",
      colophon: "Colophon",
      id: "ID",
      en: "EN",
      openMenu: "Open menu",
      search: "Search (⌘K)",
    },
    hero: {
      eyebrow: "An instrument that measures itself",
      domains: "spectrum · embedded · data · quantitative",
      statement: "A spectrum-frequency engineer. I write the software that runs it.",
      traceCaption: "Last 368 days · 1,015 contributions",
      markerLabel: "selected day",
      cue: "scroll to enter",
    },
    readout: {
      contributions: "contributions",
      repos: "repos",
      languages: "languages",
      private: "private",
      source: "source",
    },
    works: {
      heading: "Selected work",
      of: "of",
      viewAll: "All work",
      live: "live",
      notLive: "not online",
      tierGreen: "PUBLIC",
      tierAmber: "REDACTED",
      hasil: "result",
      hint: "drag · scroll to continue",
    },
    capability: {
      heading: "Capability matrix",
      spectrum: "Spectrum",
      embedded: "Embedded",
      data: "Data & GIS",
      quant: "Quantitative",
      c1: "Measurement & analysis",
      c2: "The systems that run it",
      c3: "Instruments & archives",
    },
    telemetry: {
      heading: "Telemetry",
      source: "source: snapshot",
      week: "week",
      lang: "language distribution (real bytes)",
    },
    instruments: {
      heading: "Live instruments",
      source: "re-probed",
      probe: "probed",
      status: "status",
      ms: "ms",
      link: "open",
    },
    contact: {
      heading: "Contact",
      email: "Copy email address",
      copied: "Copied",
      github: "GitHub",
      linkedin: "LinkedIn",
      open: "Open",
    },
    palette: {
      placeholder: "Search work, pages, or repos…",
      empty: "No results",
      hint: "↑↓ select · Enter open · Esc close",
    },
  },
};
