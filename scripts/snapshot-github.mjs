#!/usr/bin/env node
/**
 * snapshot-github.mjs — regenerates data/github-snapshot.json and
 * data/private-inventory.local.json from the authenticated `gh` CLI.
 *
 * PRIVACY SWITCH (owner decision, 2026-12-16):
 *   INCLUDE_PRIVATE_METADATA = true  -> private repo names + descriptions ship in
 *                                       data/github-snapshot.json and may appear on the site.
 *   INCLUDE_PRIVATE_METADATA = false -> private metadata only goes to
 *                                       data/private-inventory.local.json (gitignored).
 * Flip one constant; nothing else in the pipeline changes.
 *
 * Collaborator repos are always listed by name only (no description) — they
 * belong to other people; we do not republish their metadata.
 *
 * Usage:  node scripts/snapshot-github.mjs [--user juanpradana]
 * Needs:  gh auth login (scopes: repo, read:org)
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const INCLUDE_PRIVATE_METADATA = true;

/**
 * Repo yang TIDAK boleh muncul di snapshot publik (owner decision, 16 Dec 2026).
 * Daftarnya sengaja dibaca dari data/excluded.local.json (gitignored) supaya
 * nama repo itu sendiri tidak ikut tertulis di sumber yang di-commit.
 * Tetap dihitung di totals, tapi nama/deskripsinya tidak pernah ditulis.
 */
const EXCLUDED_FROM_PUBLIC = new Set(
  (() => {
    try {
      return JSON.parse(
        readFileSync(resolve(ROOT, "data/excluded.local.json"), "utf8")
      ).names;
    } catch {
      return []; // file lokal tidak ada (mis. di CI) — tidak ada yang dikecualikan
    }
  })()
);
const isExcluded = (r) => EXCLUDED_FROM_PUBLIC.has(r.name);

const args = process.argv.slice(2);
const user = args.includes("--user") ? args[args.indexOf("--user") + 1] : "juanpradana";

const gh = (...a) =>
  JSON.parse(execFileSync("gh", ["api", ...a], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }));

const today = new Date().toISOString().slice(0, 10);

/** All repos the token can see: owned + collaborator + org member. */
function listRepos() {
  const out = [];
  for (let page = 1; page <= 5; page++) {
    const batch = gh(
      `user/repos?per_page=100&affiliation=owner,collaborator,organization_member&sort=pushed&page=${page}`
    );
    out.push(...batch);
    if (batch.length < 100) break;
  }
  return out;
}

function contributions() {
  const q = `{
    user(login:"${user}") {
      contributionsCollection {
        totalCommitContributions
        totalPullRequestContributions
        totalIssueContributions
        restrictedContributionsCount
        contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
      }
    }
  }`;
  const res = JSON.parse(
    execFileSync("gh", ["api", "graphql", "-f", `query=${q}`], { encoding: "utf8" })
  );
  return res.data.user.contributionsCollection;
}

function languageBytes(ownedNonFork) {
  const agg = {};
  for (const r of ownedNonFork) {
    try {
      const d = JSON.parse(
        execFileSync("gh", ["api", `repos/${r.owner.login}/${r.name}/languages`], { encoding: "utf8" })
      );
      for (const [k, v] of Object.entries(d)) agg[k] = (agg[k] || 0) + v;
    } catch {
      /* empty repo or permission gap — skip */
    }
  }
  return agg;
}

const mini = (r) => ({
  name: r.name,
  private: r.private,
  fork: r.fork,
  lang: r.language,
  stars: r.stargazers_count,
  size_kb: r.size,
  created: r.created_at.slice(0, 10),
  pushed: r.pushed_at.slice(0, 10),
  desc: (r.description || "").slice(0, 160),
  topics: r.topics || [],
  homepage: r.homepage || "",
});

const all = listRepos();
const owned = all.filter((r) => r.owner.login === user);
const identity = gh("user");
const cc = contributions();
const langs = languageBytes(owned.filter((r) => !r.fork));

const series = cc.contributionCalendar.weeks.flatMap((w) =>
  w.contributionDays.map((d) => ({ d: d.date, n: d.contributionCount }))
);
const byLanguage = Object.fromEntries(Object.entries(langs).sort((a, b) => b[1] - a[1]));
const totalBytes = Object.values(langs).reduce((s, v) => s + v, 0);

const publicSnapshot = {
  schema: "github-snapshot/2",
  generated_at: today,
  source: "GitHub REST + GraphQL (affiliation=owner,collaborator,organization_member)",
  identity: {
    login: identity.login,
    name: identity.name,
    bio: identity.bio,
    location: identity.location,
    blog: identity.blog,
    twitter: identity.twitter_username,
    account_created: identity.created_at.slice(0, 10),
    followers: identity.followers,
    following: identity.following,
  },
  totals: {
    repos_reachable: all.length,
    owned: owned.length,
    owned_private: owned.filter((r) => r.private).length,
    owned_public: owned.filter((r) => !r.private).length,
    collaborator_repos: all.length - owned.length,
    forks: owned.filter((r) => r.fork).length,
    stars_on_owned: owned.reduce((s, r) => s + r.stargazers_count, 0),
    first_repo: owned.map((r) => r.created_at).sort()[0].slice(0, 10),
  },
  contributions_12mo: {
    total: cc.contributionCalendar.totalContributions,
    commits_public: cc.totalCommitContributions,
    restricted_private: cc.restrictedContributionsCount,
    pull_requests: cc.totalPullRequestContributions,
    issues: cc.totalIssueContributions,
    series,
  },
  languages: {
    scope: `${owned.filter((r) => !r.fork).length} owned repos, excluding forks`,
    total_bytes: totalBytes,
    by_language: byLanguage,
  },
  repos_public: owned
    .filter((r) => !r.private && !isExcluded(r))
    .map(mini)
    .sort((a, b) => b.pushed.localeCompare(a.pushed)),
  // Repo kolaborator hanya dihitung — namanya tidak dipublikasikan karena
  // sebagian besar mengidentifikasi tempat kerja pemilik (owner decision 16 Dec 2026).
  excluded_from_public: {
    count: owned.filter(isExcluded).length,
    rule: "nama repo yang diidentifikasi pemilik tidak dipublikasikan (lihat scripts/snapshot-github.mjs)",
  },
  private_metadata_policy: INCLUDE_PRIVATE_METADATA
    ? "included — owner approved publishing private repo names (2026-12-16)"
    : "withheld — see data/private-inventory.local.json",
  ...(INCLUDE_PRIVATE_METADATA
    ? {
        repos_private: owned
          .filter((r) => r.private && !isExcluded(r))
          .map(mini)
          .sort((a, b) => b.pushed.localeCompare(a.pushed)),
      }
    : {}),
  private_inventory: {
    file: "data/private-inventory.local.json (gitignored)",
    count: owned.filter((r) => r.private).length,
  },
};

const privateInventory = {
  schema: "private-inventory/1",
  generated_at: today,
  repos: owned.filter((r) => r.private).map(mini).sort((a, b) => b.pushed.localeCompare(a.pushed)),
};

mkdirSync(resolve(ROOT, "data"), { recursive: true });

const PUBLIC_OUT = resolve(ROOT, "data/github-snapshot.json");
const nextJson = JSON.stringify(publicSnapshot, null, 1);

/** Isi tanpa `generated_at` — dipakai untuk memutuskan perlu-tulis-ulang.
 *  Tanpa ini, setiap run menghasilkan diff tanggal dan memicu commit kosong. */
function stable(doc) {
  const copy = JSON.parse(typeof doc === "string" ? doc : JSON.stringify(doc));
  delete copy.generated_at;
  return JSON.stringify(copy);
}

let previous = null;
try {
  previous = readFileSync(PUBLIC_OUT, "utf8");
} catch {
  previous = null;
}

const unchanged = previous !== null && stable(previous) === stable(nextJson);
if (!unchanged) {
  writeFileSync(PUBLIC_OUT, nextJson);
  writeFileSync(resolve(ROOT, "data/private-inventory.local.json"), JSON.stringify(privateInventory, null, 1));
}

const leak = JSON.stringify(publicSnapshot).match(/private_inventory/gi)?.length || 0;
console.log(unchanged ? "file: tidak berubah (isi sama, tanggal diabaikan)" : "file: diperbarui");
console.log(
  `snapshot: ${publicSnapshot.totals.owned_public} public · ${publicSnapshot.totals.owned_private} private (` +
    `${INCLUDE_PRIVATE_METADATA ? "names included" : "names withheld"}) · ` +
    `${publicSnapshot.totals.collaborator_repos} collaborator · ` +
    `${publicSnapshot.contributions_12mo.total} contributions/12mo · ${Object.keys(byLanguage).length} languages · ` +
    `${(totalBytes / 1048576).toFixed(1)} MiB`
);
