import { DOSSIERS } from "@/content/dossiers";
import { DICT } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  href: string;
}

/** Isi ⌘K: rute + 13 dossier. Tidak ada yang di-hardcode di komponen. */
export function paletteItems(locale: Locale): PaletteItem[] {
  const t = DICT[locale];
  const nav: PaletteItem[] = [
    { id: "home", label: locale === "id" ? "Beranda" : "Home", hint: `/${locale}`, href: `/${locale}` },
    { id: "work", label: t.nav.works, hint: `/${locale}/work`, href: `/${locale}/work` },
    { id: "lab", label: t.nav.lab, hint: `/${locale}/lab`, href: `/${locale}/lab` },
    { id: "about", label: t.nav.about, hint: `/${locale}/about`, href: `/${locale}/about` },
    { id: "colophon", label: t.nav.colophon, hint: `/${locale}/colophon`, href: `/${locale}/colophon` },
  ];
  const docs: PaletteItem[] = DOSSIERS.map((d) => ({
    id: `d-${d.slug}`,
    label: d.title[locale],
    hint: `${d.domain} · ${d.repo}`,
    href: `/${locale}/work`,
  }));
  return [...nav, ...docs];
}
