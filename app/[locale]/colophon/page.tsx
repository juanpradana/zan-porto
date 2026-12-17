import type { Metadata } from "next";
import { DICT } from "@/lib/i18n";
import { getSite } from "@/lib/data";
import type { Locale } from "@/lib/types";
import { Masthead } from "@/components/chrome/masthead";
import { CommandPalette } from "@/components/command-palette";
import { paletteItems } from "@/lib/palette";

const site = getSite();
export const metadata: Metadata = { title: "Kolofon" };
export function generateStaticParams() {
  return [{ locale: "id" }, { locale: "en" }];
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l: Locale = locale === "en" ? "en" : "id";
  const t = DICT[l];
  return (
    <div className="shell">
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
        labels={t.nav}
        search={
          <CommandPalette
            items={paletteItems(l)}
            labels={{ search: t.nav.search, ...t.palette }}
          />
        }
      />
      <main id="main" className="wrap">
        <section className="section" aria-labelledby="page-h">
          <div className="section__head">
            <h1 id="page-h" className="section__h">Kolofon</h1>
          </div>
          <p className="hero__statement">Bagaimana situs ini dibuat dan diukur — ditulis di fase P3.</p>
        </section>
      </main>
    </div>
  );
}
