import { useEffect, useMemo, useRef, useState } from "react";
import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
  type Simulation,
  type SimulationNodeDatum,
  type SimulationLinkDatum,
} from "d3-force";

export type GNode = SimulationNodeDatum & {
  id: string;
  type: "Rule" | "Unit" | "Source" | "User";
  group?: number;
};
export type GLink = SimulationLinkDatum<GNode> & {
  source: string | GNode;
  target: string | GNode;
  label: string;
};

const TYPE_COLOR: Record<GNode["type"], string> = {
  Rule: "var(--semantic)",
  Unit: "var(--academic)",
  Source: "var(--navy)",
  User: "var(--warning)",
};

const TYPE_FILL: Record<GNode["type"], string> = {
  Rule: "color-mix(in oklab, var(--semantic) 12%, var(--card))",
  Unit: "color-mix(in oklab, var(--academic) 12%, var(--card))",
  Source: "color-mix(in oklab, var(--navy) 12%, var(--card))",
  User: "color-mix(in oklab, var(--warning) 14%, var(--card))",
};

export function ForceGraph({
  nodes,
  links,
  selected,
  onSelect,
  height = 560,
}: {
  nodes: GNode[];
  links: GLink[];
  selected: string | null;
  onSelect: (id: string | null) => void;
  height?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 800, h: height });
  const [tick, setTick] = useState(0);
  const dragRef = useRef<{ id: string; pointerId: number } | null>(null);
  const nodesRef = useRef<GNode[]>([]);
  const linksRef = useRef<GLink[]>([]);
  const simRef = useRef<Simulation<GNode, GLink> | null>(null);

  // Build simulation in an effect (avoids state updates during render)
  useEffect(() => {
    const n: GNode[] = nodes.map((d) => ({ ...d }));
    const l: GLink[] = links.map((d) => ({ ...d }));
    nodesRef.current = n;
    linksRef.current = l;
    const s = forceSimulation<GNode>(n)
      .force(
        "link",
        forceLink<GNode, GLink>(l)
          .id((d) => d.id)
          .distance((e) => {
            const a = e.source as GNode;
            const b = e.target as GNode;
            if (a.type === "User" || b.type === "User") return 130;
            return 170;
          })
          .strength(0.7),
      )
      .force("charge", forceManyBody().strength(-650))
      .force("collide", forceCollide(60))
      .force("x", forceX(0).strength(0.06))
      .force("y", forceY(0).strength(0.06))
      .alpha(1)
      .alphaDecay(0.022)
      .on("tick", () => setTick((t) => (t + 1) % 100000));
    simRef.current = s;
    setTick((t) => t + 1);
    return () => {
      s.stop();
    };
  }, [nodes, links]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setSize({ w: r.width, h: height });
      simRef.current?.force("center", forceCenter(0, 0)).alpha(0.4).restart();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [height]);

  // pointer drag
  function onPointerDown(e: React.PointerEvent, node: GNode) {
    (e.target as Element).setPointerCapture(e.pointerId);
    dragRef.current = { id: node.id, pointerId: e.pointerId };
    simRef.current?.alphaTarget(0.3).restart();
    node.fx = node.x;
    node.fy = node.y;
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!dragRef.current) return;
    const node = nodesRef.current.find((d) => d.id === dragRef.current!.id);
    if (!node) return;
    const rect = wrapRef.current!.getBoundingClientRect();
    node.fx = e.clientX - rect.left - rect.width / 2;
    node.fy = e.clientY - rect.top - rect.height / 2;
  }
  function onPointerUp() {
    if (!dragRef.current) return;
    const node = nodesRef.current.find((d) => d.id === dragRef.current!.id);
    if (node) {
      node.fx = null;
      node.fy = null;
    }
    simRef.current?.alphaTarget(0);
    dragRef.current = null;
  }

  const cx = size.w / 2;
  const cy = size.h / 2;
  void tick; // re-render on every simulation tick

  const connectedSet = useMemo(() => {
    if (!selected) return new Set<string>();
    const s = new Set<string>();
    linksRef.current.forEach((e) => {
      const a = typeof e.source === "string" ? e.source : (e.source as GNode).id;
      const b = typeof e.target === "string" ? e.target : (e.target as GNode).id;
      if (a === selected) s.add(b);
      if (b === selected) s.add(a);
    });
    return s;
  }, [selected, tick]);


  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden rounded-2xl border border-border bg-card dot-bg select-none touch-none"
      style={{ height }}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <marker id="arrow" viewBox="0 -5 10 10" refX="18" refY="0" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,-4L8,0L0,4" fill="var(--border)" />
          </marker>
          <marker id="arrow-hi" viewBox="0 -5 10 10" refX="18" refY="0" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,-4L8,0L0,4" fill="var(--semantic)" />
          </marker>
        </defs>
        <g transform={`translate(${cx}, ${cy})`}>
          {linksRef.current.map((e, i) => {
            const a = e.source as GNode;
            const b = e.target as GNode;
            if (typeof a !== "object" || typeof b !== "object") return null;
            const hi = selected && (a.id === selected || b.id === selected);
            const dim = selected && !hi;
            return (
              <g key={i} opacity={dim ? 0.15 : 1}>
                <line
                  x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                  stroke={hi ? "var(--semantic)" : "var(--border)"}
                  strokeWidth={hi ? 1.6 : 1}
                  markerEnd={hi ? "url(#arrow-hi)" : "url(#arrow)"}
                />
                {hi && (
                  <text
                    x={(a.x! + b.x!) / 2}
                    y={(a.y! + b.y!) / 2 - 4}
                    fontSize={10}
                    textAnchor="middle"
                    fill="var(--semantic)"
                    fontFamily="ui-monospace, monospace"
                    fontWeight={600}
                  >
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {nodesRef.current.map((node) => {
        const hi = selected === node.id;
        const linked = connectedSet.has(node.id);
        const dim = selected && !hi && !linked;
        const color = TYPE_COLOR[node.type];
        return (
          <button
            key={node.id}
            onPointerDown={(e) => onPointerDown(e, node)}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(selected === node.id ? null : node.id);
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-3 py-1.5 text-[11px] font-bold whitespace-nowrap transition-shadow cursor-grab active:cursor-grabbing"
            style={{
              left: cx + (node.x ?? 0),
              top: cy + (node.y ?? 0),
              borderColor: color,
              color,
              background: TYPE_FILL[node.type],
              opacity: dim ? 0.25 : 1,
              boxShadow: hi ? "0 0 0 4px color-mix(in oklab, var(--semantic) 30%, transparent), var(--shadow-glow)" : "var(--shadow-card)",
              zIndex: hi ? 5 : 2,
            }}
          >
            {node.id}
          </button>
        );
      })}
    </div>
  );
}
