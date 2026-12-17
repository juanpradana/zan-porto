/**
 * Tipe kontrak data. Angka statistik HANYA boleh dirender lewat <Readout>.
 * `source` tidak boleh kosong — tipe template literal membuatnya mustahil.
 */

/** Sumber angka yang diakui. `dossier:${string}` untuk klaim per-karya. */
export type Source =
  | "github-snapshot"
  | "domains"
  | "hosts"
  | "site"
  | `dossier:${string}`;

export type Locale = "id" | "en";

export type Accent = "amber" | "peri" | "rose" | "teal";

/** Sebuah readout: angka + sumber + cap tanggal. `asOf` wajib untuk semua
 *  nilai numerik (PRD §7.4) — dan di sini diwajibkan mutlak agar tidak ada
 *  pengecualian. */
export interface ReadoutData {
  value: number;
  source: Source;
  asOf: string;
}
