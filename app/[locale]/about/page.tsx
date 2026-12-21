import type { Metadata } from "next";

import { DICT } from "@/lib/i18n";
import { getSite } from "@/lib/data";
import type { Locale } from "@/lib/types";

import { Masthead } from "@/components/chrome/masthead";
import { CommandPalette } from "@/components/command-palette";
import { paletteItems } from "@/lib/palette";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { Cursor } from "@/components/motion/cursor";
import { Grain } from "@/components/motion/grain";
import { SectionNav } from "@/components/chrome/section-nav";
import { Reveal } from "@/components/reveal";

const site = getSite();

import { getSnapshot } from "@/lib/data";
import { FIELDS, PROFILE } from "@/lib/content";

const snapshot = getSnapshot();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "About" : "Tentang" };
}

export function generateStaticParams() {
  return [{ locale: "id" }, { locale: "en" }];
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l: Locale = locale === "en" ? "en" : "id";
  const t = DICT[l];
  const asOf = snapshot.generated_at;

  return (
    <div className="shell">
      <ScrollProgress />
      <Cursor />
      <Grain />
      <Masthead
        name={site.name}
        domainLine={t.hero.domains}
        locale={l}
        links={{
          works: `/${l}/work`,
          lab: `/${l}/lab`,
          about: `/${l}/about`,
          colophon: `/${l}/colophon`,
          other: l === "id" ? "en" : "id",
        }}
        labels={{ ...t.nav }}
        search={<CommandPalette items={paletteItems(l)} labels={{ search: t.nav.search, ...t.palette }} />}
      />

      <main id="main">
        <section id="about" className="phead">
          <div className="wrap">
            <p className="phead__kicker mono-label">{l === "id" ? "04 — Tentang" : "04 — About"}</p>
            <h1 className="phead__title">{l === "id" ? "Alat ukur dulu, baru kode." : "Instrument first, code second."}</h1>
            <p className="phead__lede">
              {l === "id"
                ? "Saya bekerja di persimpangan pengukuran dan perangkat lunak: spektrum frekuensi radio, firmware, sistem data, dan riset kuantitatif."
                : "I work where measurement meets software: radio spectrum, firmware, data systems, and quantitative research."}
            </p>
          </div>
        </section>

        <section className="wrap about">
          <div className="about__grid">
            {FIELDS.map((f, i) => (
              <Reveal key={f.slug} delay={i * 60}>
                <article className="fieldcard">
                  <p className="fieldcard__n mono-label">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="fieldcard__name">{f.name[l]}</h2>
                  <p className="fieldcard__line mono-label">{f.line[l]}</p>
                  <p className="fieldcard__body">{f.body[l]}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <dl className="facts">
            {PROFILE.map((p) => (
              <div className="facts__row" key={p.k[l]}>
                <dt className="mono-label">{p.k[l]}</dt>
                <dd>{p.v[l]}</dd>
              </div>
            ))}
            <div className="facts__row">
              <dt className="mono-label">{l === "id" ? "Kontribusi 12 bulan" : "Contributions, 12 months"}</dt>
              <dd className="tabular">
                {snapshot.contributions_12mo.total.toLocaleString(l === "id" ? "id-ID" : "en-US")}
                <span className="mono-label"> · github-snapshot {asOf}</span>
              </dd>
            </div>
          </dl>

          <div className="about__cta">
            <p>
              {l === "id"
                ? "Kalau ada pekerjaan yang menyentuh spektrum, firmware, atau data — lebih cepat lewat email."
                : "If the work touches spectrum, firmware, or data — email is fastest."}
            </p>
            <a className="cta cta--big" href={`mailto:${site.email}`} data-cursor="link">
              {site.email}
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href={site.github} data-cursor="link">{t.contact.github}</a>
          <a href={site.linkedin} data-cursor="link">{t.contact.linkedin}</a>
          <span className="footer__spacer" />
          <span className="mono-label">{asOf}</span>
        </div>
      </footer>

      <SectionNav items={[{ id: "about", label: l === "id" ? "tentang" : "about", n: "04" }]} />
    </div>
  );
}
