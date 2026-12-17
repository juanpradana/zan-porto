/**
 * Proyeksi 3D untuk waterfall spektrum kontribusi.
 *
 * Murni matematika — tanpa DOM, tanpa React. Bisa diuji di Node.
 * Sumbu: x = hari dalam seminggu, y = jumlah kontribusi, z = kedalaman minggu
 * (minggu terbaru di z = 0, terlama paling jauh).
 */

export interface DayPoint {
  d: string;
  n: number;
}

export interface V3 {
  x: number;
  y: number;
  z: number;
}

export interface Camera {
  yaw: number;
  pitch: number;
  dist: number;
  focal: number;
}

export const BASE_CAMERA: Camera = {
  yaw: 0,
  pitch: 0.62, // rad — menunduk ke bidang data
  dist: 3.05,
  focal: 1.62,
};

/** Jarak antar-minggu pada sumbu z (unit dunia). */
export const WEEK_GAP = 0.05;
/** Jarak antar-hari pada sumbu x. */
export const DAY_DX = 0.3;
/** Tinggi maksimum batang data (unit dunia). */
export const Y_SCALE = 0.9;

/** Kelompokkan seri harian menjadi minggu-minggu, urut lama → baru. */
export function toWeeks(series: DayPoint[]): DayPoint[][] {
  const weeks: DayPoint[][] = [];
  for (let i = 0; i < series.length; i += 7) weeks.push(series.slice(i, i + 7));
  return weeks;
}

/**
 * Susun titik dunia untuk setiap hari.
 * `max` menormalkan tinggi; `weeks` harus urut lama → baru.
 */
export function layout(weeks: DayPoint[][], max: number): V3[] {
  const out: V3[] = [];
  const n = weeks.length;
  const safeMax = Math.max(1, max);
  for (let wi = 0; wi < n; wi++) {
    const week = weeks[wi]!;
    const depth = (n - 1 - wi) * WEEK_GAP;
    const mid = (week.length - 1) / 2;
    for (let di = 0; di < week.length; di++) {
      const day = week[di]!;
      out.push({
        x: (di - mid) * DAY_DX,
        y: (day.n / safeMax) * Y_SCALE,
        z: -depth,
      });
    }
  }
  return out;
}

export interface Projected {
  x: number;
  y: number;
  /** faktor skala perspektif — makin besar makin dekat kamera */
  s: number;
  /** jarak dari kamera (untuk pengurutan / alpha) */
  z: number;
}

export function project(p: V3, cam: Camera): Projected {
  const cy = Math.cos(cam.yaw);
  const sy = Math.sin(cam.yaw);
  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;

  const cp = Math.cos(cam.pitch);
  const sp = Math.sin(cam.pitch);
  const y2 = p.y * cp - z1 * sp;
  const z2 = p.y * sp + z1 * cp;

  const zc = Math.max(0.2, z2 + cam.dist);
  const s = cam.focal / zc;
  return { x: x1 * s, y: y2 * s, s, z: zc };
}

export interface Fit {
  scale: number;
  ox: number;
  oy: number;
}

/**
 * Hitung transformasi layar yang memuat SEMUA titik pada bingkai kamera dasar.
 * Dihitung sekali per ukuran kanvas: kalau dihitung ulang per frame, objek akan
 * "bernapas" (skala ikut berubah) setiap kali kamera bergerak.
 */
export function fitTransform(points: V3[], cam: Camera, w: number, h: number, pad = 0.06): Fit {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    const q = project(p, cam);
    if (q.x < minX) minX = q.x;
    if (q.x > maxX) maxX = q.x;
    if (q.y < minY) minY = q.y;
    if (q.y > maxY) maxY = q.y;
  }
  const spanX = Math.max(1e-6, maxX - minX);
  const spanY = Math.max(1e-6, maxY - minY);
  const usableW = w * (1 - pad * 2);
  const usableH = h * (1 - pad * 2);
  const scale = Math.min(usableW / spanX, usableH / spanY);
  const ox = w / 2 - ((minX + maxX) / 2) * scale;
  const oy = h / 2 - ((minY + maxY) / 2) * scale;
  return { scale, ox, oy };
}

export interface Screen {
  X: number;
  Y: number;
  s: number;
  z: number;
}

export function toScreen(q: Projected, fit: Fit): Screen {
  return { X: fit.ox + q.x * fit.scale, Y: fit.oy + q.y * fit.scale, s: q.s * fit.scale, z: q.z };
}


/**
 * Fit yang aman untuk seluruh rentang kamera yang diizinkan.
 *
 * Kalau fit dihitung ulang per frame, objek "bernapas" (skalanya ikut berubah
 * saat pengguna menggerakkan kamera). Kalau fit dihitung hanya untuk kamera
 * dasar, rotasi bisa mendorong titik keluar kanvas. Jadi: hitung sekali dari
 * gabungan beberapa pose, lalu pakai untuk semua pose.
 */
export function fitTransformRange(
  points: V3[],
  poses: Camera[],
  w: number,
  h: number,
  pad = 0.06,
): Fit {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const cam of poses) {
    for (const p of points) {
      const q = project(p, cam);
      if (q.x < minX) minX = q.x;
      if (q.x > maxX) maxX = q.x;
      if (q.y < minY) minY = q.y;
      if (q.y > maxY) maxY = q.y;
    }
  }
  const spanX = Math.max(1e-6, maxX - minX);
  const spanY = Math.max(1e-6, maxY - minY);
  const scale = Math.min((w * (1 - pad * 2)) / spanX, (h * (1 - pad * 2)) / spanY);
  return {
    scale,
    ox: w / 2 - ((minX + maxX) / 2) * scale,
    oy: h / 2 - ((minY + maxY) / 2) * scale,
  };
}
