"use client";

import { useEffect, useRef, useState } from "react";
import { formatId } from "@/lib/format";

export interface CounterProps {
  value: number;
  fractionDigits?: number;
  className?: string;
}

/** Angka yang "menggulir" naik saat pertama terlihat. Nilai akhir = nilai asli. */
export function Counter({ value, fractionDigits = 0, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return;
    }
    setShown(0);
    const io = new IntersectionObserver(
      (es) => {
        if (!es[0]?.isIntersecting || started.current) return;
        started.current = true;
        const t0 = performance.now();
        const dur = 1100;
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - k, 3);
          setShown(Math.round(value * eased));
          if (k < 1) requestAnimationFrame(tick);
          else setShown(value);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {formatId(shown, fractionDigits)}
    </span>
  );
}
