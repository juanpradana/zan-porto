#!/usr/bin/env node
/**
 * privacy-audit.mjs — gate sebelum tiap rilis.
 *
 * Gagal (exit 1) kalau ada istilah yang membocorkan tempat kerja, unit kerja,
 * atau jabatan pemilik di berkas yang akan tampil di situs.
 *
 * Kata kuncinya sengaja TIDAK ditulis di berkas ini — dibaca dari
 * data/privacy-terms.local.json (gitignored) supaya daftar itu sendiri tidak
 * ikut ter-commit. Tanpa berkas itu, audit hanya memeriksa pola umum di bawah.
 *
 * Usage: node scripts/privacy-audit.mjs [dir ...]
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SCAN_DIRS = process.argv.slice(2).length ? process.argv.slice(2) : ["docs", "data", "design", "src", "app", "components", "content"];
const EXT = /\.(md|mdx|ts|tsx|js|jsx|mjs|json|css|html|txt)$/i;
const SKIP = /(node_modules|\.next|out|dist|\.git|\.local\.json|privacy-terms)/;

/** Pola umum yang tidak butuh daftar rahasia. */
const GENERIC = [
  /\b(ASN|aparatur sipil|pegawai negeri|PNS)\b/i,
  /\b(jabatan|pangkat|golongan ruang|unit kerja)\b/i,
  /\b(kementerian|kemen\w+)\b/i,
  /\b(ditjen|direktorat jenderal)\b/i,
  /\b(balai monitor)\b/i,
  /\b(ahli pertama|ahli muda|ahli madya)\b/i,
];

function loadLocal() {
  try {
    return JSON.parse(readFileSync(join(ROOT, "data/privacy-terms.local.json"), "utf8"));
  } catch {
    return { terms: [], allow: [] };
  }
}

const local = loadLocal();
const terms = [...GENERIC, ...(local.terms || []).map((t) => new RegExp(t, "i"))];
// Strings the owner approved (e.g. live hostnames) are masked before matching.
const allow = (local.allow || []).map((s) => s.toLowerCase());
const hits = [];

function walk(dir) {
  let st;
  try {
    st = statSync(dir);
  } catch {
    return;
  }
  if (st.isFile()) return check(dir);
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (SKIP.test(full)) continue;
    if (statSync(full).isDirectory()) walk(full);
    else if (EXT.test(name)) check(full);
  }
}

function check(file) {
  const raw = readFileSync(file, "utf8");
  raw.split("\n").forEach((lineText, i) => {
    if (lineText.includes("privacy-ok")) return; // baris aturan yang menyebut istilahnya sendiri
    let text = lineText;
    for (const a of allow) text = text.replaceAll(a, "«allowed»").replaceAll(a.toUpperCase(), "«allowed»");
    for (const re of terms) {
      const m = text.match(re);
      if (m) hits.push({ file: relative(ROOT, file), line: i + 1, match: m[0] });
    }
  });
}

for (const d of SCAN_DIRS) walk(join(ROOT, d));

if (hits.length) {
  console.error(`privacy-audit: ${hits.length} temuan`);
  for (const h of hits) console.error(`  ${h.file}:${h.line}  "${h.match}"`);
  process.exit(1);
}
console.log(`privacy-audit: 0 temuan (${SCAN_DIRS.join(", ")}; ${terms.length} pola)`);
