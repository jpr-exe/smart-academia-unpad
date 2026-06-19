import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { motion } from "framer-motion";
import { FileText, Calendar, Mail, BookOpen, Award, ShieldCheck, ArrowRight } from "lucide-react";
import { sources } from "@/lib/mock-data";

export const Route = createFileRoute("/sources")({
  head: () => ({ meta: [{ title: "Source Documents — SAPA" }] }),
  component: SourcesPage,
});

const typeIcon: Record<string, any> = {
  "Academic Handbook": BookOpen,
  "Academic Calendar": Calendar,
  "Circular Letter": Mail,
  "FAQ": FileText,
  "Guide Document": Award,
};

function SourcesPage() {
  return (
    <AppShell title="Source Documents" subtitle="Every answer must be traceable to an academic source">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sources.map((s, i) => {
          const Icon = typeIcon[s.type] ?? FileText;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-border bg-card p-5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition flex flex-col"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: "var(--gradient-brand)" }}>
                  <Icon size={20} />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-knowledge/10 text-knowledge px-2 py-0.5 text-[10px] font-bold">
                  <ShieldCheck size={10} /> {s.status}
                </span>
              </div>
              <h3 className="mt-4 font-bold leading-snug">{s.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{s.type}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {s.coverage.map((c) => (
                  <span key={c} className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium">{c}</span>
                ))}
              </div>
              <div className="mt-auto pt-4 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <div className="text-muted-foreground">Connected rules</div>
                  <div className="font-bold text-foreground text-base">{s.rulesCount}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Updated</div>
                  <div className="font-semibold">{s.updated}</div>
                </div>
              </div>
              <button className="mt-4 inline-flex items-center justify-between rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-accent transition">
                View Linked Rules <ArrowRight size={12} />
              </button>
            </motion.div>
          );
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 rounded-2xl border border-border p-6" style={{ background: "var(--gradient-hero)" }}>
        <h3 className="text-xl font-extrabold">Why Source References Matter</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl leading-relaxed">
          Academic policy answers must be traceable. This system shows the source title, valid status, and related rule
          so users can understand where the answer comes from. SAPA never invents rules — every answer points back to
          an official handbook, circular letter, or FAQ.
        </p>
      </motion.div>
    </AppShell>
  );
}
