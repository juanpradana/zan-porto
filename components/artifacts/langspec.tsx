export interface LangSpecProps {
  langs: { name: string; bytes: number; pct: number }[];
  label: string;
  footnote: string;
}

/** Kolom vertikal berskala — distribusi byte, bukan persen karangan. */
export function LangSpec({ langs, label, footnote }: LangSpecProps) {
  const max = Math.max(...langs.map((l) => l.bytes), 1);
  return (
    <figure className="art art--spec">
      <div className="art__cols" role="img" aria-label={label}>
        {langs.map((l) => (
          <div className="art__col" key={l.name}>
            <span className="art__colval mono">{l.pct.toFixed(1)}%</span>
            <span className="art__colbar" style={{ height: `${Math.max(4, (l.bytes / max) * 100)}%` }} />
            <span className="art__colname mono-label">{l.name}</span>
          </div>
        ))}
      </div>
      <figcaption className="art__cap">
        <span className="mono-label">{label}</span>
        <span className="mono-label art__foot">{footnote}</span>
      </figcaption>
    </figure>
  );
}
