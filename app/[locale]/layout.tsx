import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono, Instrument_Serif } from "next/font/google";

import "@/app/globals.css";
import { DICT } from "@/lib/i18n";
import { getSite } from "@/lib/data";
import type { Locale } from "@/lib/types";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const site = getSite();

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.deploy_host}`),
  title: {
    default: `${site.name} — portofolio`,
    template: `%s · ${site.name}`,
  },
  description:
    "Insinyur spektrum frekuensi, embedded, sistem data, riset kuantitatif. Setiap angka di situs ini membawa sumber dan tanggal.",
  authors: [{ name: site.name, url: site.github }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — portofolio`,
    description: "Instrumen yang mengukur dirinya sendiri.",
    locale: "id_ID",
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
    languages: { id: "/", en: "/en" },
  },
};

export const viewport: Viewport = {
  themeColor: "#080A0B",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return [{ locale: "id" }, { locale: "en" }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = locale === "en" ? "en" : "id";
  const dict = DICT[safeLocale];

  return (
    <html
      lang={safeLocale}
      data-surface="field"
      className={`${archivo.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Menandai bahwa JS hidup, supaya .reveal tidak menyembunyikan konten
            sebelum IntersectionObserver sempat jalan (dan tetap terlihat
            seluruhnya tanpa JS). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='stock'||t==='field'){document.documentElement.dataset.surface=t}}catch(e){}if('IntersectionObserver' in window){document.documentElement.classList.add('js')}})()",
          }}
        />
        <a className="skip" href="#main">
          {safeLocale === "id" ? "Lewati ke konten" : "Skip to content"}
        </a>
        {children}
        <span className="sr-only" data-snapshot-date={dict.hero.traceCaption} />
      </body>
    </html>
  );
}
