"use client";

import React, { useEffect, useRef, useState } from "react";

interface NodeItem {
  id: string;
  layerIdx: number;
  nodeIdx: number;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  phase: number;
  activation: number;
  label: string;
}

interface EdgeItem {
  from: number;
  to: number;
  weight: number;
  illumination: number;
}

interface PulseItem {
  edgeIdx: number;
  progress: number;
  speed: number;
  intensity: number;
}

const DESKTOP_LAYERS = [4, 6, 6, 4, 2];
const MOBILE_LAYERS = [3, 4, 3, 2];

const LAYER_TITLES_DESKTOP = ["INPUT", "HIDDEN_1", "HIDDEN_2", "HIDDEN_3", "OUTPUT"];
const LAYER_TITLES_MOBILE = ["IN", "H1", "H2", "OUT"];

export default function NeuralNetwork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hoveredInfo, setHoveredInfo] = useState<{
    label: string;
    activation: string;
  } | null>(null);
  const triggerPassRef = useRef<((startLayer?: number, startNodeIdx?: number) => void) | null>(
    null
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isCompact = false;

    let nodes: NodeItem[] = [];
    let edges: EdgeItem[] = [];
    let pulses: PulseItem[] = [];
    let adjacencyOut: number[][] = [];
    let adjacencyIn: number[][] = [];

    const pointer = { x: -9999, y: -9999, active: false };
    let hoveredNodeIdx = -1;
    let animFrame = 0;
    let lastTime = performance.now();
    let waveTimer = 0;

    function buildGraph() {
      const rect = container!.getBoundingClientRect();
      width = Math.max(280, Math.floor(rect.width));
      height = Math.max(260, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      isCompact = width < 480;

      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;

      const layerSpec = isCompact ? MOBILE_LAYERS : DESKTOP_LAYERS;
      const padX = isCompact ? 34 : 52;
      const padTop = isCompact ? 34 : 46;
      const padBottom = isCompact ? 36 : 46;
      const usableW = width - padX * 2;
      const usableH = height - padTop - padBottom;

      nodes = [];
      edges = [];
      pulses = [];
      adjacencyOut = [];
      adjacencyIn = [];

      const layerNodeIndices: number[][] = [];

      layerSpec.forEach((count, lIdx) => {
        const x =
          layerSpec.length === 1
            ? width / 2
            : padX + (lIdx / (layerSpec.length - 1)) * usableW;
        const indices: number[] = [];

        for (let nIdx = 0; nIdx < count; nIdx++) {
          const spanRatio = count === 1 ? 0.5 : nIdx / (count - 1);
          // Slight vertical centering margin for smaller layers
          const layerCompression = count <= 2 ? 0.52 : count === 3 ? 0.72 : count === 4 ? 0.84 : 1;
          const compressedSpan = usableH * layerCompression;
          const offsetTop = padTop + (usableH - compressedSpan) / 2;
          const baseY = offsetTop + spanRatio * compressedSpan;

          const prefix =
            lIdx === 0
              ? "x"
              : lIdx === layerSpec.length - 1
              ? "ŷ"
              : `h${lIdx}`;
          const label = `${prefix}[${nIdx}]`;

          const globalIdx = nodes.length;
          nodes.push({
            id: `${lIdx}-${nIdx}`,
            layerIdx: lIdx,
            nodeIdx: nIdx,
            baseX: x,
            baseY,
            x,
            y: baseY,
            phase: lIdx * 0.9 + nIdx * 1.15,
            activation: lIdx === 0 ? 0.28 : 0.14,
            label,
          });
          adjacencyOut.push([]);
          adjacencyIn.push([]);
          indices.push(globalIdx);
        }
        layerNodeIndices.push(indices);
      });

      // Deterministic pseudo-random weights so structure looks authentic & stable
      let seed = 42;
      const nextRand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };

      for (let l = 0; l < layerNodeIndices.length - 1; l++) {
        const currentLayer = layerNodeIndices[l];
        const nextLayer = layerNodeIndices[l + 1];

        for (const fromIdx of currentLayer) {
          for (const toIdx of nextLayer) {
            const weight = (nextRand() * 2 - 1) * 0.95;
            const eIdx = edges.length;
            edges.push({
              from: fromIdx,
              to: toIdx,
              weight,
              illumination: 0,
            });
            adjacencyOut[fromIdx].push(eIdx);
            adjacencyIn[toIdx].push(eIdx);
          }
        }
      }
    }

    function spawnForwardWave(startLayer = 0, specificNodeIdx?: number) {
      const candidates =
        specificNodeIdx !== undefined
          ? [specificNodeIdx]
          : nodes
              .map((n, i) => ({ n, i }))
              .filter(({ n }) => n.layerIdx === startLayer)
              .map(({ i }) => i);

      for (const nIdx of candidates) {
        if (specificNodeIdx === undefined && Math.random() > 0.65) continue;
        nodes[nIdx].activation = Math.min(1, nodes[nIdx].activation + 0.72);
        const outEdges = adjacencyOut[nIdx] || [];
        for (const eIdx of outEdges) {
          if (specificNodeIdx !== undefined || Math.random() > 0.35) {
            pulses.push({
              edgeIdx: eIdx,
              progress: 0,
              speed: 0.75 + Math.random() * 0.45,
              intensity: 0.65 + Math.abs(edges[eIdx].weight) * 0.35,
            });
          }
        }
      }
    }

    triggerPassRef.current = (startLayer = 0, startNodeIdx?: number) => {
      spawnForwardWave(startLayer, startNodeIdx);
      if (reducedMotion) {
        drawFrame(performance.now(), true);
      }
    };

    function drawFrame(now: number, staticOnly = false) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!staticOnly) {
        waveTimer += dt;
        if (waveTimer > 2.3) {
          waveTimer = 0;
          spawnForwardWave(0);
        }
      }

      // Update node positions & hover state
      let closestIdx = -1;
      let closestDist = isCompact ? 42 : 68;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!staticOnly) {
          const driftX = Math.sin(now * 0.00055 + node.phase) * 2.2;
          const driftY = Math.cos(now * 0.0007 + node.phase * 1.3) * 2.8;
          node.x = node.baseX + driftX;
          node.y = node.baseY + driftY;
          node.activation = Math.max(0.12, node.activation - dt * 0.42);
        } else {
          node.x = node.baseX;
          node.y = node.baseY;
          node.activation = node.layerIdx === 0 || node.layerIdx === (isCompact ? 3 : 4) ? 0.55 : 0.28;
        }

        if (pointer.active) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = i;
          }
          if (dist < 105) {
            const prox = 1 - dist / 105;
            node.activation = Math.max(node.activation, 0.25 + prox * 0.75);
          }
        }
      }

      if (closestIdx !== hoveredNodeIdx) {
        hoveredNodeIdx = closestIdx;
        if (hoveredNodeIdx >= 0) {
          const n = nodes[hoveredNodeIdx];
          setHoveredInfo({
            label: n.label,
            activation: n.activation.toFixed(2),
          });
        } else {
          setHoveredInfo(null);
        }
      }

      // Decay edge illumination & update pulses
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const connectedToHovered =
          hoveredNodeIdx >= 0 &&
          (e.from === hoveredNodeIdx || e.to === hoveredNodeIdx);
        if (connectedToHovered) {
          e.illumination = Math.min(1, e.illumination + (staticOnly ? 1 : dt * 5));
        } else {
          e.illumination = Math.max(0, e.illumination - (staticOnly ? 1 : dt * 2.2));
        }
      }

      if (!staticOnly) {
        const nextPulses: PulseItem[] = [];
        for (const p of pulses) {
          p.progress += dt * p.speed;
          const edge = edges[p.edgeIdx];
          if (!edge) continue;
          edge.illumination = Math.max(edge.illumination, 0.55 * p.intensity);

          if (p.progress >= 1) {
            const targetNode = nodes[edge.to];
            if (targetNode) {
              targetNode.activation = Math.min(1, targetNode.activation + 0.45 * p.intensity);
              // Propagate onward probabilistically to keep wave organic
              const nextEdges = adjacencyOut[edge.to] || [];
              if (nextEdges.length > 0 && pulses.length < 70) {
                const chosen = nextEdges[Math.floor(Math.random() * nextEdges.length)];
                if (Math.random() > 0.22) {
                  nextPulses.push({
                    edgeIdx: chosen,
                    progress: 0,
                    speed: 0.8 + Math.random() * 0.4,
                    intensity: p.intensity * 0.92,
                  });
                }
              }
            }
          } else {
            nextPulses.push(p);
          }
        }
        pulses = nextPulses;
      }

      // Render canvas
      ctx!.save();
      ctx!.scale(dpr, dpr);
      ctx!.clearRect(0, 0, width, height);

      // Subtle coordinate grid
      ctx!.strokeStyle = "rgba(38, 38, 38, 0.45)";
      ctx!.lineWidth = 1;
      const gridStep = 32;
      for (let gx = 0; gx < width; gx += gridStep) {
        ctx!.beginPath();
        ctx!.moveTo(gx + 0.5, 0);
        ctx!.lineTo(gx + 0.5, height);
        ctx!.stroke();
      }
      for (let gy = 0; gy < height; gy += gridStep) {
        ctx!.beginPath();
        ctx!.moveTo(0, gy + 0.5);
        ctx!.lineTo(width, gy + 0.5);
        ctx!.stroke();
      }

      // Layer column guide lines and labels
      const layerTitles = isCompact ? LAYER_TITLES_MOBILE : LAYER_TITLES_DESKTOP;
      const seenLayers = new Set<number>();
      ctx!.font = '10px "JetBrains Mono", monospace';
      ctx!.textAlign = "center";

      for (const node of nodes) {
        if (seenLayers.has(node.layerIdx)) continue;
        seenLayers.add(node.layerIdx);

        ctx!.strokeStyle = "rgba(38, 38, 38, 0.8)";
        ctx!.setLineDash([2, 4]);
        ctx!.beginPath();
        ctx!.moveTo(node.baseX, 24);
        ctx!.lineTo(node.baseX, height - 24);
        ctx!.stroke();
        ctx!.setLineDash([]);

        ctx!.fillStyle = "#8A8A8A";
        ctx!.fillText(layerTitles[node.layerIdx] ?? `L${node.layerIdx}`, node.baseX, 16);
      }

      // Draw edges
      for (const edge of edges) {
        const a = nodes[edge.from];
        const b = nodes[edge.to];
        const active = edge.illumination;

        ctx!.beginPath();
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(b.x, b.y);

        if (active > 0.04) {
          ctx!.strokeStyle = `rgba(196, 248, 42, ${0.14 + active * 0.65})`;
          ctx!.lineWidth = 0.8 + active * 1.1;
        } else {
          ctx!.strokeStyle =
            edge.weight > 0
              ? "rgba(68, 68, 68, 0.42)"
              : "rgba(38, 38, 38, 0.55)";
          ctx!.lineWidth = 0.75;
        }
        ctx!.stroke();
      }

      // Draw travelling signal packets
      if (!staticOnly) {
        for (const p of pulses) {
          const edge = edges[p.edgeIdx];
          if (!edge) continue;
          const a = nodes[edge.from];
          const b = nodes[edge.to];
          const px = a.x + (b.x - a.x) * p.progress;
          const py = a.y + (b.y - a.y) * p.progress;

          ctx!.beginPath();
          ctx!.arc(px, py, isCompact ? 2 : 2.4, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(196, 248, 42, ${0.75 * p.intensity})`;
          ctx!.fill();
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const isHovered = i === hoveredNodeIdx;
        const radius = isCompact ? 4.5 : isHovered ? 7 : 5.5;
        const act = node.activation;

        // Subtle outer activation ring for strongly active nodes
        if (act > 0.48 || isHovered) {
          ctx!.beginPath();
          ctx!.arc(node.x, node.y, radius + 4.5, 0, Math.PI * 2);
          ctx!.strokeStyle = `rgba(196, 248, 42, ${isHovered ? 0.55 : (act - 0.35) * 0.5})`;
          ctx!.lineWidth = 1;
          ctx!.stroke();
        }

        // Core node circle
        ctx!.beginPath();
        ctx!.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx!.fillStyle =
          act > 0.42 || isHovered
            ? `rgba(196, 248, 42, ${0.35 + act * 0.65})`
            : "#161717";
        ctx!.fill();

        ctx!.strokeStyle =
          act > 0.42 || isHovered ? "#C4F82A" : "#444444";
        ctx!.lineWidth = isHovered ? 1.6 : 1.1;
        ctx!.stroke();
      }

      ctx!.restore();
    }

    buildGraph();
    if (!reducedMotion) {
      spawnForwardWave(0);
    }
    drawFrame(performance.now(), reducedMotion);

    const loop = (now: number) => {
      drawFrame(now, false);
      animFrame = requestAnimationFrame(loop);
    };

    if (!reducedMotion) {
      animFrame = requestAnimationFrame(loop);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (reducedMotion) {
        drawFrame(performance.now(), true);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      hoveredNodeIdx = -1;
      setHoveredInfo(null);
      if (reducedMotion) {
        drawFrame(performance.now(), true);
      }
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      let clickedIdx = -1;
      let minD = 32;
      for (let i = 0; i < nodes.length; i++) {
        const d = Math.hypot(cx - nodes[i].x, cy - nodes[i].y);
        if (d < minD) {
          minD = d;
          clickedIdx = i;
        }
      }
      if (clickedIdx >= 0) {
        spawnForwardWave(nodes[clickedIdx].layerIdx, clickedIdx);
      } else {
        spawnForwardWave(0);
      }
      if (reducedMotion) {
        drawFrame(performance.now(), true);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      buildGraph();
      drawFrame(performance.now(), reducedMotion);
    });
    resizeObserver.observe(container);

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    canvas.addEventListener("click", handleClick);

    return () => {
      cancelAnimationFrame(animFrame);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("click", handleClick);
    };
  }, [reducedMotion]);

  return (
    <div className="border border-border-grid bg-bg-secondary">
      {/* Top technical telemetry bar */}
      <div className="flex items-center justify-between border-b border-border-grid px-3.5 py-2 font-mono text-[11px] text-text-secondary">
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-1.5 w-1.5 bg-accent"
            aria-hidden="true"
          />
          <span className="tracking-wider uppercase">
            COMPUTATION GRAPH // 4·6·6·4·2
          </span>
        </div>
        <div className="flex items-center gap-3">
          {hoveredInfo ? (
            <span className="text-accent">
              {hoveredInfo.label} · a={hoveredInfo.activation}
            </span>
          ) : (
            <span className="hidden sm:inline">HOVER OR CLICK NODES</span>
          )}
          <button
            type="button"
            onClick={() => triggerPassRef.current?.(0)}
            className="border border-border-grid bg-bg-surface px-2 py-0.5 text-[10px] tracking-wider text-text-primary uppercase transition-colors hover:border-accent hover:text-accent"
          >
            Forward Pass
          </button>
        </div>
      </div>

      {/* Interactive Canvas */}
      <div
        ref={containerRef}
        className="relative h-[270px] w-full sm:h-[360px] lg:h-[420px]"
      >
        <canvas
          ref={canvasRef}
          aria-label="Interactive multi-layer neural network visualization demonstrating forward signal propagation across input, hidden, and output layers"
          className="block h-full w-full cursor-crosshair"
        />
      </div>

      {/* Bottom caption */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-grid px-3.5 py-2 font-mono text-[11px] text-text-secondary">
        <span>
          {reducedMotion
            ? "STATIC TOPOLOGY (REDUCED MOTION ACTIVE)"
            : "IDLE PROPAGATION + CURSOR ACTIVATION"}
        </span>
        <span className="text-text-secondary/80">
          ACTIVE NODE:{" "}
          <span className="text-accent">#C4F82A</span>
        </span>
      </div>
    </div>
  );
}
