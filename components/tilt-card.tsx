"use client";

import { useRef } from "react";

export interface TiltCardProps {
  children: React.ReactNode;
  /** Sudut maksimum dalam derajat. */
  max?: number;
}

/**
 * Kartu dengan kemiringan 3D mengikuti pointer. Hanya untuk pointer halus
 * (mouse/pen) — di layar sentuh tidak ada kemiringan, supaya tidak "nyangkut".
 * Menghormati prefers-reduced-motion.
 */
export function TiltCard({ children, max = 4 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--tilt-x", `${(-py * max).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(px * max).toFixed(2)}deg`);
    el.style.setProperty("--tilt-on", "1");
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--tilt-on", "0");
  }

  return (
    <div
      ref={ref}
      className="tilt"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
    >
      {children}
    </div>
  );
}
