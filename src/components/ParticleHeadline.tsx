"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const HEADLINE_PAD = 44;

interface GlyphParticle {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

interface ParticleHeadlineProps {
  text: string;
  className?: string;
}

/**
 * Renders an accessible vector <h1> that seamlessly transitions to a live
 * high-DPI particle-fragmentation canvas on pointer hover (or tap impulse
 * on touch), scattering glyph particles away from the cursor and smoothly
 * reforming via damped spring physics when the cursor moves away.
 */
export function ParticleHeadline({ text, className = "" }: ParticleHeadlineProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [canvasActive, setCanvasActive] = useState(false);

  const simRef = useRef<{
    particles: GlyphParticle[];
    width: number;
    height: number;
    pointer: { x: number; y: number; vx: number; vy: number; active: boolean; lastMove: number };
    tapPulseUntil: number;
    tapX: number;
    tapY: number;
    settled: boolean;
  }>({
    particles: [],
    width: 0,
    height: 0,
    pointer: { x: -9999, y: -9999, vx: 0, vy: 0, active: false, lastMove: 0 },
    tapPulseUntil: 0,
    tapX: 0,
    tapY: 0,
    settled: true,
  });

  useEffect(() => {
    if (prefersReduced) {
      simRef.current.pointer.active = false;
      simRef.current.pointer.vx = 0;
      simRef.current.pointer.vy = 0;
      simRef.current.tapPulseUntil = 0;
      simRef.current.settled = true;
      setCanvasActive(false);
      return;
    }
    const heading = headingRef.current;
    const canvas = canvasRef.current;
    if (!heading || !canvas) return;

    const sampleHeadlineParticles = async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const rect = heading.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const fullW = rect.width + HEADLINE_PAD * 2;
      const fullH = rect.height + HEADLINE_PAD * 2;

      canvas.width = Math.floor(fullW * dpr);
      canvas.height = Math.floor(fullH * dpr);
      canvas.style.width = `${fullW}px`;
      canvas.style.height = `${fullH}px`;

      const offscreen = document.createElement("canvas");
      offscreen.width = Math.ceil(rect.width);
      offscreen.height = Math.ceil(rect.height);
      const octx = offscreen.getContext("2d");
      if (!octx) return;

      const style = window.getComputedStyle(heading);
      octx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      octx.textBaseline = "top";

      const accentStart = text.toLowerCase().indexOf("decisions");
      const accentEnd = accentStart >= 0 ? accentStart + "decisions".length : -1;

      // Sample character-by-character using DOM Range rects for sub-pixel kerning & wrap parity
      const textNode = heading.firstChild;
      if (textNode && textNode.nodeType === Node.TEXT_NODE) {
        const range = document.createRange();
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (/\s/.test(ch)) continue;
          try {
            range.setStart(textNode, i);
            range.setEnd(textNode, i + 1);
            const cRect = range.getBoundingClientRect();
            if (cRect.width === 0) continue;
            const cx = cRect.left - rect.left;
            const cy = cRect.top - rect.top;
            const isAccent = accentStart >= 0 && i >= accentStart && i < accentEnd;
            octx.fillStyle = isAccent ? "#315EF5" : "#14243A";
            octx.fillText(ch, cx, cy);
          } catch {
            // Ignore transient range edge errors
          }
        }
      } else {
        octx.fillStyle = "#14243A";
        octx.fillText(text, 0, 0);
      }

      const img = octx.getImageData(0, 0, offscreen.width, offscreen.height).data;
      const step = 3;
      const particles: GlyphParticle[] = [];

      for (let y = 0; y < offscreen.height; y += step) {
        for (let x = 0; x < offscreen.width; x += step) {
          const i = (y * offscreen.width + x) * 4;
          const alpha = img[i + 3];
          if (alpha > 105) {
            const r = img[i];
            const b = img[i + 2];
            const isBlue = b > r + 40;
            const px = x + HEADLINE_PAD;
            const py = y + HEADLINE_PAD;
            particles.push({
              hx: px,
              hy: py,
              x: px,
              y: py,
              vx: 0,
              vy: 0,
              size: step * 0.62,
              color: isBlue ? "#315EF5" : "#14243A",
            });
          }
        }
      }

      simRef.current.pointer.active = false;
      simRef.current.pointer.vx = 0;
      simRef.current.pointer.vy = 0;
      simRef.current.tapPulseUntil = 0;
      simRef.current.particles = particles;
      simRef.current.width = fullW;
      simRef.current.height = fullH;
      simRef.current.settled = true;
      setCanvasActive(false);
    };

    sampleHeadlineParticles();
    const ro = new ResizeObserver(() => {
      sampleHeadlineParticles();
    });
    ro.observe(heading);

    return () => ro.disconnect();
  }, [text, prefersReduced]);

  const startLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (prefersReduced) {
      simRef.current.pointer.active = false;
      simRef.current.pointer.vx = 0;
      simRef.current.pointer.vy = 0;
      simRef.current.tapPulseUntil = 0;
      simRef.current.settled = true;
      setCanvasActive(false);
      return;
    }
    const heading = headingRef.current;
    const canvas = canvasRef.current;
    if (!heading || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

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

    const render = (nowMs: number) => {
      if (!isInView || document.hidden) {
        stopLoop();
        return;
      }

      const dt = Math.min(0.032, (nowMs - prevTime) / 1000);
      prevTime = nowMs;
      const nowSec = nowMs / 1000;
      const sim = simRef.current;
      const { particles, pointer } = sim;

      if (particles.length === 0) {
        stopLoop();
        return;
      }

      const pulsing = nowSec < sim.tapPulseUntil;
      const interacting = pointer.active || pulsing;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, sim.width, sim.height);

      const px = pulsing ? sim.tapX : pointer.x;
      const py = pulsing ? sim.tapY : pointer.y;
      const reach = pulsing ? 135 : 96;
      let maxDisplacement = 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        let ax = (p.hx - p.x) * 48;
        let ay = (p.hy - p.y) * 48;

        if (interacting) {
          const dx = p.x - px;
          const dy = p.y - py;
          const dist = Math.hypot(dx, dy) || 0.1;
          if (dist < reach) {
            const u = 1 - dist / reach;
            const impulse = pulsing ? 4600 : 3400;
            const swirlX = -dy / dist;
            const swirlY = dx / dist;
            const swirl = ((i % 2 === 0 ? 1 : -1) * 300) * u * u;
            ax += (dx / dist) * impulse * u * u + swirlX * swirl + pointer.vx * 1.1 * u;
            ay += (dy / dist) * impulse * u * u + swirlY * swirl + pointer.vy * 1.1 * u;
          }
        }

        p.vx = (p.vx + ax * dt) * Math.exp(-dt * 5.8);
        p.vy = (p.vy + ay * dt) * Math.exp(-dt * 5.8);
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const disp = Math.hypot(p.x - p.hx, p.y - p.hy) + Math.hypot(p.vx, p.vy) * 0.04;
        if (disp > maxDisplacement) maxDisplacement = disp;

        const displacedRatio = Math.min(1, Math.hypot(p.x - p.hx, p.y - p.hy) / 28);
        ctx.fillStyle =
          displacedRatio > 0.35 && p.color === "#14243A"
            ? `rgba(49, 94, 245, ${0.45 + displacedRatio * 0.5})`
            : p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!interacting && maxDisplacement < 0.45) {
        for (let i = 0; i < particles.length; i++) {
          particles[i].x = particles[i].hx;
          particles[i].y = particles[i].hy;
          particles[i].vx = 0;
          particles[i].vy = 0;
        }
        sim.settled = true;
        stopLoop();
        setCanvasActive(false);
        return;
      }

      sim.settled = false;
      animId = window.requestAnimationFrame(render);
    };

    const startLoop = () => {
      if (running || !isInView || document.hidden) return;
      running = true;
      prevTime = performance.now();
      animId = window.requestAnimationFrame(render);
    };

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
    io.observe(heading);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isInView && !simRef.current.settled) {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    startLoopRef.current = startLoop;
    return () => {
      startLoopRef.current = null;
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stopLoop();
    };
  }, [prefersReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const heading = headingRef.current;
    if (!heading) return;
    const rect = heading.getBoundingClientRect();
    const sim = simRef.current;
    const nx = e.clientX - rect.left + HEADLINE_PAD;
    const ny = e.clientY - rect.top + HEADLINE_PAD;
    const nowSec = performance.now() / 1000;
    const dt = Math.max(0.008, nowSec - sim.pointer.lastMove);

    sim.pointer.vx = sim.pointer.active
      ? Math.max(-700, Math.min(700, (nx - sim.pointer.x) / dt))
      : 0;
    sim.pointer.vy = sim.pointer.active
      ? Math.max(-700, Math.min(700, (ny - sim.pointer.y) / dt))
      : 0;
    sim.pointer.x = nx;
    sim.pointer.y = ny;
    sim.pointer.active = true;
    sim.pointer.lastMove = nowSec;
    sim.settled = false;
    if (!canvasActive) setCanvasActive(true);
    startLoopRef.current?.();
  };

  const handlePointerLeave = () => {
    simRef.current.pointer.active = false;
    simRef.current.pointer.vx = 0;
    simRef.current.pointer.vy = 0;
  };

  const handleTapImpulse = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "mouse") return;
    const heading = headingRef.current;
    if (!heading) return;
    const rect = heading.getBoundingClientRect();
    const sim = simRef.current;
    sim.tapX = e.clientX - rect.left + HEADLINE_PAD;
    sim.tapY = e.clientY - rect.top + HEADLINE_PAD;
    sim.tapPulseUntil = performance.now() / 1000 + 0.35;
    sim.settled = false;
    setCanvasActive(true);
    startLoopRef.current?.();
  };

  const showCanvas = canvasActive && !prefersReduced;

  return (
    <div
      onPointerEnter={handlePointerMove}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handleTapImpulse}
      className="relative select-none"
    >
      <h1
        ref={headingRef}
        className={`${className} transition-opacity duration-150 ${
          showCanvas ? "opacity-0" : "opacity-100"
        }`}
      >
        {text}
      </h1>

      {!prefersReduced && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            left: `-${HEADLINE_PAD}px`,
            top: `-${HEADLINE_PAD}px`,
          }}
          className={`pointer-events-none absolute z-20 transition-opacity duration-150 ${
            showCanvas ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
