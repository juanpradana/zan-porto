import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_FILE = /\.[a-zA-Z0-9]+$/;

/**
 * Situs bilingual dengan prefiks locale wajib: /id dan /en.
 * "/" dialihkan ke "/id" (bahasa default). Bahasa Inggris tetap dapat
 * diakses langsung dan diindeks (§14).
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

  const url = request.nextUrl.clone();
  url.pathname = `/id${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};
