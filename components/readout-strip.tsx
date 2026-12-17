import { formatId } from "@/lib/format";
import type { Source } from "@/lib/types";

import { Readout } from "./readout";

export interface ReadoutStripProps {
  asOf: string;
  contributions: number;
  repos: number;
  languages: number;
  privateRepos: number;
  labels: {
    contributions: string;
    repos: string;
    languages: string;
    private: string;
    source: string;
  };
}

const SRC: Source = "github-snapshot";

/**
 * 04 — Empat angka kunci. Setiap angka dirender lewat <Readout> (wajib
 * bersumber), dan satu baris provenance di bawahnya menyatakan dari mana
 * keempatnya berasal — terlihat tanpa perlu hover.
 */
export function ReadoutStrip({
  asOf,
  contributions,
  repos,
  languages,
  privateRepos,
  labels,
}: ReadoutStripProps) {
  return (
    <div className="readout-block">
      <section className="readout-strip" aria-label="Angka kunci">
        <Readout value={contributions} source={SRC} asOf={asOf} label={labels.contributions} />
        <Readout value={repos} source={SRC} asOf={asOf} label={labels.repos} />
        <Readout value={languages} source={SRC} asOf={asOf} label={labels.languages} />
        <Readout value={privateRepos} source={SRC} asOf={asOf} label={labels.private} />
      </section>
      <p className="readout-provenance mono-label">
        <span>└ {labels.source}: github-snapshot.json</span>
        <span>as of {asOf}</span>
        <span>node scripts/snapshot-github.mjs</span>
      </p>
    </div>
  );
}

export function formatContributions(n: number): string {
  return formatId(n);
}
