import type { Metadata } from "next";

import { DICT } from "@/lib/i18n";
import { getSite } from "@/lib/data";
import { DOSSIERS } from "@/content/dossiers";
import type { Locale } from "@/lib/types";

import { Masthead } from "@/components/chrome/masthead";
import { CommandPalette } from "@/components/command-palette";
import { paletteItems } from "@/lib/palette";
import { DossierCard } from "@/components/dossier-card";

const site = getSite();

export const metadata: Metadata = { title: "Karya" };

export function generateStaticParams() {
  return [{ locale: "id" }, { locale: "en" }];
}

export default async function WorkIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = locale === "en" ? "en" : "id";
  const t = DICT[safeLocale];
  const sorted = [...DOSSIERS].sort((a, b) => a.order - b.order);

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

      <main id="main" className="wrap">
        <section className="section" aria-labelledby="work-h">
          <div className="section__head">
            <h1 id="work-h" className="section__h">{t.works.heading}</h1>
            <div className="section__meta mono-label">
              {DOSSIERS.length} {t.works.of} {DOSSIERS.length}
            </div>
          </div>

          <div className="cards">
            {sorted.map((d) => (
              <DossierCard key={d.slug} dossier={d} locale={safeLocale} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
