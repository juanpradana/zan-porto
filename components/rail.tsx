"use client";

import { useEffect, useRef, useState } from "react";

export interface RailItem {
  id: string;
  label: string;
  n: number;
}

export interface RailProps {
  items: RailItem[];
}

/** Rail kanan 01–07 (≥1280px). IntersectionObserver hanya menandai bagian aktif
 *  — tidak men-jacking scroll (PRD §8.4). */
export function Rail({ items }: RailProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const refs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    for (const it of items) {
      const el = refs.current[it.id];
      if (!el) continue;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) setActive(it.id);
          }
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, [items]);

  return (
    <nav className="rail" aria-label="Navigasi bagian">
      {items.map((it) => (
        <button
          key={it.id}
          type="button"
          ref={(el) => {
            refs.current[it.id] = el;
          }}
          onClick={() => document.getElementById(it.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className={`rail__item ${active === it.id ? "is-active" : ""}`}
          data-active={active === it.id}
          aria-current={active === it.id ? "true" : "false"}
        >
          <span className="rail__n mono-label">{String(it.n).padStart(2, "0")}</span>
          <span className="rail__label">{it.label}</span>
        </button>
      ))}
    </nav>
  );
}
