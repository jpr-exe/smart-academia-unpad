import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { useState } from "react";
import { motion } from "framer-motion";
import * as Lu from "lucide-react";
import { categories, rules } from "@/lib/mock-data";

export const Route = createFileRoute("/categories")({
  head: () => ({ meta: [{ title: "Policy Categories — SAPA" }] }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const [selected, setSelected] = useState<string | null>(categories[3].name);
  const selectedCat = categories.find((c) => c.name === selected);
  const relatedRules = rules.filter((r) =>
    selected ? r.category.toLowerCase().includes(selectedCat?.short.toLowerCase() ?? "") || selected.toLowerCase().includes(r.category.toLowerCase()) : false
  );

  return (
    <AppShell title="Policy Categories" subtitle="Browse academic policy topics by category">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {categories.map((c, i) => {
          const Icon = (Lu as any)[c.icon] ?? Lu.BookOpen;
          const active = selected === c.name;
          return (
            <motion.button
              key={c.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setSelected(c.name)}
              className={`text-left rounded-2xl border bg-card p-5 hover:-translate-y-0.5 transition ${active ? "border-semantic shadow-[var(--shadow-soft)]" : "border-border"}`}
            >
              <div className="flex items-start justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: `color-mix(in oklab, var(--${c.color}) 14%, transparent)`, color: `var(--${c.color})` }}>
                  <Icon size={18} />
                </div>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold">{c.count} rules</span>
              </div>
              <h3 className="mt-4 font-bold text-sm">{c.name}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">
                Aturan, persyaratan, dan layanan terkait {c.short}.
              </p>
              <div className="mt-4 text-xs font-semibold text-semantic">Explore Rules →</div>
            </motion.button>
          );
        })}
      </div>

      {selected && (
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 rounded-2xl border border-border bg-card p-6"
        >
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <p className="text-xs uppercase font-semibold text-muted-foreground tracking-wide">Selected Category</p>
              <h2 className="text-2xl font-extrabold mt-1">{selected}</h2>
            </div>
            <span className="rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: "var(--gradient-brand)" }}>
              {selectedCat?.count} rules · {relatedRules.length} sample shown
            </span>
          </div>

          <div className="mt-6 grid lg:grid-cols-2 gap-4">
            {relatedRules.length === 0 && (
              <p className="text-sm text-muted-foreground col-span-2">No sample rules in mock dataset for this category yet.</p>
            )}
            {relatedRules.map((r) => (
              <div key={r.id} className="rounded-xl border border-border bg-background p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground">{r.id}</span>
                  <span className="rounded-full bg-knowledge/10 text-knowledge px-2 py-0.5 text-[10px] font-semibold">{r.status}</span>
                </div>
                <h4 className="mt-2 font-bold">{r.topic}</h4>
                <p className="mt-1.5 text-sm text-muted-foreground">{r.answer}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  <div><span className="font-semibold text-foreground">Unit:</span> <span className="text-muted-foreground">{r.unit}</span></div>
                  <div><span className="font-semibold text-foreground">Deadline:</span> <span className="text-muted-foreground">{r.deadline}</span></div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {r.requirements.slice(0, 3).map((req) => (
                    <span key={req} className="rounded-md bg-muted px-2 py-0.5 text-[10px]">{req}</span>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-border flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Lu.FileText size={12} /> {r.source}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AppShell>
  );
}
