"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface MapPin {
  label: string;
  /** posisi di dunia (unit sel grid) */
  x: number;
  /** fase awal sepanjang sumbu z (0..1) */
  phase: number;
}

export interface MapFieldProps {
  pins: MapPin[];
  /** label HUD (satu baris mode) */
  hud: { mode: string };
}

const CELL = 1; // unit dunia per sel
const FAR = 26; // sel sebelum kabut
const FOCAL = 0.9;
const HORIZON = 0.4; // posisi horizon relatif tinggi kanvas
const SPEED_IDLE = 0.55; // sel/detik saat diam
const SPEED_SCROLL = 2.4; // tambahan saat menggulir

type Draw = () => void;

/**
 * Lantai grid perspektif tanpa tepi (infinite plane), seperti peta terbuka:
 *
 * - grid digambar modulo `cells`, jadi seolah tak berujung ke arah horizon
 * - kamera bergerak maju terus (idle) dan lebih cepat saat halaman digulir
 * - pointer menggeser yaw/pitch kamera (parallax)
 * - pin host tertambat di koordinat dunia, berdatangan dari kabut lalu lewat
 * - kabut atmosferik memudarkan garis jauh → horizon alami, bukan garis potong
 *
 * Semua dalam canvas 2D. rAF berhenti saat kanvas keluar layar atau gerak
 * sudah tenang; reduced-motion memakai satu gambar statis.
 */
export function MapField({ pins, hud }: MapFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [coord, setCoord] = useState("0,000 · 0,000");
  const [zoom, setZoom] = useState(1);

  const stateRef = useRef({
    camZ: 0,
    camX: 0,
    yaw: 0,
    targetYaw: 0,
    pitch: 0,
    targetPitch: 0,
    scrollBoost: 0,
    speed: 0,
  });

  const drawRef = useRef<Draw>(() => {});

  const setup = useCallback(() => {
    const canvas = canvasRef.current;
    const wrapEl = wrapRef.current;
    if (!canvas || !wrapEl) return () => {};
    const wrap: HTMLDivElement = wrapEl;

    const ctx = canvas.getContext("2d");
    if (!ctx) return () => {};

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let visible = true;

    const css = getComputedStyle(wrap);
    const signal = css.getPropertyValue("--signal").trim() || "#7f9cf5";
    const ink = css.getPropertyValue("--ink").trim() || "#e6e4de";
    const faint = css.getPropertyValue("--ink-faint").trim() || "#7d8782";
    const hair = css.getPropertyValue("--hairline").trim() || "#1e272a";

    function resize() {
      const r = wrap.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      canvas!.style.width = `${w}px`;
      canvas!.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const draw: Draw = () => {
      const s = stateRef.current;
      const hor = h * HORIZON;
      const cx = w / 2;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Langit: gradasi gelap di atas horizon
      const sky = ctx.createLinearGradient(0, 0, 0, hor);
      sky.addColorStop(0, "rgba(0,0,0,0)");
      sky.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, hor);

      const f = h * FOCAL * (1 + s.pitch * 0.35);
      const cosY = Math.cos(s.yaw);
      const sinY = Math.sin(s.yaw);

      const project = (wx: number, wz: number) => {
        // geser ke ruang kamera, lalu rotasi yaw
        const dx = wx - s.camX;
        const dz = wz;
        const rx = dx * cosY - dz * sinY;
        const rz = dx * sinY + dz * cosY;
        if (rz <= 0.25) return null;
        return { X: cx + (rx * f) / rz, Y: hor + (f * 0.42) / rz, k: 1 / rz };
      };

      // ---- grid memanjang (garis z) ----
      const half = 14;
      for (let gx = -half; gx <= half; gx++) {
        const wx = gx * CELL;
        const near = project(wx, 0.6);
        const far = project(wx, FAR);
        if (!near || !far) continue;
        const alpha = 0.3 * (1 - Math.min(1, Math.abs(gx) / half));
        const grad = ctx.createLinearGradient(near.X, near.Y, far.X, far.Y);
        grad.addColorStop(0, hexA(ink, alpha));
        grad.addColorStop(1, hexA(ink, 0));
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(near.X, near.Y);
        ctx.lineTo(far.X, far.Y);
        ctx.stroke();
      }

      // ---- grid melintang (garis x), berulang tanpa akhir ----
      const phase = ((s.camZ % CELL) + CELL) % CELL;
      for (let i = 0; i < FAR; i++) {
        const gz = i * CELL + (CELL - phase || CELL);
        if (gz < 0.35) continue;
        const a = project(-half * CELL, gz);
        const b = project(half * CELL, gz);
        if (!a || !b) continue;
        const fade = 1 - gz / FAR;
        if (fade <= 0) continue;
        ctx.strokeStyle = hexA(ink, 0.32 * fade);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.X, a.Y);
        ctx.lineTo(b.X, b.Y);
        ctx.stroke();
      }

      // ---- kabut di horizon ----
      const fog = ctx.createLinearGradient(0, hor - h * 0.05, 0, hor + h * 0.34);
      fog.addColorStop(0, hexA(hair, 0.0));
      fog.addColorStop(0.5, hexA(hair, 0.55));
      fog.addColorStop(1, hexA(hair, 0));
      ctx.fillStyle = fog;
      ctx.fillRect(0, hor - h * 0.05, w, h * 0.39);

      // ---- pin host: tertambat di dunia, berulang sepanjang z ----
      for (const pin of pins) {
        // posisi z berulang: (camZ * speed factor + phase) modulo FAR
        const zWorld = ((pin.phase * FAR + s.camZ * 0.6) % FAR) + 0.6;
        const p = project(pin.x * 2.4, zWorld);
        if (!p) continue;
        const depth = Math.max(0, 1 - zWorld / FAR);
        if (depth <= 0.02) continue;

        const r = Math.max(1.2, 3.4 * p.k * 26 * depth);
        const alpha = Math.min(1, depth * 1.6);

        // garis tiang
        ctx.strokeStyle = hexA(signal, 0.55 * alpha);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.X, p.Y);
        ctx.lineTo(p.X, p.Y - r * 6);
        ctx.stroke();

        // kepala pin (belah ketupat)
        ctx.fillStyle = hexA(signal, alpha);
        ctx.beginPath();
        const hy = p.Y - r * 6;
        ctx.moveTo(p.X, hy - r);
        ctx.lineTo(p.X + r, hy);
        ctx.lineTo(p.X, hy + r);
        ctx.lineTo(p.X - r, hy);
        ctx.closePath();
        ctx.fill();

        // label
        if (depth > 0.28) {
          ctx.font = `${Math.max(9, 11 * depth)}px ui-monospace, monospace`;
          ctx.fillStyle = hexA(faint, Math.min(0.9, depth));
          ctx.fillText(pin.label, p.X + r + 6, hy + 3);
        }
      }

      // ---- horizon line ----
      ctx.strokeStyle = hexA(signal, 0.5);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, hor);
      ctx.lineTo(w, hor);
      ctx.stroke();

      // HUD
      const z = (s.camZ % 1000).toFixed(2);
      setCoord(`${s.camX.toFixed(2)}, ${z}`);
      setZoom(1 + Math.abs(s.yaw) * 4);
    };

    drawRef.current = draw;

    function tick(now: number) {
      raf = 0;
      const s = stateRef.current;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;

      // kamera maju terus
      s.speed += (SPEED_IDLE + s.scrollBoost - s.speed) * 0.08;
      s.camZ += s.speed * dt;
      s.scrollBoost *= 0.94;

      // pointer → yaw/pitch (parallax)
      s.yaw += (s.targetYaw - s.yaw) * 0.07;
      s.pitch += (s.targetPitch - s.pitch) * 0.07;

      draw();

      const moving =
        Math.abs(s.targetYaw - s.yaw) > 0.001 ||
        Math.abs(s.targetPitch - s.pitch) > 0.001 ||
        s.scrollBoost > 0.01;

      if (visible && !reduced) raf = requestAnimationFrame(tick);
      else if (moving && visible) raf = requestAnimationFrame(tick);
    }

    function kick() {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }

    resize();
    if (reduced) {
      draw();
    } else {
      kick();
    }

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      (es) => {
        visible = Boolean(es[0]?.isIntersecting);
        if (visible) kick();
      },
      { rootMargin: "80px" },
    );
    io.observe(wrap);

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = wrap.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      const s = stateRef.current;
      s.targetYaw = nx * 0.5;
      s.targetPitch = ny * 0.5;
      kick();
    };

    const onScroll = () => {
      const s = stateRef.current;
      s.scrollBoost = Math.min(6, s.scrollBoost + 0.9);
      kick();
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pins]);

  useEffect(() => setup(), [setup]);

  return (
    <div ref={wrapRef} className="mapfield" aria-hidden="true">
      <canvas ref={canvasRef} className="mapfield__canvas" />
      <div className="mapfield__hud">
        <span className="mono-label">{hud.mode}</span>
        <span className="mono-label">
          coord <b>{coord}</b>
        </span>
        <span className="mono-label">
          zoom <b>{zoom.toFixed(2)}×</b>
        </span>
      </div>
    </div>
  );
}

/** #rrggbb + alpha → rgba() */
function hexA(hex: string, alpha: number): string {
  const h = hex.trim();
  if (h.startsWith("rgb")) return h;
  const v = h.replace("#", "");
  const full = v.length === 3 ? v.split("").map((c) => c + c).join("") : v.slice(0, 6);
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}
