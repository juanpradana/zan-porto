"use client";

import { useCallback, useMemo, useRef, useState } from "react";

import { formatId } from "@/lib/format";

export interface TraceProps {
  /** Seri harian. Urutan: terlama → terbaru. */
  series: { d: string; n: number }[];
  /** Label aksesibel untuk keseluruhan grafik. */
  ariaLabel: string;
  /** Teks satuan saat menyebut nilai satu hari. */
  unitLabel: string;
}

const VB_W = 1000;
const VB_H = 200;
const PAD_TOP = 14;
const PAD_BOTTOM = 10;

/**
 * Trace kontribusi — SVG, 368 titik, interaktif.
 *
 * Kenapa SVG dan bukan canvas/WebGL: 368 titik, harus tajam di semua DPI,
 * bisa di-print, bisa diakses keyboard, nol dependensi (PRD §17).
 *
 * Marker digambar sebagai elemen HTML yang diposisikan persen, bukan `<circle>`
 * di dalam viewBox — karena viewBox memakai `preserveAspectRatio="none"` agar
 * garis tidak terdistorsi; kalau marker ikut di dalamnya ia akan jadi elips.
 */
export function Trace({ series, ariaLabel, unitLabel }: TraceProps) {
  const total = series.length;
  const lastIndex = total - 1;
  const [active, setActive] = useState(lastIndex);
  const hostRef = useRef<HTMLDivElement>(null);

  const max = useMemo(() => Math.max(1, ...series.map((p) => p.n)), [series]);

  const geom = useMemo(() => {
    const innerH = VB_H - PAD_TOP - PAD_BOTTOM;
    const stepX = total > 1 ? VB_W / (total - 1) : VB_W;
    const points = series.map((p, i) => {
      const x = i * stepX;
      const y = PAD_TOP + innerH - (p.n / max) * innerH;
      return { x, y, ...p };
    });
    const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
    const area = `${line} L${VB_W} ${VB_H - PAD_BOTTOM} L0 ${VB_H - PAD_BOTTOM} Z`;
    return { points, line, area };
  }, [series, max, total]);

  const current = series[Math.min(Math.max(active, 0), lastIndex)];
  const activePoint = geom.points[Math.min(Math.max(active, 0), lastIndex)];

  const indexFromClientX = useCallback(
    (clientX: number): number => {
      const host = hostRef.current;
      if (!host) return lastIndex;
      const rect = host.getBoundingClientRect();
      if (rect.width === 0) return lastIndex;
      const ratio = (clientX - rect.left) / rect.width;
      return Math.min(lastIndex, Math.max(0, Math.round(ratio * lastIndex)));
    },
    [lastIndex],
  );

  function onPointerMove(e: React.PointerEvent) {
    if (e.pointerType === "touch") return; // sentuh = tap, bukan hover
    setActive(indexFromClientX(e.clientX));
  }

  function onPointerDown(e: React.PointerEvent) {
    setActive(indexFromClientX(e.clientX));
  }

  function onKeyDown(e: React.KeyboardEvent) {
    switch (e.key) {
      case "ArrowLeft":
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case "ArrowRight":
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.min(lastIndex, i + 1));
        break;
      case "Home":
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        e.preventDefault();
        setActive(lastIndex);
        break;
      case "PageDown":
        e.preventDefault();
        setActive((i) => Math.min(lastIndex, i - 28));
        break;
      case "PageUp":
        e.preventDefault();
        setActive((i) => Math.max(0, i + 28));
        break;
      default:
        break;
    }
  }

  if (!current || !activePoint) return null;

  // Rasio 0..1 terhadap lebar plot. Marker diposisikan dengan calc() supaya
  // titik pertama/terakhir tidak pernah menonjol keluar tepi (inset 4px).
  const markerRatio = activePoint.x / VB_W;
  const markerTop = (activePoint.y / VB_H) * 100;
  const dateLabel = new Date(current.d).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="trace">
      <div
        ref={hostRef}
        className="trace__host"
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={lastIndex}
        aria-valuenow={active}
        aria-valuetext={`${dateLabel}: ${current.n} ${unitLabel}`}
        aria-describedby="trace-help"
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        onBlur={() => setActive(lastIndex)}
      >
        <svg
          className="trace__svg"
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="trace-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.20" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* graticule: 4 garis horizontal — dekoratif, bukan pembawa informasi */}
          {[0.25, 0.5, 0.75, 1].map((f) => (
            <line
              key={f}
              x1={0}
              x2={VB_W}
              y1={PAD_TOP + (VB_H - PAD_TOP - PAD_BOTTOM) * (1 - f)}
              y2={PAD_TOP + (VB_H - PAD_TOP - PAD_BOTTOM) * (1 - f)}
              stroke="var(--hairline)"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          <path d={geom.area} fill="url(#trace-fill)" />
          <path
            d={geom.line}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={1.5}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Marker: HTML, bukan SVG, supaya tidak terdistorsi oleh non-uniform scale */}
        <div
          className="trace__cursor"
          style={{ left: `calc(4px + ${markerRatio.toFixed(6)} * (100% - 8px))` }}
          aria-hidden="true"
        >
          <span
            className="trace__dot"
            style={{ top: `${markerTop}%` }}
            data-pulse={current.n > 0 ? "on" : "off"}
          />
        </div>
      </div>

      <div className="trace__readout" aria-hidden="true">
        <span className="mono-label">{dateLabel}</span>
        <span className="trace__value tabular">
          {current.n > 0 ? "+" : ""}
          {formatId(current.n)}
        </span>
      </div>

      <p id="trace-help" className="trace__hint mono-label">
        ← → · Home · End
      </p>
    </div>
  );
}
