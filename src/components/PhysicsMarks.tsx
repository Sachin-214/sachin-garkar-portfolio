"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/* 1. Hero 4-Mark Cluster Strip (Telemyr-inspired Droplet Shatter & Reform)   */
/* -------------------------------------------------------------------------- */

export interface HeroPillarMark {
  id: string;
  targetHref: string;
  label: string;
  sublabel: string;
  pattern: "grid" | "flow" | "ring" | "constellation";
}

const HERO_PILLAR_MARKS: HeroPillarMark[] = [
  {
    id: "bi",
    targetHref: "/work/financial-business-intelligence",
    label: "Data & Business Intelligence",
    sublabel: "Transforming data into meaningful business insights.",
    pattern: "grid",
  },
  {
    id: "python",
    targetHref: "/work/monitoring-automation-log-analytics",
    label: "Development & Automation",
    sublabel: "Building applications and automating complex workflows.",
    pattern: "flow",
  },
  {
    id: "etl",
    targetHref: "/work/sales-operations-dashboard",
    label: "Reporting & Data Engineering",
    sublabel: "Creating reliable data pipelines and reporting systems.",
    pattern: "ring",
  },
  {
    id: "ai",
    targetHref: "/work/ai-interview-question-classification",
    label: "AI-Driven Solutions",
    sublabel: "Applying machine learning and AI to practical business challenges.",
    pattern: "constellation",
  },
];

interface ParentDot {
  pillarIndex: number;
  hx: number; // home x (normalized around pillar center, in px relative to spotSize)
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  currentRadius: number;
  color: string;
}

interface GrainDroplet {
  parentIdx: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  goTime: number;
  state: "waiting" | "flying" | "merging";
}

function getPatternOffsets(pattern: HeroPillarMark["pattern"], scale: number) {
  const s = scale;
  switch (pattern) {
    case "grid":
      return [
        { dx: -0.24 * s, dy: 0.14 * s, r: 0.105 * s, accent: false },
        { dx: -0.08 * s, dy: 0.02 * s, r: 0.115 * s, accent: false },
        { dx: 0.08 * s, dy: -0.1 * s, r: 0.125 * s, accent: true },
        { dx: 0.24 * s, dy: -0.22 * s, r: 0.115 * s, accent: false },
        { dx: -0.08 * s, dy: 0.22 * s, r: 0.085 * s, accent: false },
        { dx: 0.08 * s, dy: 0.16 * s, r: 0.095 * s, accent: false },
        { dx: 0.24 * s, dy: 0.06 * s, r: 0.105 * s, accent: false },
      ];
    case "flow":
      return [
        { dx: -0.27 * s, dy: -0.14 * s, r: 0.105 * s, accent: false },
        { dx: -0.1 * s, dy: -0.04 * s, r: 0.12 * s, accent: true },
        { dx: 0.08 * s, dy: 0.05 * s, r: 0.115 * s, accent: false },
        { dx: 0.26 * s, dy: 0.15 * s, r: 0.11 * s, accent: false },
        { dx: -0.12 * s, dy: 0.18 * s, r: 0.085 * s, accent: false },
        { dx: 0.14 * s, dy: -0.17 * s, r: 0.09 * s, accent: false },
      ];
    case "ring": {
      const pts: { dx: number; dy: number; r: number; accent: boolean }[] = [
        { dx: 0, dy: 0, r: 0.125 * s, accent: true },
      ];
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI * 2) / 6 - Math.PI / 6;
        pts.push({
          dx: Math.cos(angle) * 0.26 * s,
          dy: Math.sin(angle) * 0.26 * s,
          r: 0.085 * s,
          accent: false,
        });
      }
      return pts;
    }
    case "constellation":
      return [
        { dx: -0.22 * s, dy: -0.16 * s, r: 0.095 * s, accent: false },
        { dx: 0.02 * s, dy: -0.22 * s, r: 0.115 * s, accent: false },
        { dx: 0.24 * s, dy: -0.06 * s, r: 0.12 * s, accent: true },
        { dx: -0.05 * s, dy: 0.06 * s, r: 0.13 * s, accent: false },
        { dx: 0.18 * s, dy: 0.2 * s, r: 0.09 * s, accent: false },
        { dx: -0.24 * s, dy: 0.17 * s, r: 0.085 * s, accent: false },
      ];
  }
}

export function HeroMarksStrip() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cellRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const prefersReduced = useReducedMotion();
  const startLoopRef = useRef<(() => void) | null>(null);

  // Mutable simulation state stored in ref for interaction-driven 60fps loop
  const simRef = useRef<{
    dots: ParentDot[];
    grains: GrainDroplet[];
    pillarCenters: { x: number; y: number; spotSize: number; brokeAt: number; lastInside: boolean }[];
    pointer: { x: number; y: number; vx: number; vy: number; active: boolean; lastMove: number };
    pulseUntil: number[];
    settled: boolean;
  }>({
    dots: [],
    grains: [],
    pillarCenters: [],
    pointer: { x: -9999, y: -9999, vx: 0, vy: 0, active: false, lastMove: 0 },
    pulseUntil: [0, 0, 0, 0],
    settled: true,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawStaticDots = () => {
      const rect = container.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      simRef.current.dots.forEach((d) => {
        ctx.beginPath();
        ctx.arc(d.hx, d.hy, d.baseRadius, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();
      });
    };

    const rebuildLayout = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const centers: typeof simRef.current.pillarCenters = [];
      const dots: ParentDot[] = [];

      HERO_PILLAR_MARKS.forEach((mark, pIdx) => {
        const cell = cellRefs.current[pIdx];
        if (!cell) return;
        const spotEl = cell.querySelector<HTMLElement>("[data-spot]");
        const target = spotEl ?? cell;
        const cRect = target.getBoundingClientRect();
        const cx = cRect.left - rect.left + cRect.width / 2;
        const cy = cRect.top - rect.top + cRect.height / 2;
        const spotSize = Math.min(cRect.width, cRect.height);

        centers.push({
          x: cx,
          y: cy,
          spotSize,
          brokeAt: -10,
          lastInside: false,
        });

        const offsets = getPatternOffsets(mark.pattern, spotSize);
        offsets.forEach((o) => {
          dots.push({
            pillarIndex: pIdx,
            hx: cx + o.dx,
            hy: cy + o.dy,
            x: cx + o.dx,
            y: cy + o.dy,
            vx: 0,
            vy: 0,
            baseRadius: o.r,
            currentRadius: o.r,
            color: o.accent ? "#315EF5" : "#14243A",
          });
        });
      });

      simRef.current.pillarCenters = centers;
      simRef.current.dots = dots;
      simRef.current.grains = [];
      simRef.current.settled = true;

      if (prefersReduced || simRef.current.settled) {
        drawStaticDots();
      }
    };

    rebuildLayout();
    const ro = new ResizeObserver(rebuildLayout);
    ro.observe(container);

    const triggerBurst = (pIdx: number, originX: number, originY: number, nowSec: number) => {
      const sim = simRef.current;
      const center = sim.pillarCenters[pIdx];
      if (!center) return;
      if (nowSec - center.brokeAt < 0.55) return;
      center.brokeAt = nowSec;

      // Remove existing grains belonging to this pillar cleanly or merge them
      sim.grains = sim.grains.filter((g) => sim.dots[g.parentIdx]?.pillarIndex !== pIdx);

      const spotU = center.spotSize;
      sim.dots.forEach((dot, dotIdx) => {
        if (dot.pillarIndex !== pIdx) return;
        const area = Math.PI * dot.baseRadius * dot.baseRadius;
        const shardCount = 5;
        let usedArea = 0;

        for (let i = 0; i < shardCount; i++) {
          const share = i === shardCount - 1 ? area - usedArea : (area / shardCount) * (0.65 + Math.random() * 0.7);
          const safeShare = Math.max(area * 0.08, share);
          usedArea += safeShare;
          const shardR = Math.max(2.1, Math.sqrt(safeShare / Math.PI) * 0.92);

          const dx = dot.hx - originX + (Math.random() - 0.5) * 14;
          const dy = dot.hy - originY + (Math.random() - 0.5) * 14;
          const dist = Math.hypot(dx, dy) || 1;
          const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.75;
          const speed = spotU * (2.6 + Math.random() * 2.4);

          sim.grains.push({
            parentIdx: dotIdx,
            x: dot.hx + (Math.random() - 0.5) * 4,
            y: dot.hy + (Math.random() - 0.5) * 4,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            r: shardR,
            color: dot.color,
            goTime: nowSec + Math.min(0.14, dist / (spotU * 5)) + Math.random() * 0.08,
            state: "waiting",
          });
        }
        dot.currentRadius = dot.baseRadius * 0.25;
      });
    };

    if (prefersReduced) {
      drawStaticDots();
      return () => ro.disconnect();
    }

    let animId = 0;
    let running = false;
    let isInView = true;
    let prevTime = performance.now();

    const stopLoop = () => {
      if (animId) {
        window.cancelAnimationFrame(animId);
        animId = 0;
      }
      running = false;
    };

    const step = (nowMs: number) => {
      if (!isInView || document.hidden) {
        stopLoop();
        return;
      }

      const dt = Math.min(0.032, (nowMs - prevTime) / 1000);
      prevTime = nowMs;
      const nowSec = nowMs / 1000;

      const rect = container.getBoundingClientRect();
      const sim = simRef.current;
      const { pointer, pillarCenters, dots } = sim;

      // Decay pointer velocity when idle
      if (nowSec - pointer.lastMove > 0.08) {
        pointer.vx *= Math.exp(-dt * 12);
        pointer.vy *= Math.exp(-dt * 12);
      }

      // Check burst triggers per pillar
      let pulsingAny = false;
      pillarCenters.forEach((center, pIdx) => {
        const dist = Math.hypot(pointer.x - center.x, pointer.y - center.y);
        const inside = pointer.active && dist < center.spotSize * 0.72;
        const pulsed = nowSec < sim.pulseUntil[pIdx];
        if (pulsed) pulsingAny = true;

        if ((inside && !center.lastInside) || (pulsed && nowSec - center.brokeAt > 0.6)) {
          triggerBurst(pIdx, inside ? pointer.x : center.x, inside ? pointer.y : center.y, nowSec);
        }
        center.lastInside = inside;
      });

      // Update parent dots (radius recovery + soft pointer repulsion)
      let maxDotMotion = 0;
      dots.forEach((dot, idx) => {
        const hasActiveGrains = sim.grains.some((g) => g.parentIdx === idx);
        const targetR = hasActiveGrains ? dot.baseRadius * 0.22 : dot.baseRadius;
        dot.currentRadius += (targetR - dot.currentRadius) * Math.min(1, dt * 8);

        let fx = (dot.hx - dot.x) * 48;
        let fy = (dot.hy - dot.y) * 48;

        if (pointer.active) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const d = Math.hypot(dx, dy);
          const reach = 52;
          if (d < reach && d > 0.1) {
            const u = 1 - d / reach;
            fx += (dx / d) * 620 * u * u;
            fy += (dy / d) * 620 * u * u;
          }
        }

        dot.vx = (dot.vx + fx * dt) * Math.exp(-dt * 7.5);
        dot.vy = (dot.vy + fy * dt) * Math.exp(-dt * 7.5);
        dot.x += dot.vx * dt;
        dot.y += dot.vy * dt;

        const motion =
          Math.hypot(dot.x - dot.hx, dot.y - dot.hy) +
          Math.hypot(dot.vx, dot.vy) * 0.03 +
          Math.abs(dot.baseRadius - dot.currentRadius);
        if (motion > maxDotMotion) maxDotMotion = motion;
      });

      // Update dispersed grain droplets
      const nextGrains: GrainDroplet[] = [];
      for (let i = 0; i < sim.grains.length; i++) {
        const g = sim.grains[i];
        const parent = dots[g.parentIdx];
        if (!parent) continue;
        const center = pillarCenters[parent.pillarIndex];
        const insidePillar =
          (pointer.active &&
            center &&
            Math.hypot(pointer.x - center.x, pointer.y - center.y) < center.spotSize * 0.9) ||
          nowSec < sim.pulseUntil[parent.pillarIndex];

        if (g.state === "waiting") {
          if (nowSec >= g.goTime) {
            g.state = "flying";
          } else {
            nextGrains.push(g);
            continue;
          }
        }

        // Pointer repulsion field while cursor stays near
        if (pointer.active) {
          const dx = g.x - pointer.x;
          const dy = g.y - pointer.y;
          const d = Math.hypot(dx, dy);
          const reach = 64;
          if (d < reach && d > 0.1) {
            const u = 1 - d / reach;
            const f = 2200 * u * u;
            g.vx += ((dx / d) * f + pointer.vx * 1.4 * u) * dt;
            g.vy += ((dy / d) * f + pointer.vy * 1.4 * u) * dt;
          }
        }

        // Damped harmonic spring pull back to parent dot once cursor moves away
        const timeSinceBurst = center ? nowSec - center.brokeAt : 1;
        const pullStrength = insidePillar && timeSinceBurst < 1.2 ? 6 : 38;
        const damping = insidePillar && timeSinceBurst < 0.7 ? 2.6 : 6.2;

        const homeDx = parent.x - g.x;
        const homeDy = parent.y - g.y;
        const homeDist = Math.hypot(homeDx, homeDy);

        g.vx = (g.vx + homeDx * pullStrength * dt) * Math.exp(-dt * damping);
        g.vy = (g.vy + homeDy * pullStrength * dt) * Math.exp(-dt * damping);
        g.x += g.vx * dt;
        g.y += g.vy * dt;

        // Soft containment inside container bounds
        if (g.x < 8) {
          g.x = 8;
          g.vx = Math.abs(g.vx) * 0.5;
        } else if (g.x > rect.width - 8) {
          g.x = rect.width - 8;
          g.vx = -Math.abs(g.vx) * 0.5;
        }
        if (g.y < 8) {
          g.y = 8;
          g.vy = Math.abs(g.vy) * 0.5;
        } else if (g.y > rect.height - 8) {
          g.y = rect.height - 8;
          g.vy = -Math.abs(g.vy) * 0.5;
        }

        if (!insidePillar && timeSinceBurst > 0.4 && homeDist < parent.baseRadius * 0.9) {
          g.state = "merging";
          g.r *= Math.exp(-dt * 12);
          if (g.r < 0.8) {
            continue;
          }
        }

        nextGrains.push(g);
      }
      sim.grains = nextGrains;

      // Settle cleanly to static frame and stop rAF when idle
      if (!pointer.active && !pulsingAny && sim.grains.length === 0 && maxDotMotion < 0.18) {
        for (let i = 0; i < dots.length; i++) {
          dots[i].x = dots[i].hx;
          dots[i].y = dots[i].hy;
          dots[i].vx = 0;
          dots[i].vy = 0;
          dots[i].currentRadius = dots[i].baseRadius;
        }
        sim.settled = true;
        drawStaticDots();
        stopLoop();
        return;
      }

      sim.settled = false;

      // Draw frame
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Draw parent dots
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (d.currentRadius < 0.5) continue;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();
      }

      // Draw velocity-stretched grain droplets
      for (let i = 0; i < sim.grains.length; i++) {
        const g = sim.grains[i];
        const speed = Math.hypot(g.vx, g.vy);
        const stretch = Math.min(2.4, 1 + speed / 260);
        const angle = Math.atan2(g.vy, g.vx);

        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, g.r * stretch, g.r / Math.sqrt(stretch), 0, 0, Math.PI * 2);
        ctx.fillStyle = g.color;
        ctx.fill();
        ctx.restore();
      }

      animId = window.requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (running || !isInView || document.hidden) return;
      running = true;
      prevTime = performance.now();
      animId = window.requestAnimationFrame(step);
    };

    startLoopRef.current = startLoop;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        if (!isInView) {
          stopLoop();
        } else if (!simRef.current.settled && !document.hidden) {
          startLoop();
        }
      },
      { rootMargin: "80px" }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isInView && !simRef.current.settled) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const nowSec = performance.now() / 1000;
      const dt = Math.max(0.008, nowSec - simRef.current.pointer.lastMove);

      simRef.current.pointer.vx = simRef.current.pointer.active
        ? Math.max(-900, Math.min(900, (nx - simRef.current.pointer.x) / dt))
        : 0;
      simRef.current.pointer.vy = simRef.current.pointer.active
        ? Math.max(-900, Math.min(900, (ny - simRef.current.pointer.y) / dt))
        : 0;
      simRef.current.pointer.x = nx;
      simRef.current.pointer.y = ny;
      simRef.current.pointer.active = true;
      simRef.current.pointer.lastMove = nowSec;
      simRef.current.settled = false;
      startLoop();
    };

    const onPointerLeave = () => {
      simRef.current.pointer.active = false;
      simRef.current.pointer.vx = 0;
      simRef.current.pointer.vy = 0;
    };

    container.addEventListener("pointerenter", onPointerMove);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointerup", onPointerLeave);
    container.addEventListener("pointercancel", onPointerLeave);

    return () => {
      startLoopRef.current = null;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      container.removeEventListener("pointerenter", onPointerMove);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointerup", onPointerLeave);
      container.removeEventListener("pointercancel", onPointerLeave);
      stopLoop();
    };
  }, [prefersReduced]);

  const handleTouchPulse = (pIdx: number) => {
    if (prefersReduced) return;
    simRef.current.pulseUntil[pIdx] = performance.now() / 1000 + 0.45;
    simRef.current.settled = false;
    startLoopRef.current?.();
  };

  return (
    <div
      ref={containerRef}
      className="relative select-none rounded-2xl border border-[#E3E7EE] bg-white/85 backdrop-blur-sm"
    >
      {/* Full-container overlay canvas so dispersed droplets cross borders seamlessly */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
      />

      <div className="relative z-20 grid grid-cols-2 divide-y divide-[#E3E7EE] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {HERO_PILLAR_MARKS.map((mark, idx) => (
          <Link
            key={mark.id}
            ref={(el) => {
              cellRefs.current[idx] = el;
            }}
            href={mark.targetHref}
            onPointerDown={(e) => {
              if (e.pointerType !== "mouse") {
                handleTouchPulse(idx);
              }
            }}
            className={`group relative flex flex-col items-center justify-between px-4 py-7 text-center transition-colors duration-200 hover:bg-[#FAFAF8]/60 sm:px-6 sm:py-8 ${
              idx % 2 === 0 ? "border-r border-[#E3E7EE] sm:border-r-0" : ""
            }`}
          >
            <div
              data-spot
              className="h-24 w-24 sm:h-28 sm:w-28"
              aria-hidden="true"
            />
            <div className="mt-3">
              <p className="font-display text-sm font-medium tracking-tight text-[#14243A] transition-colors group-hover:text-[#315EF5] sm:text-base">
                {mark.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5F6B7C]">
                {mark.sublabel}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
