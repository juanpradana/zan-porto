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
import { ARSIP } from "@/lib/content";

const site = getSite();

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { title: locale === "en" ? "Lab" : "Lab" };
}

export function generateStaticParams() {
  return [{ locale: "id" }, { locale: "en" }];
}

export default async function LabPage({ params }: { params: Promise<{ locale: string }> }) {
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
        <section id="lab" className="phead">
          <div className="wrap">
            <p className="phead__kicker mono-label">{l === "id" ? "03 — Lab & arsip" : "03 — Lab & archive"}</p>
            <h1 className="phead__title">
              {l === "id" ? "Alat yang dipakai, eksperimen yang berhenti." : "Tools in use, experiments stopped."}
            </h1>
            <p className="phead__lede">
              {l === "id"
                ? "Daftar ini bukan portofolio kedua. Isinya alat yang benar-benar dipakai di lapangan, dan eksperimen yang saya hentikan sebelum selesai — keduanya jujur."
                : "Not a second portfolio. Tools actually used in the field, and experiments stopped before finishing — both reported honestly."}
            </p>
          </div>
        </section>

        <section className="wrap lab">
          <div className="lab__legend mono-label">
            <span>{ARSIP.length} entri</span>
            <span>{l === "id" ? "status apa adanya" : "status as-is"}</span>
          </div>

          <ol className="lab__list">
            {ARSIP.map((a, i) => (
              <Reveal as="li" key={a.name} delay={i * 40}>
                <div className="lab__row" data-status={a.status[l] === "arsip" || a.status[l] === "archived" ? "archived" : "live"}>
                  <span className="lab__n mono-label">{String(i + 1).padStart(2, "0")}</span>
                  <span className="lab__name">{a.name}</span>
                  <span className="lab__kind mono-label">{a.kind[l]}</span>
                  <span className="lab__note">{a.note[l]}</span>
                  <span className="lab__status mono-label">{a.status[l]}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__inner">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href={`/${l}/work`} data-cursor="link">{t.nav.works}</a>
          <a href={`/${l}/colophon`} data-cursor="link">{t.nav.colophon}</a>
          <span className="footer__spacer" />
        </div>
      </footer>

      <SectionNav items={[{ id: "lab", label: "lab", n: "03" }]} />
    </div>
  );
}
