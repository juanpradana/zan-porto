import type { Dossier } from "@/content/dossiers";
import type { Locale } from "@/lib/types";
import { Stamp } from "./primitives/stamp";

export interface DossierCardProps {
  dossier: Dossier;
  locale: Locale;
  /** Tautan target; jika kosong, kartu tidak jadi link (aksesibilitas). */
  href?: string;
}

/** Kartu dossier di indeks. Container-query: menyesuaikan lebar kontainer. */
export function DossierCard({ dossier, locale, href }: DossierCardProps) {
  const t = dossier.title[locale];
  const problem = dossier.problem[locale];
  const outcome = dossier.outcome[locale];
  const liveUrl = dossier.live ? `https://${dossier.live}` : undefined;
  const L =
    locale === "id"
      ? { outcome: "hasil", live: "berjalan", offline: "belum online", stack: "tumpukan teknologi" }
      : { outcome: "outcome", live: "live", offline: "not online yet", stack: "tech stack" };
  const inner = (
    <>
      <div className="card__top">
        <span className="card__num mono-label">{String(dossier.order).padStart(2, "0")}</span>
        <span className="card__domain mono-label">{dossier.domain}</span>
        <Stamp variant={dossier.tier === "green" ? "public" : "redacted"} />
      </div>

      <h3 className="card__title">{t}</h3>
      <p className="card__problem">{problem}</p>

      <p className="card__outcome" data-source={dossier.source}>
        <span className="mono-label">{L.outcome}</span>
        {outcome}
      </p>

      <ul className="card__stack" aria-label={L.stack}>
        {dossier.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <div className="card__foot">
        <a
          className={`card__status ${liveUrl ? "card__status--live" : "card__status--offline"}`}
          href={liveUrl}
          target={liveUrl ? "_blank" : undefined}
          rel={liveUrl ? "noreferrer" : undefined}
        >
          <span className="card__dot" aria-hidden="true" />
          {liveUrl ? L.live : L.offline}
        </a>
        <span className="mono-label card__repo">{dossier.repo}</span>
      </div>
    </>
  );

  return (
    <article className="dossier-card">
      {href ? (
        <a className="card__link" href={href} aria-label={`${t}`}>
          {inner}
        </a>
      ) : (
        <div className="card__link card__link--plain">{inner}</div>
      )}
    </article>
  );
}
