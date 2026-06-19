import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Search,
  Network,
  Brain,
  Database,
  ShieldCheck,
  Code2,
  ArrowRight,
  Sparkles,
  FileText,
  CircleCheck,
  AlertTriangle,
  GraduationCap,
  Building2,
  Calendar,
  MessageCircle,
  BookOpen,
} from "lucide-react";
import { LandingNav } from "@/components/LandingNav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smart Academic Policy Assistant — Jawaban Tepat, Aturan Jelas" },
      { name: "description", content: "Asisten pencarian aturan akademik berbasis Semantic Web, Knowledge Graph, dan SPARQL." },
      { property: "og:title", content: "Smart Academic Policy Assistant" },
      { property: "og:description", content: "Jawaban Tepat, Aturan Jelas." },
    ],
  }),
  component: Landing,
});

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5 },
};

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />

      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full blur-3xl opacity-30" style={{ background: "var(--gradient-knowledge)" }} />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full blur-3xl opacity-20" style={{ background: "var(--gradient-brand)" }} />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium backdrop-blur"
              >
                <Sparkles size={13} className="text-warning" />
                <span className="text-muted-foreground">Semantic Web · RDF · SPARQL · AI-assisted</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]"
              >
                Smart Academic <br />
                <span className="gradient-text">Policy Assistant</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-5 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed"
              >
                An AI-assisted Semantic Web system that helps students find academic policy answers from
                structured knowledge graphs, SPARQL queries, and official source references.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <Link
                  to="/search"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                  style={{ background: "var(--gradient-brand)", boxShadow: "var(--shadow-glow)" }}
                >
                  Ask a Policy Question <ArrowRight size={16} />
                </Link>
                <Link
                  to="/graph"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold hover:bg-accent transition"
                >
                  <Network size={16} /> View Knowledge Graph Demo
                </Link>
              </motion.div>

              <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><CircleCheck size={14} className="text-knowledge" /> Source-based answers</span>
                <span className="inline-flex items-center gap-1.5"><ShieldCheck size={14} className="text-knowledge" /> No invented rules</span>
                <span className="inline-flex items-center gap-1.5"><Database size={14} className="text-semantic" /> Structured RDF data</span>
              </div>
            </div>

            {/* Hero mock */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl glass p-5 shadow-[var(--shadow-glow)]">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="grid h-7 w-7 place-items-center rounded-md text-white" style={{ background: "var(--gradient-brand)" }}>
                    <GraduationCap size={14} />
                  </span>
                  <span className="font-medium text-foreground">SAPA Search</span>
                  <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-knowledge/10 text-knowledge px-2 py-0.5 text-[10px] font-semibold">
                    <CircleCheck size={10} /> Source-based
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-border bg-background px-4 py-3 text-sm">
                  <span className="text-muted-foreground">Pertanyaan: </span>
                  <span className="font-medium">Kalau telat bayar UKT, masih bisa isi KRS?</span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex gap-2 text-[11px]">
                    <span className="rounded-full bg-semantic/10 text-semantic px-2 py-0.5 font-semibold">Intent: Payment & KRS</span>
                    <span className="rounded-full bg-academic/10 text-academic px-2 py-0.5 font-semibold">Topic: UKT</span>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-4 text-sm leading-relaxed">
                    Keterlambatan pembayaran UKT dapat membatasi akses layanan akademik, termasuk pengisian KRS sampai status pembayaran diperbarui.
                  </div>
                  <div className="rounded-lg border border-dashed border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Source:</span> Surat Edaran Pembayaran UKT · Bab KRS Access
                  </div>
                </div>
              </div>

              {/* floating chips */}
              {[
                { label: "RDF Triple", icon: Database, top: "-top-3", left: "-left-3", color: "semantic" },
                { label: "SPARQL", icon: Code2, top: "top-1/3", left: "-left-8", color: "academic" },
                { label: "Verified Source", icon: ShieldCheck, top: "-top-3", left: "right-6", color: "knowledge" },
                { label: "Deadline", icon: Calendar, top: "bottom-6", left: "-right-6", color: "warning" },
              ].map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                  transition={{ delay: 0.5 + i * 0.1, y: { duration: 3 + i * 0.4, repeat: Infinity } }}
                  className={`absolute ${c.top} ${c.left} hidden md:flex items-center gap-1.5 rounded-full bg-card border border-border px-3 py-1.5 text-xs font-medium shadow-md`}
                >
                  <c.icon size={12} className={`text-${c.color}`} style={{ color: `var(--${c.color})` }} />
                  {c.label}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-warning/10 text-warning px-3 py-1 text-xs font-semibold">The Problem</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
              Why Academic Policy Search <br className="hidden sm:block"/> Needs Semantic Web
            </h2>
          </motion.div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: FileText, title: "Information is scattered", text: "Academic rules are spread across PDFs, websites, circular letters, handbooks, and FAQ pages." },
              { icon: Search, title: "Keywords are not enough", text: "Students may ask 'tugas akhir' while documents use 'skripsi'. Basic search misses meaning." },
              { icon: Network, title: "Rules have relationships", text: "Answers depend on requirements, deadlines, units, documents, procedures, and valid status." },
              { icon: AlertTriangle, title: "Unverified answers are risky", text: "Students often rely on group chats or informal info that may be incomplete or outdated." },
            ].map((p, i) => (
              <motion.div
                key={p.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-border bg-card p-6 hover:shadow-[var(--shadow-soft)] hover:-translate-y-1 transition"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-warning/10 text-warning">
                  <p.icon size={20} />
                </div>
                <h3 className="mt-4 font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION FLOW */}
      <section className="py-20 px-4 sm:px-6 bg-muted/40">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-knowledge/10 text-knowledge px-3 py-1 text-xs font-semibold">The Solution</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
              From Scattered Documents to <span className="gradient-text">Structured Academic Knowledge</span>
            </h2>
          </motion.div>
          <div className="mt-14 grid md:grid-cols-5 gap-4">
            {[
              { step: "01", label: "Collect Data", icon: FileText },
              { step: "02", label: "Normalize CSV", icon: Database },
              { step: "03", label: "Convert to RDF", icon: Code2 },
              { step: "04", label: "Query SPARQL", icon: Search },
              { step: "05", label: "Show Answer + Source", icon: ShieldCheck },
            ].map((s, i) => (
              <motion.div key={s.step} {...fadeUp} transition={{ delay: i * 0.1 }} className="relative">
                <div className="rounded-2xl border border-border bg-card p-5">
                  <div className="text-xs font-bold text-semantic">{s.step}</div>
                  <div className="mt-2 grid h-10 w-10 place-items-center rounded-lg text-white" style={{ background: "var(--gradient-brand)" }}>
                    <s.icon size={18} />
                  </div>
                  <p className="mt-3 text-sm font-semibold">{s.label}</p>
                </div>
                {i < 4 && (
                  <ArrowRight size={18} className="hidden md:block absolute top-1/2 -right-3 -translate-y-1/2 text-muted-foreground" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEMANTIC EXPLANATION */}
      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-semantic/10 text-semantic px-3 py-1 text-xs font-semibold">Semantic Web</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">What Makes This System Semantic?</h2>
          </motion.div>

          <div className="mt-12 grid lg:grid-cols-2 gap-6">
            <motion.div {...fadeUp} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-bold">Basic Search</span>
                <span className="text-xs text-muted-foreground">word matching</span>
              </div>
              <p className="mt-4 text-sm font-medium">"Aku mau ambil tugas akhir, butuh apa aja?"</p>
              <p className="mt-2 text-xs text-muted-foreground">
                Only matches exact words — may miss "skripsi", "syarat", or related units.
              </p>
              <div className="mt-4 space-y-1.5">
                {["tugas akhir", "butuh"].map((t) => (
                  <div key={t} className="rounded-md bg-muted/60 px-3 py-2 text-xs font-mono">grep "{t}"</div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="rounded-2xl border border-semantic/40 bg-gradient-to-br from-semantic/5 to-knowledge/5 p-6">
              <div className="flex items-center gap-2">
                <span className="rounded-md text-white px-2 py-0.5 text-xs font-bold" style={{ background: "var(--gradient-brand)" }}>Semantic Search</span>
                <span className="text-xs text-muted-foreground">relationships</span>
              </div>
              <p className="mt-4 text-sm font-medium">Understands meaning + structure:</p>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>"tugas akhir" ⟷ "skripsi"</li>
                <li>"syarat" ⟷ "requirement"</li>
                <li>"ambil" ⟷ academic eligibility</li>
              </ul>
              <div className="mt-4 rounded-lg border border-border bg-card p-3 text-xs font-mono space-y-1.5">
                <div><span className="text-semantic">:Student</span> <span className="text-warning">asksAbout</span> <span className="text-knowledge">:Thesis</span></div>
                <div><span className="text-semantic">:Thesis</span> <span className="text-warning">hasRequirement</span> <span className="text-knowledge">:MinSKS</span></div>
                <div><span className="text-semantic">:Thesis</span> <span className="text-warning">handledBy</span> <span className="text-knowledge">:AcademicUnit</span></div>
                <div><span className="text-semantic">:Thesis</span> <span className="text-warning">basedOnSource</span> <span className="text-knowledge">:Handbook</span></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-20 px-4 sm:px-6 bg-muted/40">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-academic/10 text-academic px-3 py-1 text-xs font-semibold">Features</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">Built for Academic Truth</h2>
          </motion.div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Brain, title: "Natural Language Search", text: "Ask in everyday language. AI maps intent and topic.", grad: "var(--gradient-brand)" },
              { icon: Network, title: "Knowledge Graph Answers", text: "Answers follow real relationships between policies.", grad: "var(--gradient-knowledge)" },
              { icon: Database, title: "RDF Triple Data Model", text: "Subject–predicate–object structure for every rule.", grad: "var(--gradient-navy)" },
              { icon: Code2, title: "SPARQL Query Engine", text: "Structured queries retrieve precise academic data.", grad: "var(--gradient-brand)" },
              { icon: ShieldCheck, title: "Official Source Reference", text: "Every answer cites its handbook, letter, or FAQ.", grad: "var(--gradient-knowledge)" },
              { icon: MessageCircle, title: "AI-Assisted Intent Detection", text: "Detects requirement, deadline, unit, or procedure intent.", grad: "var(--gradient-navy)" },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                {...fadeUp}
                transition={{ delay: i * 0.06 }}
                className="group rounded-2xl border border-border bg-card p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] transition"
              >
                <div className="h-1 w-12 rounded-full mb-5" style={{ background: f.grad }} />
                <div className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: f.grad }}>
                  <f.icon size={20} />
                </div>
                <h3 className="mt-4 font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              AI Helps Search. <span className="gradient-text">Data Provides the Truth.</span>
            </h2>
          </motion.div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {[
              { icon: Brain, title: "AI does not invent rules", text: "The language model only interprets your question." },
              { icon: Database, title: "Answers come from structured RDF", text: "Every result is produced by a SPARQL query on real data." },
              { icon: ShieldCheck, title: "Every answer shows its source", text: "Handbook, circular letter, or FAQ reference is always attached." },
            ].map((t) => (
              <div key={t.title} className="rounded-2xl border border-border bg-card p-6 text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-knowledge/10 text-knowledge">
                  <t.icon size={22} />
                </div>
                <h3 className="mt-4 font-bold">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-dashed border-warning/40 bg-warning/5 p-5 text-sm text-foreground/80">
            <strong className="text-warning">Note:</strong> This prototype does not replace official academic offices.
            It helps users find structured information from the dataset that has been entered into the knowledge graph.
            If data is not available, the system will not invent an answer.
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl p-10 sm:p-14 text-center text-white" style={{ background: "var(--gradient-navy)" }}>
            <div className="absolute inset-0 grid-bg opacity-10" />
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full blur-3xl" style={{ background: "var(--knowledge)", opacity: 0.3 }} />
            <div className="relative">
              <BookOpen size={32} className="mx-auto opacity-80" />
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold">Ask academic rules in everyday language.</h2>
              <p className="mt-3 text-white/70 max-w-xl mx-auto text-sm">
                Try the Search Assistant with real student questions. Get answers backed by official sources.
              </p>
              <Link
                to="/search"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white text-navy px-6 py-3 text-sm font-bold hover:bg-white/90 transition"
              >
                Open Search Assistant <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Building2 size={16} />
            <span>Smart Academic Policy Assistant · Semantic Web Final Project</span>
          </div>
          <span className="text-xs">Jawaban Tepat, Aturan Jelas.</span>
        </div>
      </footer>
    </div>
  );
}
