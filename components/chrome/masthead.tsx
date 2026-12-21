"use client";

import { useEffect, useRef, useState } from "react";

import type { Locale } from "@/lib/types";
import { Magnetic } from "@/components/motion/magnetic";
import { ThemeToggle } from "@/components/chrome/theme-toggle";

export interface MastheadProps {
  name: string;
  domainLine: string;
  locale: Locale;
  links: {
    works: string;
    lab: string;
    about: string;
    colophon: string;
    other: Locale;
  };
  labels: {
    works: string;
    lab: string;
    about: string;
    colophon: string;
    id: string;
    en: string;
    search: string;
  };
  search: React.ReactNode;
}

/**
 * Kepala situs: menyusut setelah 120 px, sembunyi saat menggulir ke bawah dan
 * kembali saat ke atas. Tidak pernah menutupi fokus keyboard.
 */
export function Masthead({ name, domainLine, locale, links, labels, search }: MastheadProps) {
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setCompact(y > 120);
      const dy = y - last.current;
      if (Math.abs(dy) > 6) setHidden(dy > 0 && y > 320);
      last.current = y;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", on, { passive: true });
    update();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, []);

  const otherLocale: Locale = locale === "id" ? "en" : "id";

  return (
    <header
      className="masthead"
      data-compact={compact ? "on" : "off"}
      data-hidden={hidden ? "on" : "off"}
      role="banner"
    >
      <a className="masthead__name" href={`/${locale}`} data-cursor="link">
        <span className="masthead__mark" aria-hidden="true" />
        {name}
      </a>

      <span className="masthead__domains">{domainLine}</span>

      <nav className="masthead__nav" aria-label="Halaman utama">
        <a href={links.works} data-cursor="link">{labels.works}</a>
        <a href={links.lab} data-cursor="link">{labels.lab}</a>
        <a href={links.about} data-cursor="link">{labels.about}</a>
        <a href={links.colophon} data-cursor="link">{labels.colophon}</a>
      </nav>

      <div className="masthead__actions">
        <ThemeToggle label={locale === "id" ? "Ganti tema terang/gelap" : "Toggle light/dark theme"} />
        {search}
        <a
          className="locale-toggle"
          href={`/${otherLocale}`}
          aria-label={
            locale === "id"
              ? `Ganti bahasa ke ${otherLocale.toUpperCase()}`
              : `Switch language to ${otherLocale.toUpperCase()}`
          }
          hrefLang={otherLocale}
          onClick={() => {
            // Simpan pilihan eksplisit supaya middleware tidak menimpanya lagi.
            document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
          }}
          data-cursor="link"
        >
          {labels.id}<span aria-hidden="true">/</span>{labels.en}
        </a>
        <Magnetic strength={8}>
          <a className="cta" href={`mailto:mjuanpradana@gmail.com`} data-cursor="link">
            <span className="cta__label">{locale === "id" ? "Hubungi" : "Contact"}</span>
            <span className="cta__dot" aria-hidden="true" />
          </a>
        </Magnetic>
      </div>
    </header>
  );
}
