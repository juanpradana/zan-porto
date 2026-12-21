import { shotRatio, type Shot as ShotData } from "@/lib/shots";

export interface ShotProps {
  shot: ShotData | null;
  alt: string;
  /** rasio tampilan; default mengikuti rasio asli tangkapan supaya tidak terpotong */
  ratio?: string;
  className?: string;
  loading?: "lazy" | "eager";
}

/**
 * Tangkapan layar situs nyata. Ukuran intrinsik disertakan supaya tidak ada
 * pergeseran tata letak; gambar malas dimuat kecuali di layar pertama.
 */
export function Shot({ shot, alt, ratio, className, loading = "lazy" }: ShotProps) {
  if (!shot?.file) return null;
  return (
    <figure className={`shot ${className ?? ""}`} style={{ aspectRatio: ratio ?? shotRatio(shot) }}>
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
