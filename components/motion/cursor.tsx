"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Kursor kustom: titik sinyal yang membesar di atas elemen bertanda
 * `data-cursor`. Hanya aktif untuk pointer halus, dan tidak pernah
 * menggantikan fokus keyboard.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"idle" | "link" | "read">("idle");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;

    const paint = () => {
      raf = 0;
      const el = dot.current;
      if (!el) return;
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2) {
        raf = requestAnimationFrame(paint);
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      setVisible(true);
      const t = (e.target as HTMLElement | null)?.closest?.("[data-cursor]");
      const m = t?.getAttribute("data-cursor");
      setMode(m === "link" || m === "read" ? m : "idle");
      kick();
    };
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    document.documentElement.classList.add("has-cursor");
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="cursor"
      data-mode={mode}
      data-visible={visible ? "on" : "off"}
    >
      <span className="cursor__ring" />
      <span className="cursor__label">buka</span>
    </div>
  );
}
