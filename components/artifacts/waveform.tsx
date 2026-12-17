export interface WaveformProps {
  series: { d: string; n: number }[];
  label: string;
  footnote: string;
}

/** Gelombang dua sisi: tinggi = kontribusi hari itu. Varian visual dari 3D. */
export function Waveform({ series, label, footnote }: WaveformProps) {
  const W = 1200;
  const H = 220;
  const mid = H / 2;
  const max = Math.max(1, ...series.map((p) => p.n));
  const step = W / Math.max(1, series.length - 1);

  const top: string[] = [];
  const bottom: string[] = [];
  series.forEach((p, i) => {
    const x = i * step;
    const h = (p.n / max) * (mid - 10);
    top.push(`${x.toFixed(1)},${(mid - h).toFixed(1)}`);
    bottom.push(`${x.toFixed(1)},${(mid + h * 0.55).toFixed(1)}`);
  });

  const bars = series
    .map((p, i) => ({ i, n: p.n }))
    .filter((b) => b.n > 0);

  return (
    <figure className="art art--wave">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={label}>
        <line x1="0" x2={W} y1={mid} y2={mid} className="art__axis" />
        {bars.map((b) => {
          const x = b.i * step;
          const h = (b.n / max) * (mid - 10);
          return (
            <line
              key={b.i}
              x1={x}
              x2={x}
              y1={mid - h}
              y2={mid + h * 0.55}
              className="art__bar"
            />
          );
        })}
        <polyline points={top.join(" ")} className="art__line" />
        <polyline points={bottom.join(" ")} className="art__line art__line--soft" />
      </svg>
      <figcaption className="art__cap">
        <span className="mono-label">{label}</span>
        <span className="mono-label art__foot">{footnote}</span>
      </figcaption>
    </figure>
  );
}
