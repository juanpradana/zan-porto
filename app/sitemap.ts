import type { MetadataRoute } from "next";
import { getSite } from "@/lib/data";
import { DOSSIERS } from "@/content/dossiers";

const LOCALES = ["id", "en"] as const;
const PAGES = ["", "/work", "/lab", "/about", "/colophon"] as const;

/** Sitemap dibangkitkan dari daftar nyata: 5 halaman + seluruh dossier, dua bahasa. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${getSite().deploy_host}`;
  const now = new Date();

  const pages = LOCALES.flatMap((l) =>
    PAGES.map((p) => ({
      url: `${base}/${l}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
  );

  const dossiers = LOCALES.flatMap((l) =>
    DOSSIERS.map((d) => ({
      url: `${base}/${l}/work/${d.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  );

  return [...pages, ...dossiers];
}
