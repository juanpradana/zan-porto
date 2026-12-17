export type PosterKind = "spectrum" | "embedded" | "data" | "quant";

export interface PosterProps {
  kind: PosterKind;
  title: string;
  caption: string;
  /** 0..1 — mengisi intensitas pola. */
  density: number;
  index: string;
}

/** PRNG deterministik: pola tidak berubah antar-render atau antar-build. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Poster generatif — bukan hiasan acak: tiap bidang punya kosakata visualnya
 * sendiri, dan kerapatannya mengikuti satu angka nyata dari snapshot.
 *
 * spectrum  → busur frekuensi berlapis
 * embedded  → grid pin & jalur
 * data      → matriks titik berkerapatan
 * quant     → batang harga dua warna
 */
export function Poster({ kind, title, caption, density, index }: PosterProps) {
  const d = Math.min(1, Math.max(0.05, density));
  const W = 320;
  const H = 400;

  return (
    <figure className="poster" data-kind={kind}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title} — ${caption}`}>
        {kind === "spectrum" &&
          Array.from({ length: 26 }, (_, i) => {
            const r = 26 + i * (10 + d * 12);
            return (
              <circle
                key={i}
                cx={W / 2}
                cy={H * 0.62}
                r={r}
                className={i % 5 === 0 ? "poster__arc poster__arc--hot" : "poster__arc"}
              />
            );
          })}

        {kind === "embedded" &&
          (() => {
            const pts: React.ReactElement[] = [];
            const gap = 16;
            for (let x = gap; x < W; x += gap) {
              for (let y = gap; y < H; y += gap) {
                const on = rng(x * 131 + y)() < d * 0.55;
                pts.push(
                  <circle key={`${x}-${y}`} cx={x} cy={y} r={on ? 2.4 : 1} className={on ? "poster__pin" : "poster__pin poster__pin--off"} />,
                );
              }
            }
            return (
              <g>
                {pts}
                <path d={`M0 ${H * 0.42} H${W}`} className="poster__trace" />
                <path d={`M${W * 0.28} 0 V${H}`} className="poster__trace" />
                <path d={`M${W * 0.72} 0 V${H}`} className="poster__trace" />
              </g>
            );
          })()}

        {kind === "data" &&
          (() => {
            const dots: React.ReactElement[] = [];
            const cols = 24;
            const rows = 30;
            const cw = W / cols;
            const ch = H / rows;
            for (let c = 0; c < cols; c++) {
              for (let r = 0; r < rows; r++) {
                const v = rng(c * 977 + r * 13)();
                if (v > d * 0.9 + 0.15) continue;
                dots.push(
                  <rect
                    key={`${c}-${r}`}
                    x={c * cw + 2}
                    y={r * ch + 2}
                    width={cw - 4}
                    height={ch - 4}
                    className={v > d * 0.6 ? "poster__cell poster__cell--hot" : "poster__cell"}
                  />,
                );
              }
            }
            return <g>{dots}</g>;
          })()}

        {kind === "quant" &&
          (() => {
            const bars: React.ReactElement[] = [];
            const n = 34;
            const bw = W / n;
            let prev = H * 0.5;
            for (let i = 0; i < n; i++) {
              const r = rng(i * 7919 + 17)();
              const h = 18 + r * (80 + d * 150);
              const y = prev - h / 2;
              prev = y + h;
              bars.push(
                <rect
                  key={i}
                  x={i * bw + 1}
                  y={y}
                  width={bw - 2}
                  height={h}
                  className={r > 0.5 ? "poster__bar poster__bar--hot" : "poster__bar"}
                />,
              );
            }
            return (
              <g>
                {bars}
                <path d={`M0 ${H * 0.5} H${W}`} className="poster__trace" />
              </g>
            );
          })()}
      </svg>

      <figcaption className="poster__cap">
        <span className="poster__i mono-label">{index}</span>
        <span className="poster__title">{title}</span>
        <span className="poster__sub mono-label">{caption}</span>
      </figcaption>
    </figure>
  );
}
