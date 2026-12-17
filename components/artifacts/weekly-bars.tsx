export interface WeeklyBarsProps {
  /** Seri harian mentah (368 hari). */
  series: { d: string; n: number }[];
  /** Label aksesibel. */
  label: string;
  /** Satuan untuk tooltip teks. */
  unit: string;
}

/**
 * Batang mingguan datar: 53 kolom, tinggi = total kontribusi satu minggu.
 *
 * Sengaja 2D. Proyeksi 3D atas 368 titik terlihat seperti bangun geometri
 * yang tidak proporsional pada tinggi hero, jadi bentuk yang menang adalah
 * grafik batang biasa: lebar kolom seragam, garis dasar tegas, tanpa perspektif.
 */
export function WeeklyBars({ series, label, unit }: WeeklyBarsProps) {
  const weeks: { from: string; total: number }[] = [];
  for (let i = 0; i < series.length; i += 7) {
    const chunk = series.slice(i, i + 7);
    weeks.push({
      from: chunk[0]?.d ?? "",
      total: chunk.reduce((s, p) => s + p.n, 0),
    });
  }

  const max = Math.max(1, ...weeks.map((w) => w.total));
  const peak = weeks.reduce((a, b) => (b.total > a.total ? b : a), weeks[0]!);
  const monthEvery = 9;

  return (
    <figure className="wbars" aria-label={label}>
      <div className="wbars__plot" role="img" aria-label={`${label} — puncak ${peak.total} ${unit}`}>
        {weeks.map((w, i) => (
          <span className="wbars__col" key={w.from}>
            <span
              className="wbars__bar"
              style={{ height: `${Math.max(2, (w.total / max) * 100)}%` }}
              title={`${w.from} · ${w.total} ${unit}`}
            />
          </span>
        ))}
      </div>

      <div className="wbars__axis" aria-hidden="true">
        {weeks.map((w, i) => (
          <span className="wbars__tick" key={w.from}>
            {i % monthEvery === 0 && w.from
              ? new Date(w.from).toLocaleDateString("id-ID", { month: "short", year: "2-digit" })
              : ""}
          </span>
        ))}
      </div>

      <figcaption className="wbars__cap mono-label">
        <span>
          {weeks.length} minggu · {series.length} hari
        </span>
        <span>
          puncak {peak.total} {unit}
        </span>
      </figcaption>
    </figure>
  );
}
