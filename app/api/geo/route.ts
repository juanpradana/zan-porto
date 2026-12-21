import { NextResponse, type NextRequest } from "next/server";

/**
 * Diagnostik kecil: negara yang dilihat server dari header CDN.
 * Dipakai untuk memastikan pemilihan bahasa otomatis benar-benar bekerja —
 * kalau header tidak sampai, country bernilai null dan middleware jatuh ke /id.
 */
export const dynamic = "force-dynamic";

const HEADERS = ["cf-ipcountry", "x-vercel-ip-country", "x-country-code", "x-geo-country"];

export function GET(request: NextRequest) {
  let country: string | null = null;
  let from: string | null = null;

  for (const h of HEADERS) {
    const v = request.headers.get(h);
    if (v && /^[A-Za-z]{2}$/.test(v)) {
      country = v.toUpperCase();
      from = h;
      break;
    }
  }

  return NextResponse.json(
    { country, from },
    { headers: { "Cache-Control": "no-store" } },
  );
}
