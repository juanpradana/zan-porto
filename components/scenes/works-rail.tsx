"use client";

import { useEffect, useState } from "react";

import type { Dossier } from "@/content/dossiers";
import type { Locale } from "@/lib/types";
import { usePinProgress, useReducedMotion } from "@/lib/motion/hooks";

import { Stamp } from "@/components/primitives/stamp";
import { Shot } from "@/components/artifacts/shot";
import { shotForRepo } from "@/lib/shots";

export interface WorksRailProps {
  dossiers: Dossier[];
  locale: Locale;
  labels: {
    hasil: string;
    of: string;
    viewAll: string;
    hint: string;
    heading: string;
    notLive: string;
  };
  hrefAll: string;
}

/**
 * Rail karya: bagian dipin setinggi beberapa layar, kartu bergerak horizontal
 * mengikuti gulir. Di layar sempit atau saat prefers-reduced-motion, rail
 * runtuh menjadi daftar vertikal biasa (tanpa pin, tanpa transform).
 */
export function WorksRail({ dossiers, locale, labels, hrefAll }: WorksRailProps) {
  const reduced = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  const [ref, p] = usePinProgress<HTMLDivElement>();

  useEffect(() => {
    const decide = () => setPinned(window.innerWidth >= 900 && !reduced);
    decide();
    window.addEventListener("resize", decide);
    return () => window.removeEventListener("resize", decide);
  }, [reduced]);

  const n = dossiers.length;

  return (
    <section
      id="works"
      className="wrail"
      data-pinned={pinned ? "on" : "off"}
      style={{ ["--wrail-count" as string]: n }}
      aria-labelledby="works-h"
    >
      <div className="wrail__viewport" ref={ref}>
        <div className="wrail__sticky">
          <div className="wrail__head">
            <h2 id="works-h" className="section__h" data-n="02">
              {labels.heading}
            </h2>
            <div className="wrail__meta">
              <span className="mono-label">
                {n} {labels.of}
              </span>
              <span className="wrail__count mono-label">
                {String(Math.min(n, Math.round(p * (n - 1)) + 1)).padStart(2, "0")}
                <span aria-hidden="true"> / {String(n).padStart(2, "0")}</span>
              </span>
              <a href={hrefAll} className="worklink" data-cursor="link">
                {labels.viewAll} →
              </a>
            </div>
          </div>

          <div className="wrail__window">
            <ol
              className="wrail__track"
              style={{ transform: `translate3d(calc(var(--p, 0) * -1 * (100% - 100vw)), 0, 0)`, ["--p" as string]: pinned ? p : 0 }}
            >
              {dossiers.map((d) => (
                <li className="wrail__item" key={d.slug}>
                  <article className="wcard">
                    <div className="wcard__top">
                      <span className="wcard__num mono-label">
                        {String(d.order).padStart(2, "0")}
                      </span>
                      <span className="wcard__domain mono-label">{d.domain}</span>
                      <Stamp variant={d.tier === "green" ? "public" : "redacted"} />
                    </div>

                    <Shot
                      shot={shotForRepo(d.repo)}
                      alt={`Tangkapan layar ${d.title[locale]}`}
                      ratio="16 / 10"
                    />

                    <h3 className="wcard__title">{d.title[locale]}</h3>
                    <p className="wcard__problem">{d.problem[locale]}</p>

                    <p className="wcard__outcome">
                      <span className="mono-label">{labels.hasil}</span>
                      <span>{d.outcome[locale]}</span>
                    </p>

                    <div className="wcard__foot">
                      <ul className="wcard__stack">
                        {d.stack.slice(0, 4).map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                      {d.live ? (
                        <a
                          className="wcard__live"
                          href={`https://${d.live}`}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="link"
                        >
                          <span className="wcard__dot" aria-hidden="true" />
                          {d.live}
                        </a>
                      ) : (
                        <span className="wcard__offline mono-label">{labels.notLive}</span>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>

          <div className="wrail__progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${pinned ? Math.max(0.02, p) : 0})` }} />
          </div>

          <p className="wrail__hint mono-label">{labels.hint}</p>
        </div>
      </div>
    </section>
  );
}
