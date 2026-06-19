import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ClientOnly } from "@/components/ClientOnly";
import { motion } from "framer-motion";
import { lazy, Suspense } from "react";
import { Database, MessageCircle, FileText, Code2, CircleCheck, ShieldCheck } from "lucide-react";
import { dashboardMetrics, categoryDistribution, recentQuestions } from "@/lib/mock-data";

const WeeklyLine = lazy(() => import("@/components/DashboardCharts").then((m) => ({ default: m.WeeklyLine })));
const CategoryPie = lazy(() => import("@/components/DashboardCharts").then((m) => ({ default: m.CategoryPie })));
const IntentBar = lazy(() => import("@/components/DashboardCharts").then((m) => ({ default: m.IntentBar })));

const ChartSkeleton = () => <div className="h-full w-full animate-pulse rounded-lg bg-muted/40" />;

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — SAPA" }] }),
  component: Dashboard,
});

const iconMap = { Database, MessageCircle, FileText, Code2, CircleCheck, ShieldCheck };
const pieColors = ["#2563EB", "#10B981", "#1E3A8A", "#F59E0B", "#3B82F6", "#34D399", "#0D1B2A"];

function Dashboard() {
  return (
    <AppShell title="Welcome back, Academic Explorer." subtitle="Knowledge Graph health & search analytics">
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
          {dashboardMetrics.map((m, i) => {
            const Icon = iconMap[m.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-border bg-card p-4 hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 transition"
              >
                <div className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: `color-mix(in oklab, var(--${m.tone}) 14%, transparent)`, color: `var(--${m.tone})` }}>
                  {Icon ? <Icon size={17} /> : null}
                </div>
                <div className="mt-3 text-2xl font-extrabold">{m.value}</div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground mt-0.5">{m.label}</div>
                <div className="text-[11px] text-muted-foreground/80 mt-0.5">{m.hint}</div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-5 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm">Weekly Search Activity</h3>
              <span className="text-xs text-muted-foreground">last 7 days</span>
            </div>
            <div className="mt-4 h-64">
              <ClientOnly fallback={<ChartSkeleton />}>
                <Suspense fallback={<ChartSkeleton />}><WeeklyLine /></Suspense>
              </ClientOnly>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-bold text-sm">Policy Category Distribution</h3>
            <div className="mt-4 h-64">
              <ClientOnly fallback={<ChartSkeleton />}>
                <Suspense fallback={<ChartSkeleton />}><CategoryPie /></Suspense>
              </ClientOnly>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1 text-[10px]">
              {categoryDistribution.map((c, i) => (
                <div key={c.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: pieColors[i % pieColors.length] }} />
                  <span className="text-muted-foreground truncate">{c.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-bold text-sm">Intent Detection Summary</h3>
          <div className="mt-4 h-56">
            <ClientOnly fallback={<ChartSkeleton />}>
              <Suspense fallback={<ChartSkeleton />}><IntentBar /></Suspense>
            </ClientOnly>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h3 className="font-bold text-sm">Recent Questions</h3>
            <a href="/search" className="text-xs font-semibold text-semantic hover:underline">Open Search →</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="text-left px-5 py-3 font-semibold">Question</th>
                  <th className="text-left px-3 py-3 font-semibold">Intent</th>
                  <th className="text-left px-3 py-3 font-semibold">Topic</th>
                  <th className="text-left px-3 py-3 font-semibold">Answer</th>
                  <th className="text-left px-5 py-3 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody>
                {recentQuestions.map((r) => (
                  <tr key={r.q} className="border-t border-border hover:bg-muted/30">
                    <td className="px-5 py-3 font-medium">{r.q}</td>
                    <td className="px-3 py-3"><span className="rounded-full bg-semantic/10 text-semantic px-2 py-0.5 text-xs font-semibold">{r.intent}</span></td>
                    <td className="px-3 py-3 text-muted-foreground">{r.topic}</td>
                    <td className="px-3 py-3"><span className="inline-flex items-center gap-1 text-knowledge font-semibold text-xs"><CircleCheck size={11}/> {r.answer}</span></td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{r.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
