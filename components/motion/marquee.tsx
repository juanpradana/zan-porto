"use client";

export interface MarqueeProps {
  items: string[];
  /** Detik untuk satu putaran penuh. */
  duration?: number;
  label?: string;
}

/**
 * Marquee dua jalur yang bersambung. Animasi CSS murni; berhenti saat hover
 * dan saat prefers-reduced-motion.
 */
export function Marquee({ items, duration = 42, label }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label={label} role="marquee">
      <div className="marquee__track" style={{ animationDuration: `${duration}s` }}>
        {row.map((t, i) => (
          <span className="marquee__item" key={`${t}-${i}`} aria-hidden={i >= items.length}>
            {t}
            <span className="marquee__sep" aria-hidden="true">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
