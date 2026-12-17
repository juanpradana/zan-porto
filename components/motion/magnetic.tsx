"use client";

import { useRef } from "react";

export interface MagneticProps {
  children: React.ReactNode;
  /** Kekuatan tarikan dalam px. */
  strength?: number;
  className?: string;
}

/** Tombol/tautan yang tertarik ke pointer. Mati di perangkat sentuh. */
export function Magnetic({ children, strength = 10, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  function move(e: React.PointerEvent<HTMLSpanElement>) {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.style.transform = `translate3d(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px, 0)`;
  }

  function reset() {
    const el = ref.current;
    if (el) el.style.transform = "translate3d(0,0,0)";
  }

  return (
    <span
      ref={ref}
      className={`magnetic ${className ?? ""}`}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </span>
  );
}
