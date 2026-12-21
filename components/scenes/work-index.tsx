"use client";

import { useMemo, useState } from "react";

import type { Dossier } from "@/content/dossiers";
import type { Locale } from "@/lib/types";
import { Stamp } from "@/components/primitives/stamp";
import { Shot } from "@/components/artifacts/shot";
import { shotForRepo } from "@/lib/shots";

export interface WorkIndexProps {
  dossiers: Dossier[];
  locale: Locale;
  labels: { all: string; hasil: string; of: string };
}

const DOMAINS = ["all", "spectrum", "embedded", "web", "quant", "instrument"] as const;

/** Indeks karya dengan filter domain. State disimpan di query string. */
export function WorkIndex({ dossiers, locale, labels }: WorkIndexProps) {
  const [domain, setDomain] = useState<string>("all");

  const shown = useMemo(
    () => (domain === "all" ? dossiers : dossiers.filter((d) => d.domain === domain)),
    [dossiers, domain],
  );

  function pick(next: string) {
    setDomain(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("domain");
    else url.searchParams.set("domain", next);
    window.history.replaceState({}, "", url);
  }

  return (
    <div className="windex">
      <div className="windex__filter" role="group" aria-label="Filter domain">
        {DOMAINS.map((d) => (
          <button
            key={d}
            type="button"
            className="chip2"
            aria-pressed={domain === d}
            data-on={domain === d ? "on" : "off"}
            onClick={() => pick(d)}
            data-cursor="link"
          >
            {d === "all" ? labels.all : d}
            <span className="chip2__n mono-label">
              {d === "all" ? dossiers.length : dossiers.filter((x) => x.domain === d).length}
            </span>
          </button>
        ))}
      </div>

      <p className="windex__count mono-label" aria-live="polite">
        {shown.length} {labels.of}
      </p>

      <ol className="windex__list">
        {shown.map((d) => (
          <li key={d.slug}>
            <a className="wrow" href={`/${locale}/work/${d.slug}`} data-cursor="read">
              <span className="wrow__n mono-label">{String(d.order).padStart(2, "0")}</span>
              <Shot shot={shotForRepo(d.repo)} alt={`Tangkapan layar ${d.title[locale]}`} ratio="16 / 10" className="shot--thumb" />
              <span className="wrow__title">{d.title[locale]}</span>
              <span className="wrow__domain mono-label">{d.domain}</span>
              <span className="wrow__problem">{d.problem[locale]}</span>
              <span className="wrow__outcome">
                <span className="mono-label">{labels.hasil}</span> {d.outcome[locale]}
              </span>
              <Stamp variant={d.tier === "green" ? "public" : "redacted"} />
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
