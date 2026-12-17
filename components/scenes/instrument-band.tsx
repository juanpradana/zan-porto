import { Dial } from "@/components/artifacts/dial";

export interface BandItem {
  label: string;
  value: number;
  readout: string;
  footnote: string;
}

/** Pita instrumen: empat dial sejajar, diisi dari snapshot yang sama. */
export function InstrumentBand({ items, asOf }: { items: BandItem[]; asOf: string }) {
  return (
    <section className="band" aria-label="Pita instrumen" data-asof={asOf} data-source="github-snapshot">
      {items.map((it) => (
        <Dial
          key={it.label}
          value={it.value}
          label={it.label}
          readout={it.readout}
          footnote={it.footnote}
        />
      ))}
    </section>
  );
}
