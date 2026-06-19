import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Play, Copy, Loader2, Code2, Sparkles } from "lucide-react";
import { sparqlTemplates } from "@/lib/mock-data";

export const Route = createFileRoute("/sparql")({
  head: () => ({ meta: [{ title: "SPARQL Lab — SAPA" }] }),
  component: SparqlPage,
});

function SparqlPage() {
  const [idx, setIdx] = useState(0);
  const [query, setQuery] = useState(sparqlTemplates[0].query);
  const [results, setResults] = useState<typeof sparqlTemplates[number]["results"] | null>(null);
  const [running, setRunning] = useState(false);

  const pick = (i: number) => {
    setIdx(i);
    setQuery(sparqlTemplates[i].query);
    setResults(null);
  };

  const run = () => {
    setRunning(true);
    setResults(null);
    setTimeout(() => {
      setResults(sparqlTemplates[idx].results);
      setRunning(false);
      toast.success("SPARQL query executed");
    }, 900);
  };

  return (
    <AppShell title="SPARQL Lab" subtitle="See how structured academic policy data is retrieved from RDF graphs">
      <div className="grid lg:grid-cols-[260px_1fr] gap-4">
        {/* Templates */}
        <div className="rounded-2xl border border-border bg-card p-3 h-fit">
          <p className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Query Templates</p>
          <div className="space-y-1 mt-1">
            {sparqlTemplates.map((t, i) => (
              <button
                key={t.name}
                onClick={() => pick(i)}
                className={`w-full text-left rounded-lg px-3 py-2.5 text-sm transition ${
                  idx === i ? "bg-semantic/10 text-semantic font-semibold" : "hover:bg-accent"
                }`}
              >
                {t.name}
              </button>
            ))}
            {["Find rules by valid status", "Find FAQ answer by topic"].map((extra) => (
              <button key={extra} className="w-full text-left rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-accent transition">
                {extra}
              </button>
            ))}
          </div>
        </div>

        {/* Editor + results */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border overflow-hidden">
            <div className="flex items-center justify-between bg-navy px-4 py-2.5 text-white">
              <div className="flex items-center gap-2 text-xs font-mono">
                <Code2 size={14} />
                <span>sparql / {sparqlTemplates[idx].name}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => { navigator.clipboard.writeText(query); toast.success("Query copied"); }}
                  className="inline-flex items-center gap-1 rounded-md bg-white/10 hover:bg-white/20 px-2.5 py-1 text-xs"
                >
                  <Copy size={11} /> Copy
                </button>
                <button
                  onClick={run}
                  disabled={running}
                  className="inline-flex items-center gap-1 rounded-md bg-knowledge text-white px-3 py-1 text-xs font-semibold hover:opacity-90 disabled:opacity-50"
                >
                  {running ? <Loader2 size={11} className="animate-spin"/> : <Play size={11} />}
                  Run Query
                </button>
              </div>
            </div>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              spellCheck={false}
              rows={14}
              className="w-full bg-navy/95 text-white px-4 py-3 text-xs font-mono leading-relaxed outline-none resize-y"
            />
          </div>

          <AnimatePresence mode="wait">
            {results && (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-border bg-card overflow-hidden"
              >
                <div className="px-5 py-3 border-b border-border flex items-center justify-between">
                  <h3 className="font-bold text-sm">Query Results · {results.length} row(s)</h3>
                  <span className="text-xs text-muted-foreground">~ 84ms</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                      <tr>
                        <th className="text-left px-5 py-2 font-semibold">aturan</th>
                        <th className="text-left px-3 py-2 font-semibold">syarat</th>
                        <th className="text-left px-3 py-2 font-semibold">deadline</th>
                        <th className="text-left px-3 py-2 font-semibold">unit</th>
                        <th className="text-left px-5 py-2 font-semibold">sumber</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((r, i) => (
                        <tr key={i} className="border-t border-border">
                          <td className="px-5 py-3 font-semibold text-semantic">{r.aturan}</td>
                          <td className="px-3 py-3">{r.syarat ?? "-"}</td>
                          <td className="px-3 py-3">{r.deadline ?? "-"}</td>
                          <td className="px-3 py-3">{r.unit ?? "-"}</td>
                          <td className="px-5 py-3">{r.sumber ?? "-"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 font-semibold text-foreground mb-1.5">
              <Sparkles size={14} className="text-semantic" /> Explanation
            </div>
            This query retrieves rules by following RDF relationships from <code className="font-mono text-foreground">AcademicRule</code> to
            <code className="font-mono text-foreground"> Requirement</code>, <code className="font-mono text-foreground">Deadline</code>,
            <code className="font-mono text-foreground"> AcademicUnit</code>, and <code className="font-mono text-foreground">EvidenceSource</code>.
          </div>
        </div>
      </div>
    </AppShell>
  );
}
