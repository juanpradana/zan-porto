import { SplitText } from "@/components/motion/split-text";
import { Counter } from "@/components/motion/counter";
import { Marquee } from "@/components/motion/marquee";
import { WeeklyBars } from "@/components/artifacts/weekly-bars";

export interface HeroProps {
  name: string;
  login: string;
  since: string;
  domainLine: string;
  statement: string;
  facts: { label: string; value: number }[];
  series: { d: string; n: number }[];
  marquee: string[];
  cue: string;
  ariaTrace: string;
  unitTrace: string;
}

/**
 * Scene 01 — hero satu layar: meta mono, judul dipecah per kata, pernyataan
 * serif, tiga angka dengan penggulung, instrumen 3D, dan pita host hidup.
 */
export function Hero({
  name,
  login,
  since,
  domainLine,
  statement,
  facts,
  series,
  marquee,
  cue,
  ariaTrace,
  unitTrace,
}: HeroProps) {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-h">
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__inner">
        <p className="hero__meta">
          <span>{login}</span>
          <span aria-hidden="true">/</span>
          <span>{since}</span>
          <span aria-hidden="true">/</span>
          <span>{domainLine}</span>
        </p>

        <SplitText as="h1" className="hero__name" text={name} stagger={70} delay={80} />

        <div className="hero__cols">
          <p className="hero__statement">{statement}</p>

          <dl className="hero__facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>
                  <Counter value={f.value} className="tabular" />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__viz">
          <WeeklyBars series={series} label={ariaTrace} unit={unitTrace} />
        </div>

        <p className="hero__cue mono-label">
          <span className="hero__cue-line" aria-hidden="true" />
          {cue}
        </p>
      </div>

      <Marquee items={marquee} duration={48} label="Sistem yang berjalan" />
    </section>
  );
}
