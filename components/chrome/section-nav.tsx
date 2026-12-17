"use client";

import { useEffect, useState } from "react";

export interface NavItem {
  id: string;
  label: string;
  n: string;
}

/** Navigasi bagian di kanan: nomor, label, dan bilah progres per bagian. */
export function SectionNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const els = items
      .map((it) => document.getElementById(it.id))
      .filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.42;
      let current = els[0]!.id;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top <= mid) current = el.id;
      }
      setActive(current);
      const el = els.find((e) => e.id === current);
      if (el) {
        const r = el.getBoundingClientRect();
        const total = Math.max(1, r.height - window.innerHeight * 0.2);
        setProgress(Math.min(1, Math.max(0, (mid - r.top) / total)));
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    update();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [items]);

  return (
    <nav className="snav" aria-label="Navigasi bagian">
      {items.map((it) => {
        const on = active === it.id;
        return (
          <a
            key={it.id}
            href={`#${it.id}`}
            className="snav__item"
            data-on={on ? "on" : "off"}
            aria-current={on ? "true" : "false"}
            data-cursor="link"
          >
            <span className="snav__n mono-label">{it.n}</span>
            <span className="snav__label">{it.label}</span>
            <span className="snav__bar" aria-hidden="true">
              <span style={{ transform: `scaleY(${on ? Math.max(0.08, progress) : 0})` }} />
            </span>
          </a>
        );
      })}
    </nav>
  );
}
