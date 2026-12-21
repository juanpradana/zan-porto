#!/usr/bin/env node
/**
 * check-domains.mjs — prob every host in data/hosts.json and write
 * data/domains.json with what was actually observed.
 *
 * Evidence recorded per host: HTTP status, final URL; <title>; IP; server header;
 * and the redirect target when one exists. Nothing is inferred.
 *
 * Usage: node scripts/check-domains.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const registry = JSON.parse(readFileSync(resolve(ROOT, "data/hosts.json"), "utf8"));
const today = new Date().toISOString().slice(0, 10);

const TIMEOUT_MS = 12000;

async function probe(host) {
  const url = `https://${host}/`;
  const t0 = Date.now();
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "user-agent": "Mozilla/5.0 (portofolio host check)" },
    });
    const body = await res.text();
    const titleMatch = body.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim().slice(0, 120) : null;
    return {
      status: res.status,
      final_url: res.url,
      title,
      server: res.headers.get("server") || null,
      cf_ray: Boolean(res.headers.get("cf-ray")),
      // dibulatkan ke 50 ms: latency memang berubah tiap probe, dan angka
      // mentahnya membuat diff harian selalu "berubah" padahal isinya sama.
      ms: Math.round((Date.now() - t0) / 50) * 50,
    };
  } catch (err) {
    return { status: 0, error: String(err?.cause?.code || err?.name || err).slice(0, 60), ms: Math.round((Date.now() - t0) / 50) * 50 };
  }
}

const results = [];
for (const entry of registry.hosts) {
  const p = await probe(entry.host);
  results.push({
    host: entry.host,
    app: entry.app,
    repo: entry.repo,
    visibility: entry.visibility,
    ...(entry.note ? { note: entry.note } : {}),
    ...(entry.url_policy ? { url_policy: entry.url_policy } : {}),
    ...p,
  });
  const mark = p.status === 200 ? "ok  " : p.status ? "warn" : "FAIL";
  console.log(`${mark} ${p.status || "---"}  ${entry.host.padEnd(44)} ${p.title ? p.title.slice(0, 56) : p.error || ""}`);
}

const live = results.filter((r) => r.status >= 200 && r.status < 400);

const snapshot = {
  schema: "domains/3",
  generated_at: today,
  method: "HTTPS GET via Node fetch, redirects followed, 12 s timeout; <title> from body",
  summary: {
    hosts_checked: results.length,
    reachable: live.length,
    showcase: live.filter((r) => r.visibility === "showcase").length,
    apex: results.filter((r) => r.visibility === "apex").length,
    // apex_broken = apex expected to be 503 until the portfolio is deployed there
    apex_broken: results.filter((r) => r.visibility === "apex" && r.status !== 200).length,
    unresolved: results.filter((r) => r.status === 0).length,
  },
  hosts: results,
};

const s = snapshot.summary;
// reachable = semua host 200-3xx (showcase + apex yang sudah live).
// showcase + apex_live harus menutupi semua reachable, kecuali apex masih
// diparkir (apex_broken) atau tak tercapai (unresolved).
const apexLive = s.apex - s.apex_broken;
const reconciled = s.reachable + s.apex_broken + s.unresolved === s.hosts_checked;
const bucketOk = s.reachable === s.showcase + apexLive;

const OUT = resolve(ROOT, "data/domains.json");
const next = JSON.stringify(snapshot, null, 1);

/** Bandingkan tanpa generated_at dan tanpa latency, supaya probe harian yang
 *  hasilnya sama tidak menghasilkan commit kosong. */
function stable(doc) {
  if (!doc) return null;
  const copy = JSON.parse(typeof doc === "string" ? doc : JSON.stringify(doc));
  delete copy.generated_at;
  for (const h of copy.hosts ?? []) delete h.ms;
  return JSON.stringify(copy);
}

let previous = null;
try {
  previous = readFileSync(OUT, "utf8");
} catch {
  previous = null;
}

const unchanged = previous !== null && stable(previous) === stable(next);
if (!unchanged) writeFileSync(OUT, next);

console.log(
  `\n${s.reachable}/${s.hosts_checked} reachable · ${s.showcase} showcase · ` +
    `apex=${s.apex} (${apexLive} live, ${s.apex_broken} belum) · ${s.unresolved} unresolved` +
    `\nreconciled: ${reconciled && bucketOk ? "yes" : "NO — fix the buckets before trusting these numbers"}` +
    `\nfile: ${unchanged ? "tidak berubah (isi sama, latency diabaikan)" : "diperbarui"}`,
);
if (!reconciled || !bucketOk) process.exitCode = 1;
