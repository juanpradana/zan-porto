import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_FILE = /\.[a-zA-Z0-9]+$/;

/** Negara berbahasa Indonesia — pengunjung dari sini tetap mendapat /id. */
const HOME_COUNTRIES = new Set(["ID", "TL"]);

/** Urutan header yang dipakai untuk menebak negara pengunjung. */
const COUNTRY_HEADERS = [
  "cf-ipcountry", // Cloudflare (farzani.my.id di balik Cloudflare)
  "x-vercel-ip-country", // Vercel
  "x-country-code", // beberapa proxy lain
  "x-geo-country",
];

function detectCountry(request: NextRequest): string | null {
  for (const name of COUNTRY_HEADERS) {
    const v = request.headers.get(name);
    if (v && /^[A-Za-z]{2}$/.test(v)) return v.toUpperCase();
  }
  return null;
}

/**
 * Situs bilingual dengan prefiks locale wajib: /id dan /en.
 *
 * Pemilihan bahasa di akar ("/"):
 *   1. Cookie NEXT_LOCALE — pilihan eksplisit pengunjung lewat tombol ID/EN.
 *   2. Negara IP: di luar Indonesia → /en, Indonesia → /id.
 *   3. Tanpa petunjuk → /id (bahasa default).
 *
 * Prefiks yang sudah ditulis sendiri (/id/... atau /en/...) tidak pernah
 * ditimpa: orang yang mengetik URL-nya sendiri lebih tahu.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/favicon.ico" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const hasLocale = /^\/(id|en)(\/|$)/.test(pathname);
  if (hasLocale) return NextResponse.next();

  const cookie = request.cookies.get("NEXT_LOCALE")?.value;
  let locale: "id" | "en" = "id";

  if (cookie === "en" || cookie === "id") {
    locale = cookie;
  } else {
    const country = detectCountry(request);
    if (country && !HOME_COUNTRIES.has(country)) locale = "en";
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const res = NextResponse.redirect(url);
  // Beri tahu cache/CDN bahwa jawabannya bergantung pada negara pengunjung,
  // supaya /id tidak tersaji ke pengunjung dari luar Indonesia.
  res.headers.set("Vary", "CF-IPCountry, X-Vercel-IP-Country");
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};
