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
import { COLOPHON } from "@/lib/content";

const snapshot = getSnapshot();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "Colophon" : "Kolofon" };
}

export function generateStaticParams() {
  return [{ locale: "id" }, { locale: "en" }];
}

export default async function ColophonPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l: Locale = locale === "en" ? "en" : "id";
  const t = DICT[l];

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
        <section id="colophon" className="phead">
          <div className="wrap">
            <p className="phead__kicker mono-label">{l === "id" ? "05 — Kolofon" : "05 — Colophon"}</p>
            <h1 className="phead__title">
              {l === "id" ? "Bagaimana situs ini dibuat dan diukur." : "How this site is built and measured."}
            </h1>
            <p className="phead__lede">
              {l === "id"
                ? "Setiap angka berasal dari berkas yang di-commit ke repo, bukan dari API saat halaman dibuka."
                : "Every number comes from files committed to the repo, never an API call at page load."}
            </p>
          </div>
        </section>

        <section className="wrap colo">
          <div className="colo__block">
            <h2 className="colo__h mono-label">{l === "id" ? "Tumpukan" : "Stack"}</h2>
            <dl className="colo__list">
              {COLOPHON.stack[l].map(([k, v]) => (
                <div key={k} className="colo__row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="colo__block">
            <h2 className="colo__h mono-label">{l === "id" ? "Dari mana angkanya" : "Where the numbers come from"}</h2>
            <dl className="colo__list">
              {COLOPHON.numbers[l].map(([k, v]) => (
                <div key={k} className="colo__row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="colo__note mono-label">
              {l === "id" ? "snapshot" : "snapshot"} {snapshot.generated_at} · {snapshot.totals.repos_reachable} repo terbaca
            </p>
          </div>

          <div className="colo__block colo__block--privacy">
            <h2 className="colo__h mono-label">{l === "id" ? "Batas" : "Boundaries"}</h2>
            <p>
              {l === "id"
                ? "Situs ini tidak memuat identitas institusi, posisi, maupun isi pekerjaan yang bersifat rahasia. Yang ditampilkan hanya bidang kerja dan sistem yang bisa diverifikasi publik."
                : "This site carries no institutional identity, no job titles, and no confidential work content. It shows only the field of work and systems that can be publicly verified."}
            </p>
            <p className="mono-label">
              {l === "id" ? "audit otomatis" : "automated gate"}: scripts/privacy-audit.mjs → 0 temuan
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href={site.github} data-cursor="link">{t.contact.github}</a>
          <span className="footer__spacer" />
          <span className="mono-label">{snapshot.generated_at}</span>
        </div>
      </footer>

      <SectionNav items={[{ id: "colophon", label: l === "id" ? "kolofon" : "colophon", n: "05" }]} />
    </div>
  );
}
