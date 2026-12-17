export interface DialProps {
  /** 0..1 — posisi jarum. */
  value: number;
  label: string;
  readout: string;
  footnote: string;
}

/** Dial ukur 240°: 25 tick, busur nilai, jarum. SVG murni. */
export function Dial({ value, label, readout, footnote }: DialProps) {
  const v = Math.min(1, Math.max(0, value));
  const start = -210;
  const sweep = 240;
  const angle = start + sweep * v;

  const ticks = Array.from({ length: 25 }, (_, i) => {
    const a = ((start + (sweep * i) / 24) * Math.PI) / 180;
    const major = i % 6 === 0;
    const r1 = major ? 84 : 90;
    const r2 = 100;
    return {
      x1: 120 + Math.cos(a) * r1,
      y1: 120 + Math.sin(a) * r1,
      x2: 120 + Math.cos(a) * r2,
      y2: 120 + Math.sin(a) * r2,
      major,
      i,
    };
  });

  const arcR = 72;
  const a0 = (start * Math.PI) / 180;
  const a1 = ((start + sweep * v) * Math.PI) / 180;
  const large = sweep * v > 180 ? 1 : 0;
  const arc = `M ${120 + Math.cos(a0) * arcR} ${120 + Math.sin(a0) * arcR} A ${arcR} ${arcR} 0 ${large} 1 ${120 + Math.cos(a1) * arcR} ${120 + Math.sin(a1) * arcR}`;

  return (
    <figure className="art art--dial">
      <svg viewBox="0 0 240 176" role="img" aria-label={`${label}: ${readout}`}>
        <g className="art__ticks">
          {ticks.map((t) => (
            <line
              key={t.i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              className={t.major ? "art__tick art__tick--major" : "art__tick"}
            />
          ))}
        </g>
        <path d={arc} className="art__arc" fill="none" />
        <g transform={`rotate(${angle} 120 120)`}>
          <line x1="120" y1="120" x2="120" y2="52" className="art__needle" />
        </g>
        <circle cx="120" cy="120" r="5" className="art__hub" />
        <text x="120" y="150" textAnchor="middle" className="art__big">
          {readout}
        </text>
      </svg>
      <figcaption className="art__cap">
        <span className="mono-label">{label}</span>
        <span className="mono-label art__foot">{footnote}</span>
      </figcaption>
    </figure>
  );
}
