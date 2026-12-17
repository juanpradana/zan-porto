"use client";

import { useCallback, useEffect, useState } from "react";

export type Surface = "field" | "stock";

const KEY = "theme";

/** Toggle terang/gelap. Menulis ke <html data-surface> + localStorage. */
export function ThemeToggle({ label }: { label: string }) {
  const [surface, setSurface] = useState<Surface>("field");

  useEffect(() => {
    const cur = (document.documentElement.dataset.surface as Surface) || "field";
    setSurface(cur);
  }, []);

  const toggle = useCallback(() => {
    const next: Surface = surface === "field" ? "stock" : "field";
    document.documentElement.dataset.surface = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* mode privat — abaikan */
    }
    setSurface(next);
  }, [surface]);

  return (
    <button
      type="button"
      className="ttoggle"
      onClick={toggle}
      aria-label={label}
      aria-pressed={surface === "stock"}
      data-cursor="link"
      data-surface-now={surface}
    >
      <span className="ttoggle__track" aria-hidden="true">
        <span className="ttoggle__knob" />
      </span>
      <span className="ttoggle__icon" aria-hidden="true">
        {surface === "field" ? "◐" : "◑"}
      </span>
    </button>
  );
}
