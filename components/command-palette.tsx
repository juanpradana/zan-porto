"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  href: string;
}

export interface CommandPaletteProps {
  items: PaletteItem[];
  labels: {
    search: string;
    placeholder: string;
    empty: string;
    hint: string;
  };
}

/** ⌘K / Ctrl-K. Buka, filter, panah, Enter, Esc. Focus trap + restore. */
export function CommandPalette({ items, labels }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) =>
      `${it.label} ${it.hint}`.toLowerCase().includes(q),
    );
  }, [items, query]);

  // ⌘K / Ctrl-K
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // fokus + kunci scroll saat terbuka
  useEffect(() => {
    if (!open) {
      restoreRef.current?.focus();
      return;
    }
    const prev = document.activeElement as HTMLElement | null;
    restoreRef.current = prev;
    const t = setTimeout(() => inputRef.current?.focus(), 20);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  function openWith() {
    setOpen(true);
  }

  function go(href: string) {
    setOpen(false);
    window.location.assign(href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(filtered.length - 1, c + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(0, c - 1));
    } else if (e.key === "Enter") {
      const it = filtered[cursor];
      if (it) {
        e.preventDefault();
        go(it.href);
      }
    } else if (e.key === "Tab") {
      e.preventDefault(); // focus trap sederhana: satu-satunya kontrol ialah input
    }
  }

  return (
    <>
      <button
        type="button"
        className="chip chip--ghost"
        aria-label={labels.search}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="Control+K Meta+K"
        onClick={openWith}
      >
        <kbd className="chip__kbd" aria-hidden="true">⌘</kbd>
        <kbd className="chip__kbd" aria-hidden="true">K</kbd>
      </button>

      {open ? (
        <div
          className="palette__scrim"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label={labels.search}
            onKeyDown={onKeyDown}
          >
            <input
              ref={inputRef}
              className="palette__input"
              type="search"
              value={query}
              placeholder={labels.placeholder}
              aria-label={labels.placeholder}
              aria-controls="palette-list"
              aria-activedescendant={filtered[cursor] ? `pal-${filtered[cursor]?.id}` : undefined}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />

            <ul className="palette__list" id="palette-list" role="listbox" aria-label={labels.placeholder}>
              {filtered.length === 0 ? (
                <li className="palette__empty mono-label">{labels.empty}</li>
              ) : (
                filtered.map((it, i) => (
                  <li
                    key={it.id}
                    id={`pal-${it.id}`}
                    role="option"
                    aria-selected={i === cursor}
                    className={`palette__item ${i === cursor ? "is-active" : ""}`}
                    onMouseEnter={() => setCursor(i)}
                    onClick={() => go(it.href)}
                  >
                    <span className="palette__label">{it.label}</span>
                    <span className="palette__hint mono-label">{it.hint}</span>
                  </li>
                ))
              )}
            </ul>

            <p className="palette__foot mono-label">{labels.hint}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}