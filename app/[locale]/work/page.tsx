import type { Metadata } from "next";

import { DICT } from "@/lib/i18n";
import { getSite } from "@/lib/data";
import { DOSSIERS } from "@/content/dossiers";
import { WORK_PAGE } from "@/lib/content";
import type { Locale } from "@/lib/types";

import { Masthead } from "@/components/chrome/masthead";
import { CommandPalette } from "@/components/command-palette";
import { paletteItems } from "@/lib/palette";
import { SectionNav } from "@/components/chrome/section-nav";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { Cursor } from "@/components/motion/cursor";
import { Grain } from "@/components/motion/grain";
import { WorkIndex } from "@/components/scenes/work-index";

const site = getSite();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "Work" : "Karya" };
}

export function generateStaticParams() {
  return [{ locale: "id" }, { locale: "en" }];
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l: Locale = locale === "en" ? "en" : "id";
  const t = DICT[l];
  const sorted = [...DOSSIERS].sort((a, b) => a.order - b.order);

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
        search={
          <CommandPalette items={paletteItems(l)} labels={{ search: t.nav.search, ...t.palette }} />
        }
      />

      <main id="main">
        <section id="work" className="phead">
          <div className="wrap">
            <p className="phead__kicker mono-label">02 — {WORK_PAGE.title[l]}</p>
            <h1 className="phead__title">{WORK_PAGE.title[l]}</h1>
            <p className="phead__lede">{WORK_PAGE.lede[l]}</p>
          </div>
        </section>

        <div className="wrap">
          <WorkIndex
            dossiers={sorted}
            locale={l}
            labels={{ all: WORK_PAGE.all[l], hasil: t.works.hasil, of: t.works.of }}
          />
        </div>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href={`/${l}/colophon`} data-cursor="link">{t.nav.colophon}</a>
          <span className="footer__spacer" />
        </div>
      </footer>

      <SectionNav
        items={[
          { id: "work", label: "indeks", n: "02" },
        ]}
      />
    </div>
  );
}
