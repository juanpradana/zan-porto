"use client";

import { formatId } from "@/lib/format";
import type { Source } from "@/lib/types";

/**
 * Satu-satunya komponen yang boleh merender angka statistik.
 *
 * `source` dan `asOf` wajib di level tipe — tidak ada cara menulisnya kosong.
 * (PRD §7.4: build gagal jika `source` kosong. Di sini kita lebih ketat:
 *  keduanya di-require secara mutlak untuk semua nilai numerik.)
 */
export interface ReadoutProps {
  value: number;
  source: Source;
  asOf: string;
  /** Label bawah angka (contoh: "kontribusi"). */
  label: string;
  /** Bilah desimal, default 0. */
  fractionDigits?: number;
  /** Sufiks kecil di samping angka, mis. " privat". */
  suffix?: string;
}

export function Readout({
  value,
  source,
  asOf,
  label,
  fractionDigits = 0,
  suffix,
}: ReadoutProps) {
  if (source.length === 0 || asOf.length === 0) {
    // Pertahanan terakhir — pada level tipe ini seharusnya mustahil.
    throw new Error(`Readout: source & asOf wajib (value=${value})`);
  }
  return (
    <div className="readout" role="group" aria-label={`${formatId(value, fractionDigits)} ${label}`}>
      <span className="readout__value tabular" aria-hidden="true">
        {formatId(value, fractionDigits)}
        {suffix ? <span className="readout__suffix">{suffix}</span> : null}
      </span>
      <span className="readout__label">{label}</span>
      <span className="readout__src" data-source={source} data-asof={asOf}>
        <span className="mono-label">{source}</span>
        <span className="mono-label">{asOf}</span>
      </span>
    </div>
  );
}
