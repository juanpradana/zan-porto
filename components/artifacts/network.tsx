export interface NetworkNode {
  host: string;
  app: string;
  ms: number;
}

export interface NetworkProps {
  nodes: NetworkNode[];
  apex: string;
  label: string;
}

/** Rasi bintang: apex di pusat, 8 host mengelilingi, busur = tautan. */
export function Network({ nodes, apex, label }: NetworkProps) {
  const W = 520;
  const H = 360;
  const cx = W / 2;
  const cy = H / 2;
  const R = 132;

  const pts = nodes.map((n, i) => {
    const a = (Math.PI * 2 * i) / Math.max(1, nodes.length) - Math.PI / 2;
    return {
      ...n,
      x: cx + Math.cos(a) * R,
      y: cy + Math.sin(a) * R * 0.78,
      a,
    };
  });

  return (
    <figure className="art art--net">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
        <circle cx={cx} cy={cy} r={R + 14} className="art__orbit" />
        <circle cx={cx} cy={cy} r={R * 0.55} className="art__orbit art__orbit--inner" />
        {pts.map((p) => (
          <line key={p.host} x1={cx} y1={cy} x2={p.x} y2={p.y} className="art__link" />
        ))}
        <circle cx={cx} cy={cy} r="7" className="art__apex" />
        <text x={cx} y={cy + 22} textAnchor="middle" className="art__tiny">
          {apex}
        </text>
        {pts.map((p) => (
          <g key={p.host}>
            <rect
              x={p.x - 3}
              y={p.y - 3}
              width="6"
              height="6"
              className="art__node"
              transform={`rotate(45 ${p.x} ${p.y})`}
            />
            <text
              x={p.x}
              y={p.y + (p.y < cy ? -12 : 20)}
              textAnchor="middle"
              className="art__tiny"
            >
              {p.host.split(".")[0]}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="art__cap">
        <span className="mono-label">{label}</span>
        <span className="mono-label art__foot">{nodes.length} node · 200 OK</span>
      </figcaption>
    </figure>
  );
}
