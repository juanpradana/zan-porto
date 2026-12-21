import shotsJson from "@/data/shots.json";

export interface Shot {
  slug: string;
  host: string;
  repo: string;
  file: string | null;
  state: "public" | "local-build" | "authenticated-redacted" | "login-gated" | "no-ui";
  w: number;
  h: number;
}

const ITEMS = shotsJson.items as Shot[];

export const SHOTS_CAPTURED_AT: string = shotsJson.captured_at;

/** Tangkapan layar untuk sebuah repo (atau null kalau belum ada / login-gated). */
export function shotForRepo(repo: string): Shot | null {
  return ITEMS.find((s) => s.repo === repo && s.file) ?? null;
}

export function shotForHost(host: string): Shot | null {
  return ITEMS.find((s) => s.host === host) ?? null;
}

export function allShots(): Shot[] {
  return ITEMS;
}

/** Rasio asli tangkapan (w/h) sebagai nilai CSS aspect-ratio. */
export function shotRatio(shot: Shot): string {
  return shot.w && shot.h ? `${shot.w} / ${shot.h}` : "16 / 10";
}
