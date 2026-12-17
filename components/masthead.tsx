import type { ReactNode } from "react";
import type { Locale } from "@/lib/types";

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
    openMenu: string;
    search: string;
  };
  /** Client island: CommandPalette. */
  search: ReactNode;
}

/** 00 — Masthead. Tinggi terkunci 56px (44px landscape pendek). */
export function Masthead({ name, domainLine, locale, links, labels, search }: MastheadProps) {
  const otherLocale: Locale = locale === "id" ? "en" : "id";
  return (
    <header className="masthead" role="banner">
      <a className="masthead__name" href={`/${locale}`} aria-current="page">
        <span aria-hidden="true">◉</span>
        {name}
      </a>

      <span className="masthead__domains mono-label" aria-hidden="true">
        {domainLine}
      </span>

      <div className="masthead__actions">
        {search}

        <nav className="masthead__nav" aria-label="Halaman utama">
          <a href={links.works}>{labels.works}</a>
          <a href={links.lab}>{labels.lab}</a>
          <a href={links.about}>{labels.about}</a>
          <a href={links.colophon}>{labels.colophon}</a>
        </nav>

        <a className="locale-toggle mono-label" href={`/${otherLocale}`} aria-label={`Ganti bahasa ke ${otherLocale.toUpperCase()}`}>
          {labels.id}/{labels.en}
        </a>

        <span className="status-dot" title="sistem operasi" aria-hidden="true" />
      </div>
    </header>
  );
}
