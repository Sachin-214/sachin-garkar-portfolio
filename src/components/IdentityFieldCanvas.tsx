"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type DisciplineMode = "data" | "ai" | "automation" | "engineering";

interface ModeMeta {
  id: DisciplineMode;
  label: string;
  caption: string;
  stages: string[];
}

const MODES: ModeMeta[] = [
  {
    id: "data",
    label: "Data in Motion",
    caption: "Raw datasets converging into analytical patterns, distributions, and insights",
    stages: ["Raw Records", "Pattern Extraction", "Structured Insights"],
  },
  {
    id: "ai",
    label: "Intelligence & Models",
    caption: "Connected inference layers modeling classification, features, and prediction",
    stages: ["Input Features", "Model Layers", "Prediction"],
  },
  {
    id: "automation",
    label: "Automated Workflows",
    caption: "Orchestrated process nodes linking triggers, logic branches, and system execution",
    stages: ["Trigger", "Workflow Routing", "Automated Execution"],
  },
  {
    id: "engineering",
    label: "Data Pipelines",
    caption: "Ingestion, transformation, and schema validation into decision-ready reporting",
    stages: ["Ingest", "Transform", "Validate", "Reporting"],
  },
];

interface FieldNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hx: number;
  hy: number;
  r: number;
  accent: boolean;
  hub: boolean;
  phase: number;
}

interface EdgeSpec {
  from: number;
  to: number;
  accent: boolean;
}

interface FragmentShard {
  parentIdx: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

interface LayoutBlueprint {
  targets: { hx: number; hy: number; r: number; accent: boolean; hub: boolean }[];
  edges: EdgeSpec[];
}

const NODE_COUNT = 96;

function seeded(i: number, salt: number): number {
  const s = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

function buildBlueprint(w: number, h: number, mode: DisciplineMode): LayoutBlueprint {
  const padX = Math.max(32, Math.min(68, w * 0.07));
  const padYTop = Math.max(28, h * 0.11);
  const padYBottom = Math.max(40, h * 0.16);
  const uw = Math.max(160, w - padX * 2);
  const uh = Math.max(110, h - padYTop - padYBottom);

  const targets: LayoutBlueprint["targets"] = [];
  const edges: EdgeSpec[] = [];

  if (mode === "data") {
    // 0..27: Unstructured raw scatter on left (0% - 28%)
    // 28..51: Converging stream lanes in middle (32% - 58%)
    // 52..95: Structured analytical bar columns & trend ridge on right (63% - 98%)
    for (let i = 0; i < NODE_COUNT; i++) {
      if (i < 28) {
        const rx = seeded(i, 1) * 0.27;
        const ry = 0.08 + seeded(i, 2) * 0.84;
        targets.push({
          hx: padX + rx * uw,
          hy: padYTop + ry * uh,
          r: 2.0 + seeded(i, 3) * 1.1,
          accent: false,
          hub: false,
        });
      } else if (i < 52) {
        const idx = i - 28;
        const lane = idx % 4;
        const step = Math.floor(idx / 4);
        const t = (step + 0.5) / 6;
        const laneY = 0.22 + lane * 0.18 + Math.sin(t * Math.PI * 1.6 + lane) * 0.06;
        targets.push({
          hx: padX + (0.31 + t * 0.27) * uw,
          hy: padYTop + laneY * uh,
          r: 2.2,
          accent: lane === 1 && step >= 3,
          hub: false,
        });
      } else {
        const idx = i - 52;
        const cols = 7;
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const heights = [4, 5, 4, 6, 7, 8, 9];
        const maxInCol = heights[col] ?? 6;
        const clampedRow = Math.min(row, maxInCol - 1);
        const x = padX + (0.64 + (col / (cols - 1)) * 0.34) * uw;
        const baseY = padYTop + 0.92 * uh;
        const spacingY = (uh * 0.82) / 8;
        const y = baseY - clampedRow * spacingY;
        const isPeak = clampedRow === maxInCol - 1 || (col >= 4 && clampedRow >= maxInCol - 2);
        targets.push({
          hx: x,
          hy: y,
          r: clampedRow === maxInCol - 1 ? 3.8 : 2.3,
          accent: isPeak,
          hub: clampedRow === maxInCol - 1,
        });
      }
    }

    // Connect converging lanes sequentially & connect peak trend ridge
    for (let lane = 0; lane < 4; lane++) {
      for (let step = 0; step < 5; step++) {
        const a = 28 + step * 4 + lane;
        const b = 28 + (step + 1) * 4 + lane;
        edges.push({ from: a, to: b, accent: lane === 1 });
      }
    }
    // Find actual highest node per column for the trend ridge
    const colTops: number[] = [];
    for (let col = 0; col < 7; col++) {
      let bestIdx = 52 + col;
      let bestY = Infinity;
      for (let i = 52; i < NODE_COUNT; i++) {
        if ((i - 52) % 7 === col && targets[i].hy < bestY) {
          bestY = targets[i].hy;
          bestIdx = i;
        }
      }
      colTops.push(bestIdx);
    }
    for (let c = 0; c < colTops.length - 1; c++) {
      edges.push({ from: colTops[c], to: colTops[c + 1], accent: true });
    }
    return { targets, edges };
  }

  if (mode === "ai") {
    // 4-layer neural inference network (24 primary network nodes) + 72 contextual feature/cluster points
    const layers = [
      { x: 0.14, count: 5 },
      { x: 0.39, count: 7 },
      { x: 0.64, count: 6 },
      { x: 0.87, count: 4 },
    ];
    const layerIndices: number[][] = [];
    let cursor = 0;

    layers.forEach((layer, lIdx) => {
      const ids: number[] = [];
      for (let k = 0; k < layer.count; k++) {
        const yFrac = (k + 1) / (layer.count + 1);
        const isOutput = lIdx === layers.length - 1;
        const isActiveHidden = (lIdx === 1 && (k === 2 || k === 4)) || (lIdx === 2 && (k === 1 || k === 3));
        targets.push({
          hx: padX + layer.x * uw,
          hy: padYTop + yFrac * uh,
          r: isOutput ? 4.4 : 3.5,
          accent: isOutput || isActiveHidden,
          hub: true,
        });
        ids.push(cursor++);
      }
      layerIndices.push(ids);
    });

    // Connect selective weighted edges between adjacent layers
    for (let l = 0; l < layerIndices.length - 1; l++) {
      const curr = layerIndices[l];
      const next = layerIndices[l + 1];
      curr.forEach((a, ai) => {
        next.forEach((b, bi) => {
          const normA = ai / Math.max(1, curr.length - 1);
          const normB = bi / Math.max(1, next.length - 1);
          if (Math.abs(normA - normB) <= 0.42) {
            edges.push({
              from: a,
              to: b,
              accent: targets[a].accent && targets[b].accent,
            });
          }
        });
      });
    }

    // Remaining nodes form subtle orbital micro-features around primary hubs
    const hubCount = cursor;
    for (let i = cursor; i < NODE_COUNT; i++) {
      const parentId = (i - cursor) % hubCount;
      const parent = targets[parentId];
      const angle = seeded(i, 7) * Math.PI * 2;
      const dist = 14 + seeded(i, 9) * 16;
      targets.push({
        hx: parent.hx + Math.cos(angle) * dist,
        hy: parent.hy + Math.sin(angle) * dist,
        r: 1.6,
        accent: parent.accent && i % 3 === 0,
        hub: false,
      });
    }

    return { targets, edges };
  }

  if (mode === "automation") {
    // 9 primary workflow hubs arranged in a clean branching + converging DAG
    const hubs = [
      { x: 0.1, y: 0.5, accent: true }, // 0: Trigger
      { x: 0.28, y: 0.5, accent: false }, // 1: Parse / Normalize
      { x: 0.48, y: 0.24, accent: true }, // 2: Branch A
      { x: 0.48, y: 0.5, accent: false }, // 3: Branch B
      { x: 0.48, y: 0.76, accent: false }, // 4: Branch C
      { x: 0.68, y: 0.36, accent: true }, // 5: Merge & Verify
      { x: 0.68, y: 0.66, accent: false }, // 6: Exception Handler
      { x: 0.88, y: 0.36, accent: true }, // 7: Automated Output
      { x: 0.88, y: 0.66, accent: false }, // 8: Audit Log
    ];

    hubs.forEach((hSpec) => {
      targets.push({
        hx: padX + hSpec.x * uw,
        hy: padYTop + hSpec.y * uh,
        r: 5.0,
        accent: hSpec.accent,
        hub: true,
      });
    });

    const workflowLinks: [number, number, boolean][] = [
      [0, 1, true],
      [1, 2, true],
      [1, 3, false],
      [1, 4, false],
      [2, 5, true],
      [3, 5, false],
      [3, 6, false],
      [4, 6, false],
      [5, 7, true],
      [6, 8, false],
      [5, 8, false],
    ];
    workflowLinks.forEach(([from, to, accent]) => {
      edges.push({ from, to, accent });
    });

    // Cluster remaining particles neatly around hubs and along workflow segments
    const hubTotal = hubs.length;
    for (let i = hubTotal; i < NODE_COUNT; i++) {
      const idx = i - hubTotal;
      if (idx < 36) {
        // Orbiting ring around each workflow hub
        const hubId = idx % hubTotal;
        const slot = Math.floor(idx / hubTotal);
        const angle = (slot / 4) * Math.PI * 2 + hubId * 0.5;
        const radius = 15 + (slot % 2) * 5;
        targets.push({
          hx: targets[hubId].hx + Math.cos(angle) * radius,
          hy: targets[hubId].hy + Math.sin(angle) * radius,
          r: 1.9,
          accent: targets[hubId].accent && slot % 2 === 0,
          hub: false,
        });
      } else {
        // Waypoint nodes placed along the workflow links
        const link = workflowLinks[idx % workflowLinks.length];
        const a = targets[link[0]];
        const b = targets[link[1]];
        const t = 0.25 + ((Math.floor(idx / workflowLinks.length) % 3) * 0.25);
        targets.push({
          hx: a.hx + (b.hx - a.hx) * t,
          hy: a.hy + (b.hy - a.hy) * t,
          r: 1.7,
          accent: link[2],
          hub: false,
        });
      }
    }

    return { targets, edges };
  }

  // mode === "engineering" ("Data Pipelines"): Ingest -> Transform -> Validate -> Structured Table
  // 0..19: Unaligned incoming records (left)
  // 20..43: Funnelled transformation streams (center-left)
  // 44..55: Validation gate checkpoints (center-right)
  // 56..95: Clean 8x5 schema-aligned output table (right)
  for (let i = 0; i < NODE_COUNT; i++) {
    if (i < 20) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const jitterX = (seeded(i, 11) - 0.5) * 0.04;
      const jitterY = (seeded(i, 12) - 0.5) * 0.14;
      targets.push({
        hx: padX + (0.06 + col * 0.055 + jitterX) * uw,
        hy: padYTop + (0.14 + row * 0.17 + jitterY) * uh,
        r: 2.2,
        accent: false,
        hub: false,
      });
    } else if (i < 44) {
      const idx = i - 20;
      const lane = idx % 4;
      const step = Math.floor(idx / 4);
      const t = step / 5;
      const startY = 0.2 + lane * 0.2;
      const targetY = 0.28 + lane * 0.145;
      const y = startY + (targetY - startY) * t;
      targets.push({
        hx: padX + (0.31 + t * 0.22) * uw,
        hy: padYTop + y * uh,
        r: 2.2,
        accent: lane === 1 || lane === 2,
        hub: false,
      });
    } else if (i < 56) {
      const idx = i - 44;
      const gateCol = idx % 2;
      const gateRow = Math.floor(idx / 2);
      targets.push({
        hx: padX + (0.59 + gateCol * 0.045) * uw,
        hy: padYTop + (0.18 + (gateRow / 5) * 0.64) * uh,
        r: 3.3,
        accent: true,
        hub: true,
      });
    } else {
      const idx = i - 56;
      const cols = 5;
      const rows = 8;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      targets.push({
        hx: padX + (0.71 + (col / (cols - 1)) * 0.25) * uw,
        hy: padYTop + (0.14 + (row / (rows - 1)) * 0.72) * uh,
        r: row === 0 ? 3.1 : 2.3,
        accent: row === 0 || col === 0,
        hub: row === 0,
      });
    }
  }

  // Connect transformation stream lanes and gate-to-table rows
  for (let lane = 0; lane < 4; lane++) {
    for (let step = 0; step < 5; step++) {
      edges.push({
        from: 20 + step * 4 + lane,
        to: 20 + (step + 1) * 4 + lane,
        accent: lane === 1 || lane === 2,
      });
    }
  }
  for (let r = 0; r < 6; r++) {
    edges.push({ from: 44 + r * 2, to: 44 + r * 2 + 1, accent: true });
  }
  for (let r = 0; r < 8; r++) {
    edges.push({ from: 56 + r * 5, to: 56 + r * 5 + 4, accent: r === 0 });
  }

  return { targets, edges };
}

export function IdentityFieldCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [mode, setMode] = useState<DisciplineMode>("data");

  const activeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];

  const simRef = useRef<{
    nodes: FieldNode[];
    edges: EdgeSpec[];
    shards: FragmentShard[];
    w: number;
    h: number;
    mode: DisciplineMode;
    pointer: { x: number; y: number; vx: number; vy: number; active: boolean; lastMove: number };
    pulse: { x: number; y: number; until: number };
    lastShardSpawn: number;
    packetTime: number;
    settled: boolean;
  }>({
    nodes: [],
    edges: [],
    shards: [],
    w: 0,
    h: 0,
    mode: "data",
    pointer: { x: -9999, y: -9999, vx: 0, vy: 0, active: false, lastMove: 0 },
    pulse: { x: 0, y: 0, until: 0 },
    lastShardSpawn: 0,
    packetTime: 0,
    settled: true,
  });

  const startLoopRef = useRef<(() => void) | null>(null);
  const renderStaticRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    simRef.current.mode = mode;
    const { nodes, w, h } = simRef.current;
    if (w > 0 && h > 0 && nodes.length === NODE_COUNT) {
      const bp = buildBlueprint(w, h, mode);
      simRef.current.edges = bp.edges;
      for (let i = 0; i < nodes.length; i++) {
        const t = bp.targets[i];
        nodes[i].hx = t.hx;
        nodes[i].hy = t.hy;
        nodes[i].r = t.r;
        nodes[i].accent = t.accent;
        nodes[i].hub = t.hub;
      }
      if (prefersReduced) {
        renderStaticRef.current?.();
      } else {
        simRef.current.settled = false;
        startLoopRef.current?.();
      }
    }
  }, [mode, prefersReduced]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawCurrentFrame = (showPackets: boolean) => {
      const { nodes, edges, shards, w, h, pointer, packetTime, mode: currentMode } = simRef.current;
      ctx.clearRect(0, 0, w, h);

      // 3. Draw structural edges + traveling packets (packets pause when idle)
      for (let eIdx = 0; eIdx < edges.length; eIdx++) {
        const e = edges[eIdx];
        const a = nodes[e.from];
        const b = nodes[e.to];
        if (!a || !b) continue;

        const nearPointer =
          pointer.active &&
          (Math.hypot(a.x - pointer.x, a.y - pointer.y) < 110 ||
            Math.hypot(b.x - pointer.x, b.y - pointer.y) < 110);

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = nearPointer
          ? "rgba(49, 94, 245, 0.5)"
          : e.accent
          ? "rgba(49, 94, 245, 0.24)"
          : "rgba(20, 36, 58, 0.13)";
        ctx.lineWidth = nearPointer || e.accent ? 1.35 : 1;
        ctx.stroke();

        if (showPackets && (e.accent || eIdx % 2 === 0)) {
          const speed = currentMode === "automation" ? 0.55 : 0.42;
          const t = (packetTime * speed + eIdx * 0.27) % 1;
          const px = a.x + (b.x - a.x) * t;
          const py = a.y + (b.y - a.y) * t;
          ctx.beginPath();
          ctx.arc(px, py, e.accent ? 2.1 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle = e.accent ? "rgba(49, 94, 245, 0.85)" : "rgba(20, 36, 58, 0.35)";
          ctx.fill();
        }
      }

      // 4. Draw subtle hub rings & nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const disp = Math.hypot(n.x - n.hx, n.y - n.hy);
        const excited = Math.min(1, disp / 36);

        if (n.hub) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 4.5 + excited * 3, 0, Math.PI * 2);
          ctx.strokeStyle = n.accent
            ? `rgba(49, 94, 245, ${0.22 + excited * 0.4})`
            : `rgba(20, 36, 58, ${0.12 + excited * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + excited * 0.9, 0, Math.PI * 2);
        if (n.accent || excited > 0.32) {
          ctx.fillStyle = n.accent
            ? "#315EF5"
            : `rgba(49, 94, 245, ${0.48 + excited * 0.48})`;
        } else {
          ctx.fillStyle = "rgba(20, 36, 58, 0.78)";
        }
        ctx.fill();
      }

      // 5. Draw velocity-stretched fragmentation shards
      for (let i = 0; i < shards.length; i++) {
        const s = shards[i];
        const spd = Math.hypot(s.vx, s.vy);
        const stretch = Math.min(2.2, 1 + spd / 240);
        const angle = Math.atan2(s.vy, s.vx);

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, s.r * stretch, s.r / Math.sqrt(stretch), 0, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
        ctx.restore();
      }
    };

    const renderStatic = () => {
      for (const n of simRef.current.nodes) {
        n.x = n.hx;
        n.y = n.hy;
        n.vx = 0;
        n.vy = 0;
      }
      simRef.current.shards = [];
      simRef.current.settled = true;
      drawCurrentFrame(false);
    };

    renderStaticRef.current = renderStatic;

    const applyResize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      simRef.current.w = rect.width;
      simRef.current.h = rect.height;

      const bp = buildBlueprint(rect.width, rect.height, simRef.current.mode);
      simRef.current.edges = bp.edges;

      if (simRef.current.nodes.length === 0) {
        simRef.current.nodes = bp.targets.map((t, i) => ({
          x: t.hx,
          y: t.hy,
          vx: 0,
          vy: 0,
          hx: t.hx,
          hy: t.hy,
          r: t.r,
          accent: t.accent,
          hub: t.hub,
          phase: i * 0.41,
        }));
        simRef.current.settled = true;
      } else {
        simRef.current.nodes.forEach((n, i) => {
          const t = bp.targets[i];
          if (!t) return;
          n.hx = t.hx;
          n.hy = t.hy;
          n.r = t.r;
          n.accent = t.accent;
          n.hub = t.hub;
        });
      }

      if (prefersReduced || simRef.current.settled) {
        renderStatic();
      }
    };

    applyResize();
    const ro = new ResizeObserver(applyResize);
    ro.observe(container);

    const spawnBurstShards = (originX: number, originY: number, radius: number, nowSec: number) => {
      const sim = simRef.current;
      if (nowSec - sim.lastShardSpawn < 0.08) return;
      if (sim.shards.length > 90) return;
      sim.lastShardSpawn = nowSec;

      for (let i = 0; i < sim.nodes.length; i++) {
        const n = sim.nodes[i];
        const dx = n.x - originX;
        const dy = n.y - originY;
        const d = Math.hypot(dx, dy);
        if (d < radius && (n.hub || i % 3 === 0)) {
          const baseAngle = Math.atan2(dy || 0.1, dx || 0.1);
          for (let s = 0; s < 2; s++) {
            const angle = baseAngle + (Math.random() - 0.5) * 1.1;
            const speed = 130 + Math.random() * 170;
            sim.shards.push({
              parentIdx: i,
              x: n.x,
              y: n.y,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed,
              r: Math.max(1.2, n.r * 0.48),
              color: n.accent ? "#315EF5" : "#14243A",
            });
          }
        }
      }
    };

    if (prefersReduced) {
      renderStatic();
      return () => {
        renderStaticRef.current = null;
        ro.disconnect();
      };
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

    const frame = (nowMs: number) => {
      if (!isInView || document.hidden) {
        stopLoop();
        return;
      }

      const dt = Math.min(0.032, (nowMs - prevTime) / 1000);
      prevTime = nowMs;
      const nowSec = nowMs / 1000;

      const sim = simRef.current;
      const { nodes, w, h, pointer, pulse } = sim;
      sim.packetTime += dt;

      if (nowSec - pointer.lastMove > 0.09) {
        pointer.vx *= Math.exp(-dt * 10);
        pointer.vy *= Math.exp(-dt * 10);
      }

      const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);
      if (pointer.active && pointerSpeed > 180) {
        spawnBurstShards(pointer.x, pointer.y, 76, nowSec);
      }

      const pulsing = nowSec < pulse.until;
      if (pulsing) {
        spawnBurstShards(pulse.x, pulse.y, 145, nowSec);
      }

      // 1. Update node spring physics
      let maxDisp = 0;
      let maxVel = 0;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        let ax = (n.hx - n.x) * 30;
        let ay = (n.hy - n.y) * 30;

        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy) || 0.1;
          const reach = 118;
          if (dist < reach) {
            const u = 1 - dist / reach;
            const swirlX = -dy / dist;
            const swirlY = dx / dist;
            ax += (dx / dist) * 2400 * u * u + swirlX * 260 * u + pointer.vx * 0.85 * u;
            ay += (dy / dist) * 2400 * u * u + swirlY * 260 * u + pointer.vy * 0.85 * u;
          }
        }

        if (pulsing) {
          const dx = n.x - pulse.x;
          const dy = n.y - pulse.y;
          const dist = Math.hypot(dx, dy) || 0.1;
          const reach = 190;
          if (dist < reach) {
            const u = 1 - dist / reach;
            ax += (dx / dist) * 3600 * u * u;
            ay += (dy / dist) * 3600 * u * u;
          }
        }

        n.vx = (n.vx + ax * dt) * Math.exp(-dt * 5.2);
        n.vy = (n.vy + ay * dt) * Math.exp(-dt * 5.2);
        n.x = Math.max(12, Math.min(w - 12, n.x + n.vx * dt));
        n.y = Math.max(12, Math.min(h - 12, n.y + n.vy * dt));

        const d = Math.hypot(n.x - n.hx, n.y - n.hy);
        const v = Math.hypot(n.vx, n.vy);
        if (d > maxDisp) maxDisp = d;
        if (v > maxVel) maxVel = v;
      }

      // 2. Update fragmentation shards (scatter then reassemble into parent)
      const activeShards: FragmentShard[] = [];
      for (let i = 0; i < sim.shards.length; i++) {
        const s = sim.shards[i];
        const parent = nodes[s.parentIdx];
        if (!parent) continue;

        const dx = parent.x - s.x;
        const dy = parent.y - s.y;
        const dist = Math.hypot(dx, dy);

        s.vx = (s.vx + dx * 34 * dt) * Math.exp(-dt * 4.8);
        s.vy = (s.vy + dy * 34 * dt) * Math.exp(-dt * 4.8);
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        if (dist < parent.r * 1.1 && Math.hypot(s.vx, s.vy) < 42) {
          continue;
        }
        activeShards.push(s);
      }
      sim.shards = activeShards;

      // Full idle-pause once settled: snap cleanly, pause traveling packets, and stop rAF
      if (!pointer.active && !pulsing && sim.shards.length === 0 && maxDisp < 0.25 && maxVel < 0.6) {
        renderStatic();
        stopLoop();
        return;
      }

      sim.settled = false;
      drawCurrentFrame(true);
      animId = window.requestAnimationFrame(frame);
    };

    const startLoop = () => {
      if (running || !isInView || document.hidden) return;
      running = true;
      prevTime = performance.now();
      animId = window.requestAnimationFrame(frame);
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

    return () => {
      startLoopRef.current = null;
      renderStaticRef.current = null;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      stopLoop();
    };
  }, [prefersReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    const nowSec = performance.now() / 1000;
    const sim = simRef.current;
    const dt = Math.max(0.008, nowSec - sim.pointer.lastMove);

    sim.pointer.vx = sim.pointer.active
      ? Math.max(-850, Math.min(850, (nx - sim.pointer.x) / dt))
      : 0;
    sim.pointer.vy = sim.pointer.active
      ? Math.max(-850, Math.min(850, (ny - sim.pointer.y) / dt))
      : 0;
    sim.pointer.x = nx;
    sim.pointer.y = ny;
    sim.pointer.active = true;
    sim.pointer.lastMove = nowSec;
    sim.settled = false;
    startLoopRef.current?.();
  };

  const handlePointerLeave = () => {
    simRef.current.pointer.active = false;
    simRef.current.pointer.vx = 0;
    simRef.current.pointer.vy = 0;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    simRef.current.pulse = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      until: performance.now() / 1000 + 0.3,
    };
    simRef.current.settled = false;
    startLoopRef.current?.();
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E3E7EE] bg-white/90 backdrop-blur-sm">
      {/* Domain-Grounded Header & Discipline Mode Selector */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#E3E7EE] px-5 py-4 sm:px-7 lg:flex-row lg:items-center">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#315EF5]" aria-hidden="true" />
          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#14243A]">
            Systems &amp; Intelligence · Raw Data to Structured Decisions
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Engineering and analytics disciplines"
        >
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(m.id)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                  active
                    ? "bg-[#14243A] text-white"
                    : "text-[#5F6B7C] hover:bg-[#F3F5F8] hover:text-[#14243A]"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Canvas */}
      <div
        ref={containerRef}
        onPointerEnter={handlePointerMove}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerUp={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        onPointerDown={handlePointerDown}
        className="relative h-[270px] w-full cursor-crosshair touch-manipulation sm:h-[330px] lg:h-[360px]"
      >
        <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />

        {/* Subtle Spatial Stage Axis */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-between gap-x-3 px-4 font-mono text-[9px] uppercase leading-tight tracking-[0.1em] text-[#5F6B7C]/80 sm:gap-x-6 sm:px-10 sm:text-[10px] sm:tracking-[0.15em]"
          aria-hidden="true"
        >
          {activeMeta.stages.map((stage) => (
            <span key={stage} className="text-center first:text-left last:text-right">
              {stage}
            </span>
          ))}
        </div>
      </div>

      {/* Concise Domain Context & Work Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E7EE] bg-[#FAFAF8]/75 px-5 py-3.5 sm:px-7">
        <span className="text-xs text-[#5F6B7C]">
          {activeMeta.caption}
        </span>

        <div className="flex items-center gap-5">
          <span className="hidden font-mono text-[10.5px] text-[#5F6B7C]/80 md:inline">
            Hover to scatter · Click to pulse
          </span>
          <Link
            href="/work"
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#14243A] transition-colors hover:text-[#315EF5]"
          >
            <span>Explore Case Studies</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
