import { useEffect, useMemo, useRef, useState } from "react";
import type { OntologyEdge, OntologyNode, OntologyNodeType } from "../types";

export const NODE_COLORS: Record<OntologyNodeType, string> = {
  Asset: "#3b6ef6",
  Document: "#6366f1",
  Procedure: "#22d3ee",
  WorkOrder: "#f59e0b",
  Incident: "#ef4444",
  Regulation: "#10b981",
  Personnel: "#a855f7",
  Parameter: "#0ea5e9",
  Specialty: "#8b5cf6",
  FailureMode: "#fb7185",
  Insight: "#34d399",
};

interface SimNode extends OntologyNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Props {
  nodes: OntologyNode[];
  edges: OntologyEdge[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export function OntologyGraph({ nodes, edges, selectedId, onSelect }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);

  // Mutable refs for the animation loop (avoid re-creating sim on re-render).
  const simNodes = useRef<SimNode[]>([]);
  const nodeMap = useRef<Record<string, SimNode>>({});
  const cam = useRef({ x: 0, y: 0, zoom: 1 });
  const drag = useRef<{ node: SimNode | null; pan: { x: number; y: number; cx: number; cy: number } | null }>({
    node: null,
    pan: null,
  });
  const selRef = useRef<string | null>(selectedId);
  const hovRef = useRef<string | null>(null);
  const steps = useRef(0);

  useEffect(() => {
    selRef.current = selectedId;
  }, [selectedId]);
  useEffect(() => {
    hovRef.current = hoverId;
  }, [hoverId]);

  const edgeList = useMemo(() => edges, [edges]);

  // Initialise simulation nodes when the dataset changes.
  useEffect(() => {
    simNodes.current = nodes.map((n, i) => {
      const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
      const dist = i === 0 ? 0 : 180 + Math.random() * 80;
      return { ...n, x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, vx: 0, vy: 0 };
    });
    nodeMap.current = {};
    simNodes.current.forEach((n) => (nodeMap.current[n.id] = n));
    steps.current = 0;
  }, [nodes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let dpr = window.devicePixelRatio || 1;

    const W = () => canvas.width / dpr;
    const H = () => canvas.height / dpr;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      canvas.width = wrap.clientWidth * dpr;
      canvas.height = wrap.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const simulate = () => {
      const ns = simNodes.current;
      for (const n of ns) {
        n.vx *= 0.86;
        n.vy *= 0.86;
        const d = Math.hypot(n.x, n.y) || 1;
        n.vx += (-n.x / d) * 0.25;
        n.vy += (-n.y / d) * 0.25;
      }
      for (let i = 0; i < ns.length; i++) {
        for (let j = i + 1; j < ns.length; j++) {
          const a = ns[i];
          const b = ns[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          const minD = a.r + b.r + 90;
          if (d < minD) {
            const f = ((minD - d) / d) * 0.5;
            a.vx -= dx * f;
            a.vy -= dy * f;
            b.vx += dx * f;
            b.vy += dy * f;
          }
        }
      }
      for (const e of edgeList) {
        const a = nodeMap.current[e.from];
        const b = nodeMap.current[e.to];
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const f = ((d - 180) / d) * 0.02;
        a.vx += dx * f;
        a.vy += dy * f;
        b.vx -= dx * f;
        b.vy -= dy * f;
      }
      for (const n of ns) {
        if (drag.current.node === n) continue;
        n.x += n.vx;
        n.y += n.vy;
      }
    };

    const draw = () => {
      const { x: camX, y: camY, zoom } = cam.current;
      ctx.clearRect(0, 0, W(), H());
      ctx.save();
      ctx.translate(W() / 2, H() / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(camX, camY);

      const sel = selRef.current;
      const hov = hovRef.current;

      // Edges
      for (const e of edgeList) {
        const a = nodeMap.current[e.from];
        const b = nodeMap.current[e.to];
        if (!a || !b) continue;
        const hl = sel && (e.from === sel || e.to === sel);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const mx = (a.x + b.x) / 2 + nx * 16;
        const my = (a.y + b.y) / 2 + ny * 16;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.strokeStyle = hl ? NODE_COLORS[a.type] : "rgba(148,163,184,0.18)";
        ctx.lineWidth = hl ? 2 : 1;
        ctx.stroke();

        if (hl) {
          const lx = (a.x + 2 * mx + b.x) / 4;
          const ly = (a.y + 2 * my + b.y) / 4;
          ctx.font = "600 9px Inter, sans-serif";
          ctx.fillStyle = "rgba(100,116,139,0.95)";
          ctx.textAlign = "center";
          ctx.fillText(e.label, lx, ly - 4);
        }
      }

      // Nodes
      for (const n of simNodes.current) {
        const isSel = n.id === sel;
        const isHov = n.id === hov;
        const connected =
          sel &&
          (n.id === sel ||
            edgeList.some((e) => (e.from === sel && e.to === n.id) || (e.to === sel && e.from === n.id)));
        const dim = sel && !connected ? 0.22 : 1;
        const c = NODE_COLORS[n.type];

        ctx.globalAlpha = dim;
        if (isSel || isHov) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 6, 0, Math.PI * 2);
          ctx.strokeStyle = c;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = c + "22";
        ctx.strokeStyle = c + "99";
        ctx.lineWidth = 1.5;
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 0.32, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.fill();

        ctx.font = "700 11px Inter, sans-serif";
        ctx.fillStyle = `rgba(30,41,59,${dim})`;
        if (document.documentElement.classList.contains("dark")) {
          ctx.fillStyle = `rgba(226,232,240,${dim})`;
        }
        ctx.textAlign = "center";
        ctx.fillText(n.label, n.x, n.y + n.r + 14);
        ctx.font = "600 8px Inter, sans-serif";
        ctx.fillStyle = `rgba(148,163,184,${dim})`;
        ctx.fillText(n.type.toUpperCase(), n.x, n.y + n.r + 25);
        ctx.globalAlpha = 1;
      }

      ctx.restore();
    };

    const loop = () => {
      if (wrap.clientWidth > 0 && (canvas.width / dpr !== wrap.clientWidth || canvas.height / dpr !== wrap.clientHeight)) {
        resize();
      }
      if (steps.current < 320) {
        simulate();
        steps.current++;
      }
      draw();
      raf = requestAnimationFrame(loop);
    };
    loop();

    const toWorld = (sx: number, sy: number): [number, number] => {
      const { x: camX, y: camY, zoom } = cam.current;
      return [(sx - W() / 2) / zoom - camX, (sy - H() / 2) / zoom - camY];
    };

    const nodeAt = (sx: number, sy: number): SimNode | null => {
      const [wx, wy] = toWorld(sx, sy);
      for (let i = simNodes.current.length - 1; i >= 0; i--) {
        const n = simNodes.current[i];
        if (Math.hypot(wx - n.x, wy - n.y) < n.r + 6) return n;
      }
      return null;
    };

    const onDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const n = nodeAt(mx, my);
      if (n) drag.current.node = n;
      else drag.current.pan = { x: e.clientX, y: e.clientY, cx: cam.current.x, cy: cam.current.y };
    };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      if (drag.current.node) {
        const [wx, wy] = toWorld(mx, my);
        drag.current.node.x = wx;
        drag.current.node.y = wy;
        drag.current.node.vx = 0;
        drag.current.node.vy = 0;
      } else if (drag.current.pan) {
        const p = drag.current.pan;
        cam.current.x = p.cx + (e.clientX - p.x) / cam.current.zoom;
        cam.current.y = p.cy + (e.clientY - p.y) / cam.current.zoom;
      } else {
        const n = nodeAt(mx, my);
        setHoverId(n ? n.id : null);
        canvas.style.cursor = n ? "pointer" : "grab";
      }
    };
    const onUp = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      if (drag.current.node) {
        const n = nodeAt(mx, my);
        if (n && n.id === drag.current.node.id) {
          onSelect(selRef.current === n.id ? null : n.id);
        }
      }
      drag.current.node = null;
      drag.current.pan = null;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const z = cam.current.zoom * (e.deltaY > 0 ? 0.92 : 1.08);
      cam.current.zoom = Math.min(2.6, Math.max(0.4, z));
    };

    canvas.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      canvas.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [edgeList, nodes, onSelect]);

  const zoomBy = (factor: number) => {
    cam.current.zoom = Math.min(2.6, Math.max(0.4, cam.current.zoom * factor));
  };
  const resetView = () => {
    cam.current = { x: 0, y: 0, zoom: 1 };
  };

  return (
    <div ref={wrapRef} className="relative h-full w-full">
      <canvas ref={canvasRef} className="h-full w-full" style={{ cursor: "grab" }} />
      {/* Controls */}
      <div className="absolute bottom-4 left-4 flex gap-1.5">
        <button onClick={() => zoomBy(1.2)} className="ui-btn ui-btn-secondary h-9 w-9 !px-0" title="Zoom in">
          +
        </button>
        <button onClick={() => zoomBy(0.83)} className="ui-btn ui-btn-secondary h-9 w-9 !px-0" title="Zoom out">
          –
        </button>
        <button onClick={resetView} className="ui-btn ui-btn-secondary h-9 w-9 !px-0" title="Reset view">
          ⟳
        </button>
      </div>
    </div>
  );
}
