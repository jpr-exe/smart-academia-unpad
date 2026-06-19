import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { motion } from "framer-motion";
import {
  FileText, Calendar, Mail, BookOpen, Award, ShieldCheck,
  ExternalLink, RefreshCw, Globe, Clock,
} from "lucide-react";
import { sources } from "@/lib/mock-data";
import { fetchUnpadAnnouncements, type LiveAnnouncement } from "@/lib/sources.functions";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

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
  const fetchLive = useServerFn(fetchUnpadAnnouncements);
  const live = useQuery({
    queryKey: ["unpad-live"],
    queryFn: () => fetchLive(),
    staleTime: 5 * 60 * 1000,
  });

  const items: LiveAnnouncement[] = live.data?.items ?? [];

  return (
    <AppShell title="Source Documents" subtitle="Real Unpad academic documents — every answer is traceable">
      {/* Curated real sources */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sources.map((s, i) => {
          const Icon = typeIcon[s.type] ?? FileText;
          const isPdf = s.url.toLowerCase().endsWith(".pdf");
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card p-5 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] transition flex flex-col"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: "var(--gradient-brand)" }}>
                  <Icon size={20} />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-knowledge/10 text-knowledge px-2 py-0.5 text-[10px] font-bold">
                    <ShieldCheck size={10} /> {s.status}
                  </span>
                  {isPdf && (
                    <span className="rounded-full bg-warning/10 text-warning px-2 py-0.5 text-[10px] font-bold">PDF</span>
                  )}
                </div>
              </div>
              <h3 className="mt-4 font-bold leading-snug">{s.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{s.type} · {s.publisher}</p>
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
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-between rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-accent transition"
              >
                {isPdf ? "Open PDF" : "Open source"} <ExternalLink size={12} />
              </a>
            </motion.div>
          );
        })}
      </div>

      {/* Live feed */}
      <div className="mt-10 rounded-2xl border border-border bg-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: "var(--gradient-brand)" }}>
              <Globe size={18} />
            </div>
            <div>
              <h3 className="font-bold">Live Announcements from unpad.ac.id</h3>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Clock size={11} />
                {live.data
                  ? `Fetched ${new Date(live.data.fetchedAt).toLocaleString("id-ID")} · source: ${live.data.source}`
                  : "Tap refresh to fetch live data"}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              live.refetch().then((r) => {
                if (r.data?.items.length) toast.success(`Loaded ${r.data.items.length} live announcements`);
                else toast.error("Could not reach unpad.ac.id");
              });
            }}
            disabled={live.isFetching}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-white disabled:opacity-60"
            style={{ background: "var(--gradient-brand)" }}
          >
            <RefreshCw size={12} className={live.isFetching ? "animate-spin" : ""} />
            {live.isFetching ? "Fetching…" : "Refresh from unpad.ac.id"}
          </button>
        </div>

        <div className="divide-y divide-border">
          {live.isLoading && (
            <div className="p-8 text-center text-sm text-muted-foreground">Loading live feed…</div>
          )}
          {!live.isLoading && items.length === 0 && (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No live items yet. Click <span className="font-semibold">Refresh</span> to pull the latest announcements.
            </div>
          )}
          {items.map((it, i) => (
            <a
              key={i}
              href={it.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 hover:bg-accent/40 transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h4 className="font-semibold text-sm leading-snug">{it.title}</h4>
                  {it.excerpt && (
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{it.excerpt}</p>
                  )}
                  <p className="mt-1 text-[11px] text-muted-foreground font-mono">{it.url}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[11px] rounded-md bg-muted px-2 py-0.5 font-semibold">{it.date}</span>
                  <ExternalLink size={12} className="mt-2 ml-auto text-muted-foreground" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 rounded-2xl border border-border p-6"
        style={{ background: "var(--gradient-hero)" }}
      >
        <h3 className="text-xl font-extrabold">Real-Time Source Pipeline</h3>
        <p className="mt-2 text-sm text-muted-foreground max-w-3xl leading-relaxed">
          Setiap dokumen di atas adalah PDF/halaman resmi Unpad — bukan placeholder. Server function SAPA
          melakukan fetch langsung ke <span className="font-mono">unpad.ac.id/wp-json/wp/v2/posts</span> untuk
          mengambil pengumuman terbaru, mendekode metadata, dan menampilkannya bersama link asli. Ini
          mensimulasikan tahap <em>document ingestion</em> sebelum konversi RDF dalam pipeline Semantic Web.
        </p>
      </motion.div>
    </AppShell>
  );
}
