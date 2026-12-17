import type { SnapshotPoint } from "@/lib/data";

export interface WaterfallProps {
  series: SnapshotPoint[];
  labels: { week: string };
}

/** Kepadatan harian 53 minggu × 7 hari. Intensitas = kontribusi/hari. */
function level(n: number, max: number): number {
  if (n === 0) return 0;
  const ratio = n / Math.max(1, max);
  if (ratio < 0.15) return 1;
  if (ratio < 0.35) return 2;
  if (ratio < 0.6) return 3;
  return 4;
}

export function Waterfall({ series, labels }: WaterfallProps) {
  const max = Math.max(1, ...series.map((p) => p.n));

  const weeks: SnapshotPoint[][] = [];
  for (let i = 0; i < series.length; i += 7) weeks.push(series.slice(i, i + 7));

  return (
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
              if (!day) return <span key={di} className="waterfall__cell" data-level="empty" />;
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
  );
}
