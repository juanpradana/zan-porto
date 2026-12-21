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

import { ScrollProgress } from "@/components/motion/scroll-progress";
import { Cursor } from "@/components/motion/cursor";
import { Grain } from "@/components/motion/grain";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

import { Masthead } from "@/components/chrome/masthead";
import { SectionNav } from "@/components/chrome/section-nav";
import { CommandPalette } from "@/components/command-palette";
import { paletteItems } from "@/lib/palette";

import { Hero } from "@/components/scenes/hero";
import { InstrumentBand } from "@/components/scenes/instrument-band";
import { Waveform } from "@/components/artifacts/waveform";
import { Network } from "@/components/artifacts/network";
import { LangSpec } from "@/components/artifacts/langspec";
import { Fields } from "@/components/scenes/fields";
import { WorksRail } from "@/components/scenes/works-rail";
import { CapabilityMatrix } from "@/components/capability-matrix";
import { Waterfall } from "@/components/waterfall";
import { ReadoutStrip } from "@/components/readout-strip";
import { Contact } from "@/components/contact";

const site = getSite();
const snapshot = getSnapshot();
const domains = getDomains();
const langs = languageShares(6);

const liveHosts = domains.hosts.filter(
  (h) => h.visibility === "showcase" && h.status === 200,
);

const NAV = (l: Locale) => [
  { id: "hero", label: "hero", n: "01" },
  { id: "works", label: l === "id" ? "karya" : "work", n: "02" },
  { id: "capability", label: l === "id" ? "matriks" : "matrix", n: "03" },
  { id: "telemetry", label: l === "id" ? "telemetri" : "telemetry", n: "04" },
  { id: "instruments", label: "live", n: "05" },
  { id: "contact", label: l === "id" ? "kontak" : "contact", n: "06" },
];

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
  const asOf = snapshot.generated_at;
  const featured = featuredDossiers();
  const totalContrib = snapshot.contributions_12mo.total;
  const owned = snapshot.totals.owned;
  const featuredSix = featured.length;
  const band = [
    {
      label: t.readout.contributions,
      value: Math.min(1, totalContrib / 1200),
      readout: totalContrib.toLocaleString("id-ID"),
      footnote: "12 bulan",
    },
    {
      label: t.readout.private,
      value: snapshot.totals.owned_private / Math.max(1, owned),
      readout: String(snapshot.totals.owned_private),
      footnote: `dari ${owned}`,
    },
    {
      label: t.readout.languages,
      value: Math.min(1, Object.keys(snapshot.languages.by_language).length / 32),
      readout: String(Object.keys(snapshot.languages.by_language).length),
      footnote: "byte nyata",
    },
    {
      label: "commit publik",
      value: snapshot.contributions_12mo.commits_public / Math.max(1, totalContrib),
      readout: String(snapshot.contributions_12mo.commits_public),
      footnote: "sisa: privat",
    },
  ];

  return (
    <div className="shell">
      <ScrollProgress />
      <Cursor />
      <Grain />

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
        labels={{ ...t.nav }}
        search={
          <CommandPalette
            items={paletteItems(safeLocale)}
            labels={{ search: t.nav.search, ...t.palette }}
          />
        }
      />

      <main id="main">
        {/* 01 */}
        <Hero
          name={site.name}
          login={site.login}
          since={`2017 — ${asOf.slice(0, 4)}`}
          domainLine={t.hero.domains}
          statement={t.hero.statement}
          facts={[
            { label: t.readout.contributions, value: snapshot.contributions_12mo.total },
            { label: t.readout.repos, value: snapshot.totals.owned },
            { label: t.readout.languages, value: Object.keys(snapshot.languages.by_language).length },
          ]}
          marquee={liveHosts.map((h) => h.host)}
          cue={t.hero.cue}
          marqueeLabel={safeLocale === "id" ? "Sistem yang berjalan" : "Systems running"}
          mapPins={liveHosts.map((h, i) => ({
            label: h.host.split(".")[0] ?? h.host,
            x: ((i % 5) - 2) * 0.9 + (i % 2 ? 0.45 : -0.35),
            phase: (i * 0.137) % 1,
          }))}
          mapHud={{
            mode:
              safeLocale === "id"
                ? `${liveHosts.length} pin · bidang tanpa tepi`
                : `${liveHosts.length} pins · edgeless plane`,
          }}
        />

        <InstrumentBand items={band} asOf={asOf} />

        {/* 02 */}
        <WorksRail
          dossiers={featured}
          locale={safeLocale}
          labels={{
            hasil: t.works.hasil,
            of: `${t.works.of} ${DOSSIERS.length}`,
            viewAll: t.works.viewAll,
            hint: t.works.hint,
            heading: t.works.heading,
            notLive: t.works.notLive,
          }}
          hrefAll={`/${safeLocale}/work`}
        />

        {/* readout ledger */}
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

        {/* 03 */}
        <section id="capability" className="section" aria-labelledby="cap-h">
          <div className="wrap">
            <Reveal>
              <div className="section__head">
                <h2 id="cap-h" className="section__h" data-n="03">
                  {t.capability.heading}
                </h2>
                <div className="section__meta">
                  <span>4 × 3</span>
                  <span>{DOSSIERS.length} bukti tertaut</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <CapabilityMatrix locale={safeLocale} labels={t.capability} />
            </Reveal>
          </div>
        </section>

        <section id="fields" className="section section--fields" aria-labelledby="fields-h">
          <div className="wrap">
            <Reveal>
              <div className="section__head">
                <h2 id="fields-h" className="section__h" data-n="03b">
                  {safeLocale === "id" ? "Empat bidang" : "Four fields"}
                </h2>
                <div className="section__meta">
                  <span>{t.hero.domains}</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Fields
                heading={
                  safeLocale === "id"
                    ? "poster generatif — tiap pola diisi satu angka nyata dari snapshot"
                    : "generative posters — each pattern filled with a real number from the snapshot"
                }
                items={
                  safeLocale === "id"
                    ? [
                        { kind: "spectrum", index: "S", title: "Spektrum", caption: "okupansi kanal", density: 0.55 },
                        { kind: "embedded", index: "E", title: "Embedded", caption: "pin & jalur", density: 0.6 },
                        { kind: "data", index: "D", title: "Data & GIS", caption: "matriks titik", density: 0.5 },
                        { kind: "quant", index: "Q", title: "Kuantitatif", caption: "seri harga", density: 0.45 },
                      ]
                    : [
                        { kind: "spectrum", index: "S", title: "Spectrum", caption: "channel occupancy", density: 0.55 },
                        { kind: "embedded", index: "E", title: "Embedded", caption: "pins & traces", density: 0.6 },
                        { kind: "data", index: "D", title: "Data & GIS", caption: "point matrix", density: 0.5 },
                        { kind: "quant", index: "Q", title: "Quantitative", caption: "price series", density: 0.45 },
                      ]
                }
              />
            </Reveal>
          </div>
        </section>

        {/* 04 */}
        <section id="telemetry" className="section" aria-labelledby="telem-h">
          <div className="wrap">
            <Reveal>
              <div className="section__head">
                <h2 id="telem-h" className="section__h" data-n="04">
                  {t.telemetry.heading}
                </h2>
                <div className="section__meta">
                  <span>{t.telemetry.source}</span>
                  <span>{asOf}</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Waterfall series={seriesDays()} labels={{ week: t.telemetry.week }} />
            </Reveal>

            <Reveal delay={120}>
              <div className="bento">
                <div className="bento__wide">
                  <Waveform
                    series={seriesDays()}
                    label={safeLocale === "id" ? "gelombang 368 hari" : "368-day wave"}
                    footnote={asOf}
                  />
                </div>
                <div>
                  <LangSpec
                    langs={langs}
                    label={t.telemetry.lang}
                    footnote={`${(snapshot.languages.total_bytes / 1048576).toFixed(1)} MiB`}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 05 */}
        <section id="instruments" className="section" aria-labelledby="inst-h">
          <div className="wrap">
            <Reveal>
              <div className="section__head">
                <h2 id="inst-h" className="section__h" data-n="05">
                  {t.instruments.heading}
                </h2>
                <div className="section__meta">
                  <span>{t.instruments.probe}</span>
                  <span>{domains.generated_at}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="bento bento--net">
                <Network
                  nodes={liveHosts.map((h) => ({ host: h.host, app: h.app, ms: h.ms }))}
                  apex={site.deploy_host}
                  label={safeLocale === "id" ? "topologi host" : "host topology"}
                />
              </div>
            </Reveal>

            <ul className="live">
              {liveHosts.map((h, i) => (
                <Reveal as="li" key={h.host} delay={i * 40}>
                  <TiltCard max={2}>
                    <a className="live__row" href={h.final_url} target="_blank" rel="noreferrer" data-cursor="link">
                      <span className="live__n mono-label">{String(i + 1).padStart(2, "0")}</span>
                      <span className="live__app">{h.app}</span>
                      <span className="live__host mono-label">{h.host}</span>
                      <span className="live__status mono-label">
                        <span className="live__dot" aria-hidden="true" />200
                      </span>
                      <span className="live__ms mono-label">{h.ms} ms</span>
                    </a>
                  </TiltCard>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* 06 */}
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
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href={site.github} data-cursor="link">{t.contact.github}</a>
          <a href={site.linkedin} data-cursor="link">{t.contact.linkedin}</a>
          <a href={`/${safeLocale}/colophon`} data-cursor="link">{t.nav.colophon}</a>
          <span className="footer__spacer" />
          <span className="mono-label">{asOf}</span>
        </div>
      </footer>

      <SectionNav items={NAV(safeLocale)} />
    </div>
  );
}
