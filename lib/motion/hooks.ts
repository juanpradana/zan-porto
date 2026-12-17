"use client";

import { useEffect, useRef, useState } from "react";

/** Preferensi gerak minimal — dibaca sekali, mengikuti perubahan sistem. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** Apakah elemen sedang terlihat (sekali, lalu lepas). */
export function useInViewOnce<T extends HTMLElement>(
  margin = "-10% 0px -10% 0px",
): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es[0]?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: margin, threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen];
}

/**
 * Progres sebuah bagian yang dipin: 0 saat atas bagian menyentuh atas
 * viewport, 1 saat bagian selesai digulir. Dihitung di rAF, bukan di render.
 */
export function usePinProgress<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T | null>(null);
  const [p, setP] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = false;

    const update = () => {
      raf.current = 0;
      if (!visible) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      if (total <= 0) {
        setP(0);
        return;
      }
      const passed = -r.top;
      setP(Math.min(1, Math.max(0, passed / total)));
    };

    const onScroll = () => {
      if (!raf.current) raf.current = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      (es) => {
        visible = Boolean(es[0]?.isIntersecting);
        if (visible) onScroll();
      },
      { rootMargin: "0px" },
    );
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return [ref, p];
}

/** Normalisasi pointer -0.5..0.5 terhadap elemen; null untuk perangkat sentuh. */
export function usePointerNorm<T extends HTMLElement>(): [
  React.RefObject<T | null>,
  { x: number; y: number },
  (on: boolean) => void,
] {
  const ref = useRef<T | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      setPos({
        x: (e.clientX - r.left) / r.width - 0.5,
        y: (e.clientY - r.top) / r.height - 0.5,
      });
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  const reset = (on: boolean) => {
    if (!on) setPos({ x: 0, y: 0 });
  };
  return [ref, pos, reset];
}

/** Nilai boolean CSS untuk menandai bahwa JS hidup. */
export function markJs(): void {
  if (typeof document === "undefined") return;
  if ("IntersectionObserver" in window) document.documentElement.classList.add("js");
}
