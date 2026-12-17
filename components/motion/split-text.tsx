"use client";

import { useEffect, useRef, useState } from "react";

export interface SplitTextProps {
  text: string;
  /** Tag pembungkus. */
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  /** Jeda antar kata (ms). */
  stagger?: number;
  /** Tunda sebelum mulai (ms). */
  delay?: number;
}

/**
 * Judul dengan reveal per kata (mask + geser). Teks asli tetap utuh di DOM
 * untuk pembaca layar dan mesin pencari: tiap kata dibungkus span berisi
 * teks sebenarnya, hanya transformasinya yang dianimasikan.
 */
export function SplitText({
  text,
  as = "h1",
  className,
  stagger = 55,
  delay = 0,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es[0]?.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");
  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      className={`split ${on ? "is-on" : ""} ${className ?? ""}`}
      data-split={on ? "on" : "off"}
    >
      {words.map((w, i) => (
        <span className="split__w" key={`${w}-${i}`}>
          <span
            className="split__i"
            style={{ transitionDelay: `${delay + i * stagger}ms` }}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
