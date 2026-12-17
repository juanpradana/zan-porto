import { Poster, type PosterKind } from "@/components/artifacts/poster";

export interface FieldItem {
  kind: PosterKind;
  index: string;
  title: string;
  caption: string;
  density: number;
}

/** Galeri empat bidang: satu poster generatif per domain kerja. */
export function Fields({ items, heading }: { items: FieldItem[]; heading: string }) {
  return (
    <div className="fields">
      {items.map((f) => (
        <Poster
          key={f.kind}
          kind={f.kind}
          index={f.index}
          title={f.title}
          caption={f.caption}
          density={f.density}
        />
      ))}
      <p className="fields__label mono-label">{heading}</p>
    </div>
  );
}
