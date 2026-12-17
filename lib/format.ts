/** Format angka dengan koma ribuan gaya Indonesia (1.015) dan desimal koma. */
export function formatId(value: number, frac = 0): string {
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: frac,
    maximumFractionDigits: frac,
  }).format(value);
}

export function formatMiB(bytes: number): string {
  return `${formatId(bytes / 1048576, 1)} MiB`;
}

/** 62,7 → "62,7" untuk teks. */
export function pct(part: number, whole: number, frac = 1): string {
  return `${formatId((part / whole) * 100, frac)}%`;
}

export function shortDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}
