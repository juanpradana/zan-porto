import { Fragment } from "react";

import { formatId, pct } from "@/lib/format";
import type { LanguageShare, SnapshotPoint } from "@/lib/data";

export interface WaterfallProps {
  series: SnapshotPoint[];
  languages: LanguageShare[];
  totalBytes: number;
  labels: { week: string; lang: string };
}

/** 7 hari × 53 minggu. Intensitas = kontribusi/hari, bukan warna acak. */
const LEVELS = 5;

function level(n: number, max: number): number {
  if (n === 0) return 0;
  const ratio = n / Math.max(1, max);
  if (ratio < 0.15) return 1;
  if (ratio < 0.35) return 2;
  if (ratio < 0.6) return 3;
  return 4;
}

export function Waterfall({ series, languages, totalBytes, labels }: WaterfallProps) {
  const max = Math.max(1, ...series.map((p) => p.n));

  // Kelompokkan ke kolom mingguan (7 hari per kolom), dimulai dari hari pertama seri.
  const weeks: SnapshotPoint[][] = [];
  for (let i = 0; i < series.length; i += 7) {
    weeks.push(series.slice(i, i + 7));
  }

  return (
    <div className="waterfall">
      <figure className="waterfall__figure">
        <div
          className="waterfall__grid"
          role="img"
          aria-label={`Aktivitas harian ${series.length} hari terakhir, maksimum ${max} kontribusi per hari`}
        >
          {weeks.map((week, wi) => (
            <div className="waterfall__col" key={wi}>
              {Array.from({ length: 7 }).map((_, di) => {
                const day = week[di];
                if (!day) {
                  return <span key={di} className="waterfall__cell" data-level="empty" />;
                }
                return (
                  <span
                    key={di}
                    className="waterfall__cell"
                    data-level={level(day.n, max)}
                    title={`${day.d} · ${day.n}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <figcaption className="waterfall__cap mono-label">
          {weeks.length} {labels.week} · {series.length} d
        </figcaption>
      </figure>

      <div className="langbars">
        <p className="mono-label langbars__title">{labels.lang}</p>
        {languages.map((l) => (
          <div className="langbar" key={l.name}>
            <span className="langbar__name mono">{l.name}</span>
            <span className="langbar__track">
              <span
                className="langbar__fill"
                style={{ width: `${Math.max(1, l.pct)}%` }}
                aria-hidden="true"
              />
            </span>
            <span className="langbar__pct mono tabular">{pct(l.bytes, totalBytes, 1)}</span>
          </div>
        ))}
        <p className="langbars__total mono-label">
          {formatId(totalBytes / 1048576, 1)} MiB · byte nyata
        </p>
      </div>
    </div>
  );
}

export { LEVELS, Fragment };
