import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Search,
  Sparkles,
  Loader2,
  Copy,
  Code2,
  Network,
  ShieldCheck,
  CircleCheck,
  AlertTriangle,
  ChevronDown,
  Building2,
  Calendar,
  FileText,
} from "lucide-react";
import { rules, suggestedQuestions, searchRule, type Rule } from "@/lib/mock-data";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [{ title: "Search Assistant — SAPA" }] }),
  component: SearchPage,
});

function buildSparql(topic: string) {
  return `PREFIX : <http://contoh.org/akademik#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX dcterms: <http://purl.org/dc/terms/>

SELECT ?aturan ?syarat ?deadline ?unit ?sumber WHERE {
  ?rule a :AcademicRule ;
        rdfs:label ?aturan ;
        :hasRequirement ?req ;
        :hasDeadline ?dl ;
        :handledBy ?u ;
        :basedOnSource ?src .
  ?req rdfs:label ?syarat .
  ?dl  rdfs:label ?deadline .
  ?u   rdfs:label ?unit .
  ?src dcterms:title ?sumber .
  FILTER(CONTAINS(LCASE(STR(?aturan)), "${topic.toLowerCase()}"))
}`;
}

function SearchPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Rule | null | "notfound">(null);
  const [showSparql, setShowSparql] = useState(true);
  const [showTriples, setShowTriples] = useState(true);

  const submit = (q?: string) => {
    const text = (q ?? query).trim();
    if (!text) return;
    if (q) setQuery(q);
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const found = searchRule(text);
      setResult(found ?? "notfound");
      setLoading(false);
      toast.success(found ? "Source-based answer generated" : "Data belum tersedia di knowledge graph");
    }, 900);
  };

  const copy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied`);
  };

  return (
    <AppShell title="Academic Policy Search Assistant" subtitle="Ask KRS, UKT, leave, thesis, exams, legalization">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Search Panel */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
        >
          <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full blur-3xl opacity-30" style={{ background: "var(--gradient-brand)" }} />
          <div className="relative">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Sparkles size={13} className="text-semantic" />
              AI-assisted intent detection · Knowledge graph backed
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); submit(); }}
              className="mt-4 flex items-center gap-2 rounded-xl border border-border bg-background pl-4 pr-2 py-2 focus-within:ring-2 ring-ring transition"
            >
              <Search size={18} className="text-muted-foreground shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Contoh: Kalau belum lunas UKT, bisa isi KRS nggak?"
                className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground/70"
              />
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 transition hover:opacity-90"
                style={{ background: "var(--gradient-brand)" }}
              >
                {loading ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
                Cari
              </button>
            </form>

            <div className="mt-4">
              <p className="text-xs text-muted-foreground mb-2">Suggested questions</p>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => submit(s)}
                    className="rounded-full border border-border bg-background px-3 py-1.5 text-xs hover:bg-accent hover:border-semantic/40 transition"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Loading */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-border bg-card p-6 flex items-center gap-3 text-sm text-muted-foreground"
            >
              <Loader2 className="animate-spin text-semantic" size={18} />
              Detecting intent · Running SPARQL · Verifying source...
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result */}
        <AnimatePresence>
          {result && result !== "notfound" && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Intent + Topic */}
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-semantic/10 text-semantic px-3 py-1 text-xs font-semibold">
                  <Sparkles size={11} /> Intent: {result.intent}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-academic/10 text-academic px-3 py-1 text-xs font-semibold">
                  Topic: {result.topic}
                </span>
                <motion.span
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-knowledge/10 text-knowledge px-3 py-1 text-xs font-semibold"
                >
                  <ShieldCheck size={11} /> Source-based answer
                </motion.span>
              </div>

              {/* Answer Card */}
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold">{result.topic}</h3>
                    <button
                      onClick={() => copy(result.answer, "Answer")}
                      className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs hover:bg-accent"
                    >
                      <Copy size={12} /> Copy
                    </button>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed">{result.answer}</p>

                  <div className="mt-5 grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Requirements</p>
                      <ul className="mt-2 space-y-1.5">
                        {result.requirements.map((r) => (
                          <li key={r} className="flex items-start gap-2">
                            <CircleCheck size={14} className="text-knowledge mt-0.5 shrink-0" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5"><Calendar size={11}/> Deadline</p>
                        <p className="mt-1">{result.deadline}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5"><Building2 size={11}/> Responsible Unit</p>
                        <p className="mt-1">{result.unit}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border-t border-border bg-muted/40 px-6 py-3 flex flex-wrap items-center gap-3 text-xs">
                  <FileText size={13} className="text-academic" />
                  <span className="font-semibold">Source:</span>
                  <span>{result.source}{result.sourceChapter ? ` · ${result.sourceChapter}` : ""}</span>
                  <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-knowledge/10 text-knowledge px-2 py-0.5 font-semibold">
                    Status: {result.status}
                  </span>
                </div>
              </div>

              {/* SPARQL */}
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <button
                  onClick={() => setShowSparql(!showSparql)}
                  className="w-full flex items-center justify-between px-5 py-3 text-sm font-semibold hover:bg-accent transition"
                >
                  <span className="flex items-center gap-2"><Code2 size={15} className="text-semantic" /> SPARQL Query Preview</span>
                  <ChevronDown size={15} className={`transition ${showSparql ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {showSparql && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border bg-navy px-5 py-4 relative">
                        <button
                          onClick={() => copy(buildSparql(result.topic), "SPARQL")}
                          className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-white/10 text-white px-2 py-1 text-xs hover:bg-white/20"
                        >
                          <Copy size={11} /> Copy
                        </button>
                        <pre className="text-xs text-white/90 overflow-x-auto leading-relaxed font-mono">
                          {buildSparql(result.topic)}
                        </pre>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Triples */}
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <button
                  onClick={() => setShowTriples(!showTriples)}
                  className="w-full flex items-center justify-between px-5 py-3 text-sm font-semibold hover:bg-accent transition"
                >
                  <span className="flex items-center gap-2"><Network size={15} className="text-knowledge" /> Related RDF Triples</span>
                  <ChevronDown size={15} className={`transition ${showTriples ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {showTriples && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-border p-5 grid sm:grid-cols-2 gap-3">
                        {[
                          { s: result.topic, p: "hasRequirement", o: result.requirements[0] },
                          { s: result.topic, p: "hasDeadline", o: result.deadline },
                          { s: result.topic, p: "handledBy", o: result.unit },
                          { s: result.topic, p: "basedOnSource", o: result.source },
                        ].map((t, i) => (
                          <div key={i} className="rounded-xl border border-border bg-muted/40 p-3 font-mono text-xs space-y-1">
                            <div><span className="text-semantic font-bold">:{t.s.replace(/\s/g, "")}</span></div>
                            <div className="pl-3"><span className="text-warning">{t.p}</span> <span className="text-knowledge">:{t.o.replace(/\s/g, "")}</span> .</div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {result === "notfound" && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-warning/40 bg-warning/5 p-6"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-warning shrink-0 mt-0.5" size={20} />
                <div>
                  <h3 className="font-bold">Data belum tersedia di knowledge graph.</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    Sistem tidak membuat jawaban baru di luar data yang tersedia. Tambahkan aturan ini melalui{" "}
                    <a href="/admin" className="font-semibold text-semantic underline">Admin Data Manager</a>.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!result && !loading && (
          <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
            <Search size={28} className="mx-auto mb-3 opacity-50" />
            Tip: Try a suggested question, or ask in everyday language. <br className="hidden sm:block"/>
            <span className="text-xs">SAPA does not replace official academic offices — answers come only from the knowledge graph.</span>
          </div>
        )}

        <div className="text-[11px] text-muted-foreground text-center pt-4">
          {rules.length} rules indexed in the prototype knowledge graph
        </div>
      </div>
    </AppShell>
  );
}
