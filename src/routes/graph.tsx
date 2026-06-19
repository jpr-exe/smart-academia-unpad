import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { graphNodes, graphEdges } from "@/lib/mock-data";
import { Search, RotateCcw, X, Network } from "lucide-react";

export const Route = createFileRoute("/graph")({
  head: () => ({ meta: [{ title: "Knowledge Graph Explorer — SAPA" }] }),
  component: GraphPage,
});

const typeColors: Record<string, string> = {
  Rule: "var(--semantic)",
  Requirement: "var(--knowledge)",
  Unit: "var(--academic)",
  Source: "var(--navy)",
  User: "var(--warning)",
  Deadline: "var(--warning)",
};

const categories = ["All", "Rule", "Unit", "Source", "User"];

function GraphPage() {
  const [selected, setSelected] = useState<string | null>("Skripsi");
  const [hover, setHover] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const visibleNodes = useMemo(() => {
    return graphNodes.filter((n) => {
      if (filter !== "All" && n.type !== filter) return false;
      if (search && !n.id.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [filter, search]);

  const connectedSet = useMemo(() => {
    const target = hover || selected;
    if (!target) return new Set<string>();
    const s = new Set<string>();
    graphEdges.forEach((e) => {
      if (e.from === target) s.add(e.to);
      if (e.to === target) s.add(e.from);
    });
    return s;
  }, [hover, selected]);

  const selectedNode = graphNodes.find((n) => n.id === selected);
  const selectedRelations = graphEdges.filter((e) => e.from === selected || e.to === selected);

  return (
    <AppShell title="Knowledge Graph Explorer" subtitle="Explore how academic rules, requirements, units, and sources connect">
      <div className="grid lg:grid-cols-[1fr_320px] gap-4">
        <div className="space-y-3">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-3">
            <div className="flex items-center gap-2 flex-1 min-w-[200px] rounded-lg border border-border bg-background px-3">
              <Search size={14} className="text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search node..."
                className="flex-1 py-1.5 bg-transparent text-sm outline-none"
              />
            </div>
            <div className="flex gap-1.5">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold border transition ${
                    filter === c ? "border-semantic bg-semantic/10 text-semantic" : "border-border hover:bg-accent"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <button
              onClick={() => { setSearch(""); setFilter("All"); setSelected(null); }}
              className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs hover:bg-accent"
            >
              <RotateCcw size={12} /> Reset
            </button>
          </div>

          {/* Graph */}
          <div className="relative h-[560px] rounded-2xl border border-border bg-card overflow-hidden dot-bg">
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
              {graphEdges.map((e, i) => {
                const a = graphNodes.find((n) => n.id === e.from);
                const b = graphNodes.find((n) => n.id === e.to);
                if (!a || !b) return null;
                const target = hover || selected;
                const highlight = target && (e.from === target || e.to === target);
                return (
                  <line
                    key={i}
                    x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                    stroke={highlight ? "var(--semantic)" : "var(--border)"}
                    strokeWidth={highlight ? 0.35 : 0.15}
                    opacity={target && !highlight ? 0.2 : 0.8}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>

            {visibleNodes.map((n) => {
              const target = hover || selected;
              const isTarget = target === n.id;
              const isConnected = connectedSet.has(n.id);
              const dim = target && !isTarget && !isConnected;
              return (
                <motion.button
                  key={n.id}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: dim ? 0.3 : 1, scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => setSelected(n.id)}
                  onMouseEnter={() => setHover(n.id)}
                  onMouseLeave={() => setHover(null)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                >
                  <div
                    className={`grid place-items-center rounded-full border-2 font-bold text-[10px] sm:text-[11px] px-3 py-2 whitespace-nowrap transition ${
                      isTarget ? "ring-4 ring-semantic/30" : ""
                    }`}
                    style={{
                      background: "var(--card)",
                      borderColor: typeColors[n.type],
                      color: typeColors[n.type],
                      boxShadow: isTarget ? "var(--shadow-glow)" : "var(--shadow-card)",
                    }}
                  >
                    {n.id}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 text-xs">
            {Object.entries(typeColors).filter(([k]) => ["Rule", "Unit", "Source", "User"].includes(k)).map(([k, v]) => (
              <div key={k} className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full border-2" style={{ borderColor: v }} />
                <span className="text-muted-foreground">{k}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Side panel */}
        <div className="rounded-2xl border border-border bg-card p-5 h-fit lg:sticky lg:top-24">
          {selectedNode ? (
            <>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-wide font-semibold text-muted-foreground">Node</p>
                  <h3 className="text-lg font-bold mt-0.5">{selectedNode.id}</h3>
                </div>
                <button onClick={() => setSelected(null)} className="grid h-7 w-7 place-items-center rounded-md hover:bg-accent"><X size={14}/></button>
              </div>
              <span className="mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ background: `color-mix(in oklab, ${typeColors[selectedNode.type]} 15%, transparent)`, color: typeColors[selectedNode.type] }}>
                Type: {selectedNode.type}
              </span>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">Relations</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {selectedRelations.length === 0 && <li className="text-muted-foreground text-xs">No relations</li>}
                  {selectedRelations.map((r, i) => (
                    <li key={i} className="rounded-lg border border-border bg-muted/40 p-2 text-xs font-mono">
                      <span className="text-semantic font-bold">{r.from === selected ? selectedNode.id : r.from}</span>
                      {" "}<span className="text-warning">{r.label}</span>{" "}
                      <span className="text-knowledge">{r.from === selected ? r.to : r.from}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">RDF Triples</p>
                <div className="mt-2 rounded-lg bg-navy text-white p-3 font-mono text-[11px] space-y-1 overflow-x-auto">
                  {selectedRelations.slice(0, 4).map((r, i) => (
                    <div key={i}>:{r.from.replace(/\s/g, "")} :{r.label} :{r.to.replace(/\s/g, "")} .</div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-10 text-muted-foreground">
              <Network size={32} className="mx-auto mb-3 opacity-40" />
              <p className="text-sm">Click a node to inspect its relations</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
