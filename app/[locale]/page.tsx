import type { Metadata } from "next";

import { DICT } from "@/lib/i18n";
import {
  getDomains,
  getSnapshot,
  getSite,
  languageShares,
  seriesDays,
} from "@/lib/data";
import { featuredDossiers, DOSSIERS } from "@/content/dossiers";
import type { Locale } from "@/lib/types";

import { Masthead } from "@/components/masthead";
import { CommandPalette } from "@/components/command-palette";
import { paletteItems } from "@/lib/palette";
import { Rail } from "@/components/rail";
import { Trace } from "@/components/trace";
import { ReadoutStrip } from "@/components/readout-strip";
import { DossierCard } from "@/components/dossier-card";
import { CapabilityMatrix } from "@/components/capability-matrix";
import { Waterfall } from "@/components/waterfall";
import { Contact } from "@/components/contact";

const site = getSite();
const snapshot = getSnapshot();
const domains = getDomains();
const langs = languageShares(6);

export function generateStaticParams() {
  return [{ locale: "id" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = locale === "en" ? "en" : "id";
  const t = DICT[safeLocale];
  return {
    title: t.hero.statement,
    description: `${site.name} — ${t.hero.domains}`,
    alternates: {
      canonical: safeLocale === "id" ? "/" : "/en",
      languages: { id: "/", en: "/en" },
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = locale === "en" ? "en" : "id";
  const t = DICT[safeLocale];

  const featured = featuredDossiers();
  const asOf = snapshot.generated_at;

  const railItems = [
    { id: "hero", label: "hero", n: 1 },
    { id: "works", label: "works", n: 3 },
    { id: "capability", label: "matrix", n: 4 },
    { id: "telemetry", label: "telem", n: 5 },
    { id: "instruments", label: "live", n: 6 },
    { id: "contact", label: "kontak", n: 7 },
  ];

  return (
    <div className="shell">
      <Masthead
        name={site.name}
        domainLine={t.hero.domains}
        locale={safeLocale}
        links={{
          works: `/${safeLocale}/work`,
          lab: `/${safeLocale}/lab`,
          about: `/${safeLocale}/about`,
          colophon: `/${safeLocale}/colophon`,
          other: safeLocale === "id" ? "en" : "id",
        }}
        labels={t.nav}
        search={
          <CommandPalette
            items={paletteItems(safeLocale)}
            labels={{ search: t.nav.search, ...t.palette }}
          />
        }
      />

      <main id="main" className="wrap" style={{ display: "grid", gap: "0" }}>
        {/* 01 — Hero */}
        <section id="hero" className="hero" aria-labelledby="hero-h">
          <p className="hero__eyebrow mono-label" aria-hidden="true">
            {t.hero.eyebrow}
          </p>
          <h1 id="hero-h" className="hero__name">{site.name}</h1>
          <hr className="hero__rule" />
          <p className="hero__statement">{t.hero.statement}</p>
          <p className="hero__domains mono-label">{t.hero.domains}</p>

          <Trace
            series={seriesDays()}
            ariaLabel="Kontribusi GitHub 12 bulan terakhir, 368 hari"
            unitLabel="kontribusi"
          />
        </section>

        {/* 02 — Readout strip */}
        <ReadoutStrip
          asOf={asOf}
          contributions={snapshot.contributions_12mo.total}
          repos={snapshot.totals.owned}
          languages={Object.keys(snapshot.languages.by_language).length}
          privateRepos={snapshot.totals.owned_private}
          labels={t.readout}
        />

        {/* 03 — Karya terpilih */}
        <section id="works" className="section" aria-labelledby="works-h">
          <div className="section__head">
            <h2 id="works-h" className="section__h">{t.works.heading}</h2>
            <div className="section__meta mono-label">
              <span>{featured.length} {t.works.of} {DOSSIERS.length}</span>
              <a href={`/${safeLocale}/work`} className="worklink">{t.works.viewAll} →</a>
            </div>
          </div>

          <div className="cards">
            {featured.map((d) => (
              <DossierCard key={d.slug} dossier={d} locale={safeLocale} />
            ))}
          </div>
        </section>

        {/* 04 — Matriks kapabilitas */}
        <section id="capability" className="section" aria-labelledby="cap-h">
          <div className="section__head">
            <h2 id="cap-h" className="section__h">{t.capability.heading}</h2>
            <div className="section__meta mono-label">
              <span>4 × 3 · {DOSSIERS.length} bukti tertaut</span>
            </div>
          </div>
          <CapabilityMatrix locale={safeLocale} labels={t.capability} />
        </section>

        {/* 05 — Telemetri */}
        <section id="telemetry" className="section" aria-labelledby="telem-h">
          <div className="section__head">
            <h2 id="telem-h" className="section__h">{t.telemetry.heading}</h2>
            <div className="section__meta mono-label">
              <span data-asof={asOf}>{t.telemetry.source} {asOf}</span>
            </div>
          </div>
          <Waterfall
            series={seriesDays()}
            languages={langs}
            totalBytes={snapshot.languages.total_bytes}
            labels={{ week: t.telemetry.week, lang: t.telemetry.lang }}
          />
        </section>

        {/* 06 — Instrumen live */}
        <section id="instruments" className="section" aria-labelledby="inst-h">
          <div className="section__head">
            <h2 id="inst-h" className="section__h">{t.instruments.heading}</h2>
            <div className="section__meta mono-label">
              <span data-asof={domains.generated_at}>
                {t.instruments.probe} {domains.generated_at}
              </span>
            </div>
          </div>

          <div className="instruments">
            {domains.hosts
              .filter((h) => h.visibility === "showcase" && h.status === 200)
              .map((h) => (
                <a
                  key={h.host}
                  className="inst"
                  href={h.final_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="inst__host">{h.host}</span>
                  <span className="inst__app">{h.app}</span>
                  <span className="inst__meta">
                    <span>● 200</span>
                    <span>{h.ms} {t.instruments.ms}</span>
                  </span>
                </a>
              ))}
          </div>
        </section>

        {/* 07 — Kontak */}
        <section id="contact" className="section" aria-labelledby="contact-h">
          <Contact
            email={site.email}
            github={site.github}
            linkedin={site.linkedin}
            labels={t.contact}
          />
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <a href={site.github}>{t.contact.github}</a>
        <a href={site.linkedin}>{t.contact.linkedin}</a>
        <a href={`/${safeLocale}/colophon`}>{t.nav.colophon}</a>
        <span className="footer__spacer" />
        <span className="mono-label">{asOf}</span>
      </footer>

      <Rail items={railItems} />
    </div>
  );
}
