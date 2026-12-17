"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  BASE_CAMERA,
  DAY_DX,
  type DayPoint,
  type Fit,
  fitTransformRange,
  layout,
  project,
  toScreen,
  toWeeks,
  Y_SCALE,
  type Camera,
} from "@/lib/spectrum3d";
import { formatId } from "@/lib/format";

export interface Spectrum3DProps {
  series: DayPoint[];
  ariaLabel: string;
  unitLabel: string;
}

const POSES: Camera[] = (() => {
  const out: Camera[] = [];
  for (const yaw of [-0.34, -0.17, 0, 0.17, 0.34])
    for (const pitch of [0.5, 0.62, 0.78]) out.push({ ...BASE_CAMERA, yaw, pitch });
  return out;
})();

interface Tokens {
  accent: string;
  ink: string;
  inkFaint: string;
  hairline: string;
}

function readTokens(el: HTMLElement): Tokens {
  const cs = getComputedStyle(el);
  const get = (n: string) => cs.getPropertyValue(n).trim();
  return {
    accent: get("--accent") || "#f8d866",
    ink: get("--ink") || "#e6e4de",
    inkFaint: get("--ink-faint") || "#7d8782",
    hairline: get("--hairline") || "#1e272a",
  };
}

/** hex/rgb → rgba dengan alpha. Dipakai supaya warna tetap dari token. */
function withAlpha(color: string, alpha: number): string {
  if (color.startsWith("#")) {
    const h = color.slice(1);
    const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    const n = parseInt(full.slice(0, 6), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }
  if (color.startsWith("rgb(")) return color.replace("rgb(", "rgba(").replace(")", `, ${alpha})`);
  return color;
}

/**
 * Waterfall spektrum kontribusi — 3D, canvas 2D, tanpa dependency.
 *
 * Setiap minggu satu "trace"; tinggi = kontribusi hari itu. Kamera menunduk
 * saat bagian ini masuk viewport, dan bergeser mengikuti pointer (parallax).
 * Semua transformasi memakai satu fit yang dihitung untuk seluruh rentang
 * kamera, jadi geometri tidak "bernapas" saat berputar.
 */
export function Spectrum3D({ series, ariaLabel, unitLabel }: Spectrum3DProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(series.length - 1);
  const [hovering, setHovering] = useState(false);

  const weeks = useMemo(() => toWeeks(series), [series]);
  const max = useMemo(() => Math.max(1, ...series.map((p) => p.n)), [series]);
  const pts = useMemo(() => layout(weeks, max), [weeks, max]);

  const camRef = useRef<Camera>({ ...BASE_CAMERA });
  const targetRef = useRef<Camera>({ ...BASE_CAMERA });
  const fitRef = useRef<Fit>({ scale: 1, ox: 0, oy: 0 });
  const sizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const tokensRef = useRef<Tokens | null>(null);
  const wakeRef = useRef<() => void>(() => {});
  const activeRef = useRef(active);
  activeRef.current = active;

  /** Render sekali. Dipanggil dari rAF loop / event. */
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { w, h } = sizeRef.current;
    if (w === 0 || h === 0) return;
    if (!tokensRef.current) tokensRef.current = readTokens(wrap);
    const t = tokensRef.current;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cam = camRef.current;
    const fit = fitRef.current;
    const activeIdx = activeRef.current;

    // Urutkan minggu dari jauh → dekat supaya tumpang tindih benar.
    const order = weeks.map((_, i) => i);

    for (const wi of order) {
      const week = weeks[wi]!;
      const depth = (weeks.length - 1 - wi) * 0.05;
      const near = 1 - Math.min(1, depth / ((weeks.length - 1) * 0.05 || 1));

      // Titik dasar & puncak untuk minggu ini
      const base: { X: number; Y: number }[] = [];
      const top: { X: number; Y: number }[] = [];
      const mid = (week.length - 1) / 2;

      for (let di = 0; di < week.length; di++) {
        const day = week[di]!;
        const p = { x: (di - mid) * DAY_DX, y: (day.n / max) * Y_SCALE, z: -depth };
        const qb = toScreen(project({ ...p, y: 0 }, cam), fit);
        const qt = toScreen(project(p, cam), fit);
        base.push({ X: qb.X, Y: qb.Y });
        top.push({ X: qt.X, Y: qt.Y });
      }

      // Badan minggu: garis-garis dari dasar ke puncak (trace individual)
      ctx.beginPath();
      for (let i = 0; i < top.length; i++) {
        ctx.moveTo(base[i]!.X, base[i]!.Y);
        ctx.lineTo(top[i]!.X, top[i]!.Y);
      }
      ctx.strokeStyle = withAlpha(t.accent, 0.16 + near * 0.28);
      ctx.lineWidth = 1;
      ctx.stroke();

      // Area di bawah puncak
      ctx.beginPath();
      ctx.moveTo(base[0]!.X, base[0]!.Y);
      for (let i = 0; i < top.length; i++) ctx.lineTo(top[i]!.X, top[i]!.Y);
      for (let i = base.length - 1; i >= 0; i--) ctx.lineTo(base[i]!.X, base[i]!.Y);
      ctx.closePath();
      ctx.fillStyle = withAlpha(t.accent, 0.05 + near * 0.1);
      ctx.fill();

      // Trace atas
      ctx.beginPath();
      ctx.moveTo(top[0]!.X, top[0]!.Y);
      for (let i = 1; i < top.length; i++) ctx.lineTo(top[i]!.X, top[i]!.Y);
      ctx.strokeStyle = withAlpha(t.accent, 0.3 + near * 0.6);
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Lantai minggu — menandai kedalaman
      ctx.beginPath();
      ctx.moveTo(base[0]!.X, base[0]!.Y);
      for (let i = 1; i < base.length; i++) ctx.lineTo(base[i]!.X, base[i]!.Y);
      ctx.strokeStyle = withAlpha(t.hairline, 0.9);
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Graticule horizontal (kontribusi 25/50/75/100%) — dekoratif
    for (const f of [0.25, 0.5, 0.75, 1]) {
      const y = Y_SCALE * f;
      const a = toScreen(project({ x: -1.05, y, z: 0 }, cam), fit);
      const b = toScreen(project({ x: 1.05, y, z: 0 }, cam), fit);
      ctx.beginPath();
      ctx.moveTo(a.X, a.Y);
      ctx.lineTo(b.X, b.Y);
      ctx.strokeStyle = withAlpha(t.hairline, 0.55);
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Marker hari terpilih — di minggu terakhir (paling dekat)
    const day = series[activeIdx];
    if (day) {
      const li = weeks.length - 1;
      const week = weeks[li]!;
      const di = week.findIndex((d) => d.d === day.d);
      if (di >= 0) {
        const midx = (week.length - 1) / 2;
        const p = { x: (di - midx) * DAY_DX, y: (day.n / max) * Y_SCALE, z: 0 };
        const s = toScreen(project(p, cam), fit);
        const b = toScreen(project({ ...p, y: 0 }, cam), fit);

        ctx.beginPath();
        ctx.moveTo(b.X, b.Y);
        ctx.lineTo(s.X, s.Y);
        ctx.strokeStyle = t.ink;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(s.X, s.Y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = t.accent;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s.X, s.Y, 7, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(t.accent, 0.35);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Label sumbu
    ctx.font = `500 10px ui-monospace, monospace`;
    ctx.fillStyle = withAlpha(t.inkFaint, 0.9);
    const left = toScreen(project({ x: -1.05, y: 0, z: 0 }, cam), fit);
    ctx.fillText("2025-12", left.X, left.Y + 14);
    const right = toScreen(project({ x: 1.05, y: 0, z: 0 }, cam), fit);
    const rt = "2026-12";
    ctx.fillText(rt, right.X - ctx.measureText(rt).width, right.Y + 14);
  }, [weeks, max, series]);

  // Ukuran + fit (sekali per resize)
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const applyFit = (w: number, h: number) => {
      sizeRef.current = { w, h };
      fitRef.current = fitTransformRange(pts, POSES, w, h, 0.05);
    };

    const ro = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect;
      if (!r) return;
      applyFit(r.width, r.height);
      tokensRef.current = null;
      draw();
    });
    ro.observe(wrap);
    const r = wrap.getBoundingClientRect();
    applyFit(r.width, r.height);
    draw();

    return () => ro.disconnect();
  }, [pts, draw]);

  // Animasi kamera — rAF hanya hidup selama kamera masih bergerak, lalu berhenti.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      camRef.current = { ...BASE_CAMERA, pitch: 0.62 };
      draw();
      return;
    }

    let raf = 0;
    let settle = 0;

    const tick = () => {
      raf = 0;
      const cam = camRef.current;
      const target = targetRef.current;
      const dy = (target.yaw - cam.yaw) * 0.12;
      const dp = (target.pitch - cam.pitch) * 0.12;

      if (Math.abs(dy) > 0.0004 || Math.abs(dp) > 0.0004) {
        cam.yaw += dy;
        cam.pitch += dp;
        draw();
        settle = 0;
        wake();
        return;
      }
      // biarkan 2 frame lagi untuk "mendarat", lalu tidur
      if (settle < 2) {
        settle += 1;
        draw();
        wake();
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;

    // Kamera menunduk saat bagian ini masuk viewport.
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (!e) return;
        const prog = Math.min(1, Math.max(0, (e.intersectionRatio - 0.1) / 0.6));
        targetRef.current.pitch = 0.82 - prog * 0.2; // 0.82 → 0.62
        settle = 0;
        wake();
      },
      { threshold: [0, 0.1, 0.25, 0.4, 0.55, 0.7] },
    );
    if (wrapRef.current) io.observe(wrapRef.current);
    wake();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [draw]);

  const onPointerMove = (e: React.PointerEvent) => {
    const wrap = wrapRef.current;
    if (!wrap || e.pointerType === "touch") return;
    const r = wrap.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5; // -0.5 .. 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5;
    targetRef.current.yaw = nx * 0.7;
    targetRef.current.pitch = Math.min(0.8, Math.max(0.46, 0.62 - ny * 0.22));

    // Pilih hari terdekat dari posisi layar
    const cam = camRef.current;
    const fit = fitRef.current;
    let best = activeRef.current;
    let bestD = Infinity;
    const li = weeks.length - 1;
    const week = weeks[li]!;
    const midx = (week.length - 1) / 2;
    for (let di = 0; di < week.length; di++) {
      const day = week[di]!;
      const p = { x: (di - midx) * DAY_DX, y: (day.n / max) * Y_SCALE, z: 0 };
      const s = toScreen(project(p, cam), fit);
      const dx = s.X - (e.clientX - r.left);
      const dy = s.Y - (e.clientY - r.top);
      const dd = dx * dx + dy * dy;
      if (dd < bestD) {
        bestD = dd;
        best = series.findIndex((x) => x.d === day.d);
      }
    }
    if (best >= 0) setActive(best);
    wakeRef.current();
  };

  const onPointerLeave = () => {
    targetRef.current.yaw = 0;
    targetRef.current.pitch = 0.62;
    wakeRef.current();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = series.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.min(n - 1, i + 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(n - 1);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 7));
    } else if (e.key === "PageDown") {
      e.preventDefault();
      setActive((i) => Math.min(n - 1, i + 7));
    } else {
      return;
    }
    draw();
  };

  const current = series[Math.min(Math.max(active, 0), series.length - 1)];
  const dateLabel = current
    ? new Date(current.d).toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <div className="spec3d">
      <div
        ref={wrapRef}
        className="spec3d__stage"
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={series.length - 1}
        aria-valuenow={active}
        aria-valuetext={current ? `${dateLabel}: ${current.n} ${unitLabel}` : ""}
        aria-describedby="spec3d-help"
        onPointerMove={onPointerMove}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => {
          setHovering(false);
          onPointerLeave();
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(series.length - 1)}
        data-hovering={hovering ? "on" : "off"}
      >
        <canvas ref={canvasRef} className="spec3d__canvas" aria-hidden="true" />
        <div className="spec3d__readout" aria-hidden="true">
          <span className="mono-label">{dateLabel}</span>
          <span className="spec3d__value tabular">
            {current && current.n > 0 ? "+" : ""}
            {current ? formatId(current.n) : "0"}
          </span>
        </div>
      </div>
      <p id="spec3d-help" className="spec3d__hint mono-label">
        53 minggu · 368 hari · ← → · Home · End
      </p>
    </div>
  );
}
