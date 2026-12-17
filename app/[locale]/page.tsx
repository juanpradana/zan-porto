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
import { Spectrum3D } from "@/components/spectrum3d";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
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
  const liveHosts = domains.hosts.filter(
    (h) => h.visibility === "showcase" && h.status === 200,
  );

  const railItems = [
    { id: "hero", label: "hero", n: 1 },
    { id: "works", label: "work", n: 2 },
    { id: "capability", label: "matrix", n: 3 },
    { id: "telemetry", label: "telemetry", n: 4 },
    { id: "instruments", label: "live", n: 5 },
    { id: "contact", label: "contact", n: 6 },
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

      <main id="main">
        {/* 01 — Hero editorial: judul rapat, satu aksen, satu instrumen */}
        <section id="hero" className="hero" aria-labelledby="hero-h">
          <div className="hero__grid" aria-hidden="true" />

          <div className="hero__inner">
            <p className="hero__meta">
              <span>{site.login}</span>
              <span aria-hidden="true">·</span>
              <span>2017 — {asOf.slice(0, 4)}</span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.domains}</span>
            </p>

            <h1 id="hero-h" className="hero__name">
              {site.name}
            </h1>

            <div className="hero__cols">
              <p className="hero__statement">{t.hero.statement}</p>
              <dl className="hero__facts">
                <div>
                  <dt>{t.readout.contributions}</dt>
                  <dd className="tabular">{snapshot.contributions_12mo.total.toLocaleString("id-ID")}</dd>
                </div>
                <div>
                  <dt>{t.readout.repos}</dt>
                  <dd className="tabular">{snapshot.totals.owned}</dd>
                </div>
                <div>
                  <dt>{t.readout.languages}</dt>
                  <dd className="tabular">{Object.keys(snapshot.languages.by_language).length}</dd>
                </div>
              </dl>
            </div>

            <Parallax speed={0.04} max={18} className="hero__viz">
              <Spectrum3D
                series={seriesDays()}
                ariaLabel="Waterfall spektrum kontribusi GitHub 12 bulan terakhir, 368 hari"
                unitLabel="kontribusi"
              />
            </Parallax>
          </div>
        </section>

        {/* 02 — Readout strip */}
        <div className="wrap">
          <ReadoutStrip
            asOf={asOf}
            contributions={snapshot.contributions_12mo.total}
            repos={snapshot.totals.owned}
            languages={Object.keys(snapshot.languages.by_language).length}
            privateRepos={snapshot.totals.owned_private}
            labels={t.readout}
          />
        </div>

        {/* 03 — Karya terpilih */}
        <section id="works" className="section" aria-labelledby="works-h">
          <div className="wrap">
            <Reveal>
              <div className="section__head">
                <h2 id="works-h" className="section__h" data-n="02">
                  {t.works.heading}
                </h2>
                <div className="section__meta">
                  <span>
                    {featured.length} {t.works.of} {DOSSIERS.length}
                  </span>
                  <a href={`/${safeLocale}/work`} className="worklink">
                    {t.works.viewAll} →
                  </a>
                </div>
              </div>
            </Reveal>

            <div className="cards">
              {featured.map((d, i) => (
                <Reveal key={d.slug} delay={i * 60}>
                  <TiltCard>
                    <DossierCard dossier={d} locale={safeLocale} />
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 04 — Matriks kapabilitas */}
        <section id="capability" className="section" aria-labelledby="cap-h">
          <div className="wrap">
            <Reveal>
              <div className="section__head">
                <h2 id="cap-h" className="section__h" data-n="03">
                  {t.capability.heading}
                </h2>
                <div className="section__meta">
                  <span>
                    4 × 3 · {DOSSIERS.length} bukti tertaut
                  </span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <CapabilityMatrix locale={safeLocale} labels={t.capability} />
            </Reveal>
          </div>
        </section>

        {/* 05 — Telemetri */}
        <section id="telemetry" className="section" aria-labelledby="telem-h">
          <div className="wrap">
            <Reveal>
              <div className="section__head">
                <h2 id="telem-h" className="section__h" data-n="04">
                  {t.telemetry.heading}
                </h2>
                <div className="section__meta">
                  <span>
                    {t.telemetry.source} {asOf}
                  </span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Waterfall
                series={seriesDays()}
                languages={langs}
                totalBytes={snapshot.languages.total_bytes}
                labels={{ week: t.telemetry.week, lang: t.telemetry.lang }}
              />
            </Reveal>
          </div>
        </section>

        {/* 06 — Instrumen live */}
        <section id="instruments" className="section" aria-labelledby="inst-h">
          <div className="wrap">
            <Reveal>
              <div className="section__head">
                <h2 id="inst-h" className="section__h" data-n="05">
                  {t.instruments.heading}
                </h2>
                <div className="section__meta">
                  <span>
                    {t.instruments.probe} {domains.generated_at}
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="instruments">
              {liveHosts.map((h, i) => (
                <Reveal key={h.host} delay={i * 40}>
                  <a className="inst" href={h.final_url} target="_blank" rel="noreferrer">
                    <span className="inst__host">{h.host}</span>
                    <span className="inst__app">{h.app}</span>
                    <span className="inst__meta">
                      <span>● 200</span>
                      <span>
                        {h.ms} {t.instruments.ms}
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 07 — Kontak */}
        <section id="contact" className="section" aria-labelledby="contact-h">
          <div className="wrap">
            <Reveal>
              <Contact
                email={site.email}
                github={site.github}
                linkedin={site.linkedin}
                labels={t.contact}
              />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <a href={site.github}>{t.contact.github}</a>
          <a href={site.linkedin}>{t.contact.linkedin}</a>
          <a href={`/${safeLocale}/colophon`}>{t.nav.colophon}</a>
          <span className="footer__spacer" />
          <span className="mono-label">{asOf}</span>
        </div>
      </footer>

      <Rail items={railItems} />
    </div>
  );
}
