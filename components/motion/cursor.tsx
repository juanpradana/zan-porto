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

    const el = dot.current;
    if (!el) return;

    // 1:1 dengan pointer. Versi lama menahan posisi dengan faktor interpolasi
    // per frame, sehingga titik tertinggal ~5 frame — itu yang terasa sebagai
    // delay, karena kursor sistem sudah disembunyikan lewat .has-cursor.
    el.style.transform = `translate3d(${window.innerWidth / 2}px, ${window.innerHeight / 2}px, 0) translate(-50%, -50%)`;

    let shown = false;
    let last = "idle" as "idle" | "link" | "read";

    const move = (e: PointerEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;

      if (!shown) {
        shown = true;
        setVisible(true);
      }

      const t = (e.target as HTMLElement | null)?.closest?.("[data-cursor]");
      const m = t?.getAttribute("data-cursor");
      const next: "idle" | "link" | "read" = m === "link" || m === "read" ? m : "idle";

      // setMode hanya saat berubah: tidak ada render ulang di tiap gerakan.
      if (next !== last) {
        last = next;
        setMode(next);
      }
    };
    const leave = () => {
      shown = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    document.documentElement.classList.add("has-cursor");
    return () => {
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
    </div>
  );
}
