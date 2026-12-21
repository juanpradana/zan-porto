import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DICT } from "@/lib/i18n";
import { getSite } from "@/lib/data";
import { DOSSIERS, dossierBySlug } from "@/content/dossiers";
import type { Locale } from "@/lib/types";

import { Masthead } from "@/components/chrome/masthead";
import { CommandPalette } from "@/components/command-palette";
import { paletteItems } from "@/lib/palette";
import { SectionNav } from "@/components/chrome/section-nav";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { Cursor } from "@/components/motion/cursor";
import { Grain } from "@/components/motion/grain";
import { Reveal } from "@/components/reveal";
import { Stamp } from "@/components/primitives/stamp";
import { Shot } from "@/components/artifacts/shot";
import { shotForRepo, SHOTS_CAPTURED_AT } from "@/lib/shots";

const site = getSite();

export function generateStaticParams() {
  return DOSSIERS.flatMap((d) => [
    { locale: "id", slug: d.slug },
    { locale: "en", slug: d.slug },
  ]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const l: Locale = locale === "en" ? "en" : "id";
  const d = dossierBySlug(slug);
  if (!d) return { title: "404" };
  return {
    title: `${d.title[l]} — dossier`,
    description: d.problem[l].slice(0, 155),
  };
}

const T = {
  id: {
    problem: "Masalah",
    approach: "Pendekatan",
    outcome: "Hasil",
    stack: "Stack",
    redaksi: "Yang disensor",
    links: "Tautan",
    repo: "Repo",
    live: "Host",
    back: "← Indeks karya",
    next: "Berikutnya",
    prev: "Sebelumnya",
    approachBody:
      "Dibangun sebagai bagian dari pekerjaan berkelanjutan: alat ukur dan sistem yang menjalankannya ditulis bersama, bukan berurutan. Kode dan arsip pengukuran disimpan terpisah dari data orang lain.",
    notLive: "belum ada host publik",
  },
  en: {
    problem: "Problem",
    approach: "Approach",
    outcome: "Outcome",
    stack: "Stack",
    redaksi: "Redacted",
    links: "Links",
    repo: "Repository",
    live: "Host",
    back: "← Work index",
    next: "Next",
    prev: "Previous",
    approachBody:
      "Built inside ongoing work: measurement tooling and the systems that run it were written together, not in sequence. Code and measurement archives are kept apart from other people's data.",
    notLive: "no public host yet",
  },
} as const;

export default async function DossierPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const l: Locale = locale === "en" ? "en" : "id";
  const t = DICT[l];
  const d = dossierBySlug(slug);
  if (!d) notFound();

  const i = DOSSIERS.findIndex((x) => x.slug === d.slug);
  const prev = DOSSIERS[(i - 1 + DOSSIERS.length) % DOSSIERS.length]!;
  const next = DOSSIERS[(i + 1) % DOSSIERS.length]!;
  const c = T[l];
  const shot = shotForRepo(d.repo);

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
        <article className="dossier">
          <header className="dossier__head wrap">
            <p className="dossier__kicker mono-label">
              <a href={`/${l}/work`} className="worklink">{c.back}</a>
              <span aria-hidden="true">/</span>
              <span>{String(d.order).padStart(2, "0")}</span>
              <span aria-hidden="true">/</span>
              <span>{d.domain}</span>
            </p>

            <h1 className="dossier__title">{d.title[l]}</h1>

            <div className="dossier__badges">
              <Stamp variant={d.tier === "green" ? "public" : "redacted"} />
              <span className="mono-label">{d.repo}</span>
              {d.live ? (
                <a className="mono-label dossier__live" href={`https://${d.live}`} target="_blank" rel="noreferrer" data-cursor="link">
                  <span className="dossier__dot" aria-hidden="true" />{d.live}
                </a>
              ) : (
                <span className="mono-label">{c.notLive}</span>
              )}
            </div>

            {shot ? (
              <Shot
                shot={shot}
                alt={`Tangkapan layar ${d.title[l]}`}
                ratio="16 / 9"
                className="shot--hero"
                loading="eager"
              />
            ) : null}
            {shot ? (
              <p className="dossier__shotcap mono-label">
                {shot.host} · {l === "id" ? "dipotret" : "captured"} {SHOTS_CAPTURED_AT} · 1440×900
              </p>
            ) : null}
          </header>

          <section id="masalah" className="dossier__sec" aria-labelledby="h-masalah">
            <div className="wrap dossier__grid">
              <h2 id="h-masalah" className="dossier__label mono-label">{c.problem}</h2>
              <Reveal>
                <p className="dossier__lede">{d.problem[l]}</p>
              </Reveal>
            </div>
          </section>

          <section id="pendekatan" className="dossier__sec" aria-labelledby="h-pendekatan">
            <div className="wrap dossier__grid">
              <h2 id="h-pendekatan" className="dossier__label mono-label">{c.approach}</h2>
              <Reveal>
                <p className="dossier__body">{c.approachBody}</p>
              </Reveal>
            </div>
          </section>

          <section id="hasil" className="dossier__sec dossier__sec--outcome" aria-labelledby="h-hasil">
            <div className="wrap dossier__grid">
              <h2 id="h-hasil" className="dossier__label mono-label">{c.outcome}</h2>
              <Reveal>
                <p className="dossier__outcome">{d.outcome[l]}</p>
              </Reveal>
            </div>
          </section>

          <section id="stack" className="dossier__sec" aria-labelledby="h-stack">
            <div className="wrap dossier__grid">
              <h2 id="h-stack" className="dossier__label mono-label">{c.stack}</h2>
              <ul className="dossier__stack">
                {d.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </section>

          {d.redaksi ? (
            <section id="redaksi" className="dossier__sec dossier__sec--redact" aria-labelledby="h-redaksi">
              <div className="wrap dossier__grid">
                <h2 id="h-redaksi" className="dossier__label mono-label">{c.redaksi}</h2>
                <p className="dossier__body">{d.redaksi[l]}</p>
              </div>
            </section>
          ) : null}

          <section id="tautan" className="dossier__sec" aria-labelledby="h-tautan">
            <div className="wrap dossier__grid">
              <h2 id="h-tautan" className="dossier__label mono-label">{c.links}</h2>
              <div className="dossier__links">
                <a className="extlink" href={`https://github.com/juanpradana/${d.repo}`} target="_blank" rel="noreferrer" data-cursor="link">
                  {c.repo} <span className="mono-label" aria-hidden="true">↗</span>
                </a>
                {d.live ? (
                  <a className="extlink" href={`https://${d.live}`} target="_blank" rel="noreferrer" data-cursor="link">
                    {c.live} <span className="mono-label" aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </div>
          </section>
        </article>

        <nav className="dnav wrap" aria-label="Dossier lain">
          <a className="dnav__item" href={`/${l}/work/${prev.slug}`} data-cursor="link">
            <span className="mono-label">{c.prev}</span>
            <span className="dnav__t">{prev.title[l]}</span>
          </a>
          <a className="dnav__item dnav__item--next" href={`/${l}/work/${next.slug}`} data-cursor="link">
            <span className="mono-label">{c.next}</span>
            <span className="dnav__t">{next.title[l]}</span>
          </a>
        </nav>
      </main>

      <SectionNav
        items={[
          { id: "masalah", label: c.problem, n: "01" },
          { id: "pendekatan", label: c.approach, n: "02" },
          { id: "hasil", label: c.outcome, n: "03" },
          { id: "stack", label: c.stack, n: "04" },
          { id: "tautan", label: c.links, n: "05" },
        ]}
      />
    </div>
  );
}
