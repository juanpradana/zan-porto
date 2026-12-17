import snapshotJson from "@/data/github-snapshot.json";
import domainsJson from "@/data/domains.json";
import hostsJson from "@/data/hosts.json";
import siteJson from "@/data/site.json";

export type Snapshot = typeof snapshotJson;
export type Domains = typeof domainsJson;
export type Hosts = typeof hostsJson;
export type Site = typeof siteJson;

export interface SnapshotPoint {
  d: string;
  n: number;
}

function assertShape(data: unknown, label: string): void {
  if (typeof data !== "object" || data === null) {
    throw new Error(`Data ${label} tidak valid`);
  }
}

export function getSnapshot(): Snapshot {
  assertShape(snapshotJson, "github-snapshot");
  if (!snapshotJson.contributions_12mo.series.length) {
    throw new Error("github-snapshot: series kosong");
  }
  return snapshotJson;
}

export function getDomains(): Domains {
  assertShape(domainsJson, "domains");
  return domainsJson;
}

export function getHosts(): Hosts {
  assertShape(hostsJson, "hosts");
  return hostsJson;
}

export function getSite(): Site {
  assertShape(siteJson, "site");
  return siteJson;
}

/** Host yang boleh ditautkan (bucket `showcase`). */
export function showcaseHosts(): Domains["hosts"] {
  return getDomains().hosts.filter((h) => h.visibility === "showcase");
}

export interface LanguageShare {
  name: string;
  bytes: number;
  pct: number;
}

/** Distribusi bahasa berdasarkan byte nyata — bukan perkiraan. */
export function languageShares(limit = 6): LanguageShare[] {
  const lang = getSnapshot().languages;
  const total = lang.total_bytes;
  const entries = Object.entries(lang.by_language) as [string, number][];
  entries.sort((a, b) => b[1] - a[1]);
  return entries.slice(0, limit).map(([name, bytes]) => ({
    name,
    bytes,
    pct: (bytes / total) * 100,
  }));
}

export function seriesDays(): SnapshotPoint[] {
  return getSnapshot().contributions_12mo.series;
}
