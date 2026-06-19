import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { motion } from "framer-motion";
import {
  Network, Database, Code2, FileText, ShieldCheck, Building2, BookOpen, Calendar, CircleCheck, ArrowRight, AlertTriangle, GraduationCap, Layers,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "Konteks Akademik Project — SAPA" }] }),
  component: AboutPage,
});

const fadeUp = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };

function AboutPage() {
  return (
    <AppShell title="Konteks Akademik Project" subtitle="Smart Academic Policy Assistant · Tugas Akhir Semantic Web">
      <div className="space-y-8 max-w-5xl">
        {/* Intro */}
        <motion.div {...fadeUp} className="rounded-3xl border border-border p-8 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="relative">
            <span className="inline-block rounded-full bg-semantic/10 text-semantic px-3 py-1 text-xs font-semibold">Project Tugas Akhir</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold">Smart Academic Policy Assistant</h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
              Smart Academic Policy Assistant merupakan project tugas akhir mata kuliah Semantic Web yang dirancang untuk membantu mahasiswa
              mencari aturan akademik secara lebih tepat, jelas, dan berbasis sumber. Sistem ini menyusun informasi akademik ke dalam
              Knowledge Graph berbasis RDF, lalu menggunakan SPARQL untuk mengambil jawaban dari data yang sudah terstruktur. AI digunakan
              sebagai lapisan bantuan agar mahasiswa dapat bertanya dengan bahasa sehari-hari tanpa perlu menulis query SPARQL.
            </p>
          </div>
        </motion.div>

        {/* Identitas */}
        <motion.section {...fadeUp}>
          <h3 className="text-xl font-extrabold">Identitas Sistem</h3>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { k: "Nama", v: "Smart Academic Policy Assistant" },
              { k: "Jenis", v: "Sistem Tanya Jawab Kebijakan Akademik Berbasis Semantic Web" },
              { k: "Target pengguna", v: "Mahasiswa" },
              { k: "Teknologi utama", v: "RDF, OWL, SPARQL, Knowledge Graph, AI ringan, React" },
              { k: "Fokus", v: "Pencarian aturan akademik, sumber resmi, relasi kebijakan" },
              { k: "Tagline", v: "Jawaban Tepat, Aturan Jelas." },
            ].map((i) => (
              <div key={i.k} className="rounded-xl border border-border bg-card p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{i.k}</div>
                <div className="mt-1 text-sm font-semibold">{i.v}</div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Permasalahan */}
        <motion.section {...fadeUp}>
          <h3 className="text-xl font-extrabold">Permasalahan</h3>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              "Informasi akademik tersebar di banyak dokumen",
              "Mahasiswa sulit menemukan jawaban yang tepat",
              "Istilah mahasiswa sering berbeda dari istilah dokumen resmi",
              "Staf akademik menerima pertanyaan yang sama berulang kali",
              "Jawaban dari grup chat sering tidak lengkap atau sudah tidak berlaku",
            ].map((p) => (
              <div key={p} className="rounded-xl border border-border bg-card p-4 flex items-start gap-2">
                <AlertTriangle size={16} className="text-warning shrink-0 mt-0.5"/>
                <span className="text-sm">{p}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Solusi */}
        <motion.section {...fadeUp} className="rounded-2xl border border-knowledge/30 bg-knowledge/5 p-6">
          <h3 className="text-xl font-extrabold flex items-center gap-2"><ShieldCheck className="text-knowledge"/> Solusi</h3>
          <p className="mt-3 text-sm leading-relaxed">
            Smart Academic Policy Assistant mengubah informasi akademik menjadi data yang saling terhubung. Aturan,
            syarat, tenggat waktu, unit penanggung jawab, dan sumber dokumen dimodelkan dalam RDF. Dengan struktur ini,
            sistem dapat menjawab pertanyaan mahasiswa berdasarkan relasi antar data, bukan hanya pencocokan kata.
          </p>
        </motion.section>

        {/* Elemen Semantic Web */}
        <motion.section {...fadeUp}>
          <h3 className="text-xl font-extrabold">Elemen Semantic Web</h3>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { l: "Ontologi OWL", i: Layers },
              { l: "RDF Triple", i: Code2 },
              { l: "Knowledge Graph", i: Network },
              { l: "SPARQL Query", i: Database },
              { l: "Source Document", i: FileText },
              { l: "Academic Rule", i: BookOpen },
              { l: "Requirement", i: CircleCheck },
              { l: "Academic Unit", i: Building2 },
              { l: "Deadline", i: Calendar },
              { l: "Valid Status", i: ShieldCheck },
            ].map((e) => (
              <div key={e.l} className="rounded-xl border border-border bg-card p-4 text-center hover:-translate-y-0.5 transition">
                <div className="mx-auto grid h-10 w-10 place-items-center rounded-lg text-white" style={{ background: "var(--gradient-brand)" }}>
                  <e.i size={18} />
                </div>
                <div className="mt-2 text-xs font-semibold">{e.l}</div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Alur */}
        <motion.section {...fadeUp}>
          <h3 className="text-xl font-extrabold">Alur Sistem</h3>
          <ol className="mt-4 space-y-3">
            {[
              "Admin mengumpulkan dokumen akademik",
              "Data disusun ke dalam CSV",
              "Data dikonversi menjadi RDF triple",
              "Ontologi mendefinisikan kelas dan relasi",
              "Dataset dimuat ke SPARQL endpoint",
              "Mahasiswa memasukkan pertanyaan",
              "AI membaca intent dan keyword",
              "Sistem menjalankan query SPARQL",
              "Jawaban ditampilkan bersama sumber resmi",
            ].map((s, i) => (
              <li key={s} className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
                <span className="grid h-7 w-7 place-items-center rounded-lg text-white text-xs font-bold shrink-0" style={{ background: "var(--gradient-brand)" }}>{i + 1}</span>
                <span className="text-sm font-medium">{s}</span>
                {i < 8 && <ArrowRight size={14} className="ml-auto text-muted-foreground hidden sm:block"/>}
              </li>
            ))}
          </ol>
        </motion.section>

        {/* Batasan */}
        <motion.section {...fadeUp} className="rounded-2xl border border-warning/40 bg-warning/5 p-6">
          <h3 className="text-xl font-extrabold flex items-center gap-2"><AlertTriangle className="text-warning"/> Batasan Sistem</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {[
              "Dataset masih berupa data contoh",
              "Sistem tidak menggantikan keputusan resmi kampus",
              "AI tidak boleh membuat jawaban di luar hasil query",
              "Jawaban hanya tersedia jika data sudah ada di knowledge graph",
              "Antarmuka dibuat sebagai prototipe tugas akhir",
              "Evaluasi dilakukan dengan skenario pertanyaan terbatas",
            ].map((b) => (
              <li key={b} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-warning shrink-0"/> {b}</li>
            ))}
          </ul>
        </motion.section>

        {/* Deliverable */}
        <motion.section {...fadeUp}>
          <h3 className="text-xl font-extrabold">Deliverable Project</h3>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {["Dataset CSV","RDF TTL","Ontologi OWL","SPARQL query template","Web interface","AI-assisted search simulation","Knowledge graph visualization","Evaluation dashboard"].map((d) => (
              <div key={d} className="rounded-xl border border-border bg-card p-4 flex items-center gap-2">
                <CircleCheck size={15} className="text-knowledge shrink-0"/> <span className="text-sm font-semibold">{d}</span>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="rounded-2xl text-center py-8 text-white" style={{ background: "var(--gradient-navy)" }}>
          <GraduationCap size={28} className="mx-auto opacity-80"/>
          <p className="mt-3 text-lg font-bold">Jawaban Tepat, Aturan Jelas.</p>
          <p className="text-xs text-white/60 mt-1">Smart Academic Policy Assistant · Semantic Web Final Project</p>
        </div>
      </div>
    </AppShell>
  );
}
