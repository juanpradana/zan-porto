import { SplitText } from "@/components/motion/split-text";
import { Counter } from "@/components/motion/counter";
import { Marquee } from "@/components/motion/marquee";
import { MapField } from "@/components/artifacts/mapfield";

export interface HeroProps {
  name: string;
  login: string;
  since: string;
  domainLine: string;
  statement: string;
  facts: { label: string; value: number }[];
  marquee: string[];
  cue: string;
  marqueeLabel: string;
  mapPins: { label: string; x: number; phase: number }[];
  mapHud: { mode: string };
}

/**
 * Scene 01 — hero di atas bidang 3D tanpa tepi.
 *
 * Teks menempati lapisan paling depan; di belakangnya lantai grid perspektif
 * yang mengalir terus (kamera maju, pointer menggeser yaw/pitch). Tidak ada
 * bingkai: bidangnya memenuhi layar dan tidak punya tepi.
 */
export function Hero({
  name,
  login,
  since,
  domainLine,
  statement,
  facts,
  marquee,
  cue,
  marqueeLabel,
  mapPins,
  mapHud,
}: HeroProps) {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-h">
      <div className="hero__map">
        <MapField pins={mapPins} hud={mapHud} />
      </div>

      <div className="hero__scrim" aria-hidden="true" />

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

        <p className="hero__cue mono-label">
          <span className="hero__cue-line" aria-hidden="true" />
          {cue}
        </p>
      </div>

      <div className="hero__marquee">
        <Marquee items={marquee} duration={64} label={marqueeLabel} />
      </div>
    </section>
  );
}
