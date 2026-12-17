"use client";

import { useEffect, useRef } from "react";

export interface ParallaxProps {
  children: React.ReactNode;
  /** Seberapa banyak elemen bergeser relatif terhadap scroll. 0.02–0.15. */
  speed?: number;
  /** Batas pergeseran dalam px (PRD §8.4: maksimum 24 px). */
  max?: number;
  className?: string;
}

/**
 * Parallax tipis berbasis scroll — hanya `translate3d`, tanpa mengubah layout.
 * Menghormati `prefers-reduced-motion`, dan dibatasi 24 px sesuai PRD §8.4.
 */
export function Parallax({ children, speed = 0.06, max = 24, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let visible = true;

    const update = () => {
      if (!visible) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const center = r.top + r.height / 2 - vh / 2;
      const off = Math.max(-max, Math.min(max, -center * speed));
      el.style.transform = `translate3d(0, ${off.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) update();
      },
      { rootMargin: "120px" },
    );
    io.observe(el);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed, max]);

  return (
    <div ref={ref} className={className} data-parallax="on" style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
