import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { useMemo, useState } from "react";
import { graphNodes, graphEdges } from "@/lib/mock-data";
import { Search, RotateCcw, X, Network, Info } from "lucide-react";
import { ClientOnly } from "@/components/ClientOnly";
import { ForceGraph, type GLink, type GNode } from "@/components/ForceGraph";

export const Route = createFileRoute("/graph")({
  head: () => ({ meta: [{ title: "Knowledge Graph Explorer — SAPA" }] }),
  component: GraphPage,
});

const typeColors: Record<string, string> = {
  Rule: "var(--semantic)",
  Unit: "var(--academic)",
  Source: "var(--navy)",
  User: "var(--warning)",
};

const categories = ["All", "Rule", "Unit", "Source", "User"] as const;

function GraphPage() {
  const [selected, setSelected] = useState<string | null>("Skripsi");
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [search, setSearch] = useState("");

  const { nodes, links } = useMemo(() => {
    const visible = graphNodes.filter((n) => {
      if (filter !== "All" && n.type !== filter) return false;
      if (search && !n.id.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
    const visibleIds = new Set(visible.map((n) => n.id));
    const nodes: GNode[] = visible.map((n) => ({ id: n.id, type: n.type }));
    const links: GLink[] = graphEdges
      .filter((e) => visibleIds.has(e.from) && visibleIds.has(e.to))
      .map((e) => ({ source: e.from, target: e.to, label: e.label }));
    return { nodes, links };
  }, [filter, search]);

  const selectedNode = graphNodes.find((n) => n.id === selected);
  const selectedRelations = graphEdges.filter((e) => e.from === selected || e.to === selected);

  return (
    <AppShell title="Knowledge Graph Explorer" subtitle="Force-directed view of rules, units, and sources">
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
            <div className="flex gap-1.5 flex-wrap">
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

          {/* Force-directed graph */}
          <ClientOnly fallback={<div className="h-[560px] rounded-2xl border border-border bg-card animate-pulse" />}>
            <ForceGraph
              nodes={nodes}
              links={links}
              selected={selected}
              onSelect={setSelected}
              height={560}
            />
          </ClientOnly>

          {/* Legend & hint */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {Object.entries(typeColors).map(([k, v]) => (
              <div key={k} className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full border-2" style={{ borderColor: v }} />
                <span className="text-muted-foreground">{k}</span>
              </div>
            ))}
            <span className="ml-auto inline-flex items-center gap-1 text-muted-foreground">
              <Info size={12} /> Drag node untuk reposisi · klik untuk inspect
            </span>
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
              <span
                className="mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold"
                style={{
                  background: `color-mix(in oklab, ${typeColors[selectedNode.type]} 15%, transparent)`,
                  color: typeColors[selectedNode.type],
                }}
              >
                Type: {selectedNode.type}
              </span>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">Relations</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {selectedRelations.length === 0 && <li className="text-muted-foreground text-xs">No relations</li>}
                  {selectedRelations.map((r, i) => (
                    <li key={i} className="rounded-lg border border-border bg-muted/40 p-2 text-xs font-mono">
                      <span className="text-semantic font-bold">{r.from}</span>{" "}
                      <span className="text-warning">{r.label}</span>{" "}
                      <span className="text-knowledge">{r.to}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wide">RDF Triples</p>
                <div className="mt-2 rounded-lg bg-navy text-white p-3 font-mono text-[11px] space-y-1 overflow-x-auto">
                  {selectedRelations.slice(0, 5).map((r, i) => (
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
