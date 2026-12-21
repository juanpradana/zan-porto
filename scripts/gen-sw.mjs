#!/usr/bin/env node
/**
 * gen-sw.mjs — menulis public/sw.js sesudah `next build`.
 *
 * Versi cache diambil dari .next/BUILD_ID supaya setiap deploy punya nama cache
 * sendiri dan cache lama dihapus pada `activate`. Tanpa daftar precache yang
 * di-hardcode: aset hashed di-cache saat pertama diminta (cache-first), navigasi
 * network-first dengan fallback halaman yang pernah dibuka.
 *
 * Dijalankan otomatis oleh `npm run build` (postbuild). Gagal tidak mematikan
 * build — service worker ini hanya tambahan.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const buildIdPath = join(ROOT, ".next", "BUILD_ID");

let version = Date.now().toString(36);
if (existsSync(buildIdPath)) {
  version = readFileSync(buildIdPath, "utf8").trim() || version;
}

const sw = `/* dibangkitkan oleh scripts/gen-sw.mjs — versi ${version} */
const CACHE = "farzani-shell-${version}";
const OFFLINE = "/id";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll([OFFLINE])).catch(() => {}).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("farzani-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Navigasi: network-first, cache sebagai cadangan saat offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match(OFFLINE))),
    );
    return;
  }

  // Aset build ber-hash: cache-first (namanya sudah content-addressed).
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
            return res;
          }),
      ),
    );
    return;
  }

  // Sisanya (ikon, tangkapan layar, font): stale-while-revalidate.
  event.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => hit);
      return hit || net;
    }),
  );
});
`;

writeFileSync(join(ROOT, "public", "sw.js"), sw, "utf8");
console.log(`gen-sw: public/sw.js (cache farzani-shell-${version})`);
