import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { motion } from "framer-motion";
import { CircleCheck, AlertTriangle, ShieldCheck } from "lucide-react";
import { evaluationMetrics, evaluationTests } from "@/lib/mock-data";

export const Route = createFileRoute("/evaluation")({
  head: () => ({ meta: [{ title: "Evaluation — SAPA" }] }),
  component: EvaluationPage,
});

function EvaluationPage() {
  return (
    <AppShell title="Evaluation and Testing" subtitle="Measure how well the system answers academic policy questions">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {evaluationMetrics.map((m, i) => {
          const pct = m.suffix === "%" ? Number(m.value) : m.suffix === "/5" ? (Number(m.value) / 5) * 100 : 80;
          return (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{m.label}</div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-3xl font-extrabold gradient-text">{m.value}</span>
                <span className="text-sm text-muted-foreground font-semibold">{m.suffix}</span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
                  className="h-full rounded-full"
                  style={{ background: "var(--gradient-brand)" }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl border border-border bg-card overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <h3 className="font-bold text-sm">Test Scenarios</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="text-left px-5 py-3 font-semibold">Test Question</th>
                <th className="text-left px-3 py-3 font-semibold">Expected Intent</th>
                <th className="text-left px-3 py-3 font-semibold">Answer Status</th>
                <th className="text-left px-3 py-3 font-semibold">Source Displayed</th>
                <th className="text-left px-5 py-3 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody>
              {evaluationTests.map((t) => (
                <tr key={t.q} className="border-t border-border hover:bg-muted/30">
                  <td className="px-5 py-3 font-medium">{t.q}</td>
                  <td className="px-3 py-3"><span className="rounded-full bg-semantic/10 text-semantic px-2 py-0.5 text-xs font-semibold">{t.intent}</span></td>
                  <td className="px-3 py-3"><span className="inline-flex items-center gap-1 text-xs"><CircleCheck size={12} className="text-knowledge"/> {t.status}</span></td>
                  <td className="px-3 py-3 text-xs"><span className="inline-flex items-center gap-1"><ShieldCheck size={12} className="text-knowledge"/> {t.source}</span></td>
                  <td className="px-5 py-3"><span className="rounded-full bg-knowledge/10 text-knowledge px-2.5 py-0.5 text-xs font-bold">{t.result}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-warning/40 bg-warning/5 p-5">
          <h3 className="font-bold flex items-center gap-2"><AlertTriangle size={16} className="text-warning"/> Risks</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {["Dataset too small","Ontology too complex","AI creates unsupported answers","SPARQL queries are difficult","Source data is inconsistent"].map((r) => (
              <li key={r} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-warning shrink-0"/> {r}</li>
            ))}
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-knowledge/40 bg-knowledge/5 p-5">
          <h3 className="font-bold flex items-center gap-2"><ShieldCheck size={16} className="text-knowledge"/> Mitigations</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {["Start with 60–100 academic policy entries","Limit ontology to useful classes & relations","Force AI to answer only from SPARQL result","Use query templates by intent","Use standardized CSV format"].map((r) => (
              <li key={r} className="flex items-start gap-2"><CircleCheck size={14} className="text-knowledge shrink-0 mt-0.5"/> {r}</li>
            ))}
          </ul>
        </motion.div>
      </div>
    </AppShell>
  );
}
