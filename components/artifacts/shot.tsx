import type { Shot as ShotData } from "@/lib/shots";

export interface ShotProps {
  shot: ShotData | null;
  alt: string;
  /** rasio tampilan, default 16/10 sesuai tangkapan 1440x900 */
  ratio?: string;
  className?: string;
  loading?: "lazy" | "eager";
}

/**
 * Tangkapan layar situs nyata. Ukuran intrinsik disertakan supaya tidak ada
 * pergeseran tata letak; gambar malas dimuat kecuali di layar pertama.
 */
export function Shot({ shot, alt, ratio = "16 / 10", className, loading = "lazy" }: ShotProps) {
  if (!shot?.file) return null;
  return (
    <figure className={`shot ${className ?? ""}`} style={{ aspectRatio: ratio }}>
      <img
        src={shot.file}
        alt={alt}
        width={shot.w}
        height={shot.h}
        loading={loading}
        decoding="async"
        sizes="(max-width: 900px) 100vw, 620px"
      />
    </figure>
  );
}
