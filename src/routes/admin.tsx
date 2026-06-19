import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Plus, Database, ArrowRight, CircleCheck, FileSpreadsheet } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Data Manager — SAPA" }] }),
  component: AdminPage,
});

type FormVals = {
  id: string; topic: string; question: string; answer: string;
  requirement: string; deadline: string; unit: string;
  source: string; sourceUrl: string; status: string;
};

const seedRows = [
  { id: "RULE-001", topic: "Cuti Akademik", question: "Apa syarat cuti akademik?", answer: "Mahasiswa mengajukan surat permohonan dan mendapat persetujuan dosen wali.", requirement: "Surat permohonan; Persetujuan dosen wali", deadline: "Sebelum masa KRS berakhir", unit: "Bagian Akademik Fakultas", source: "Pedoman Akademik", status: "Berlaku" },
  { id: "RULE-002", topic: "KRS", question: "Kapan batas pengisian KRS?", answer: "Pengisian KRS dilakukan sesuai jadwal kalender akademik.", requirement: "Status aktif; Pembayaran UKT", deadline: "Sesuai kalender akademik", unit: "Bagian Akademik Fakultas", source: "Kalender Akademik", status: "Berlaku" },
  { id: "RULE-003", topic: "Skripsi", question: "Berapa minimal SKS untuk mengambil skripsi?", answer: "Mahasiswa dapat mengambil skripsi setelah memenuhi minimal jumlah SKS.", requirement: "Minimal 120 SKS; Persetujuan dosen pembimbing", deadline: "Sesuai kalender akademik", unit: "Program Studi", source: "Pedoman Akademik", status: "Berlaku" },
];

function AdminPage() {
  const [rows, setRows] = useState(seedRows);
  const { register, handleSubmit, reset } = useForm<FormVals>({
    defaultValues: { id: `RULE-00${seedRows.length + 1}`, status: "Berlaku" } as any,
  });

  const onSubmit = (v: FormVals) => {
    setRows((r) => [
      ...r,
      { id: v.id, topic: v.topic, question: v.question, answer: v.answer, requirement: v.requirement, deadline: v.deadline, unit: v.unit, source: v.source, status: v.status },
    ]);
    toast.success("Rule added to mock dataset");
    reset({ id: `RULE-00${rows.length + 2}`, status: "Berlaku" } as any);
  };

  return (
    <AppShell title="Admin Data Manager" subtitle="Prepare academic policy data before converting it into RDF">
      <div className="grid lg:grid-cols-[1.05fr_1fr] gap-6">
        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-2xl border border-border bg-card p-5 space-y-3"
        >
          <h3 className="font-bold flex items-center gap-2"><Plus size={16} className="text-semantic"/> Add New Academic Rule</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Rule ID" {...register("id", { required: true })} />
            <Field label="Topic" {...register("topic", { required: true })} placeholder="e.g. Cuti Akademik" />
            <Field className="sm:col-span-2" label="Common Question" {...register("question", { required: true })} placeholder="Apa syarat cuti akademik?" />
            <TextareaField className="sm:col-span-2" label="Short Answer" {...register("answer", { required: true })} />
            <Field label="Requirement" {...register("requirement")} placeholder="separator: ; (semicolon)" />
            <Field label="Deadline" {...register("deadline")} />
            <Field label="Responsible Unit" {...register("unit")} />
            <Field label="Source Title" {...register("source")} />
            <Field label="Source URL" {...register("sourceUrl")} placeholder="https://..." />
            <SelectField label="Valid Status" {...register("status")}>
              <option>Berlaku</option><option>Tidak Berlaku</option>
            </SelectField>
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            style={{ background: "var(--gradient-brand)" }}
          >
            <Plus size={15} /> Save Rule to Dataset
          </button>
        </motion.form>

        <div className="space-y-5">
          {/* CSV Preview */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="px-5 py-3 border-b border-border flex items-center gap-2">
              <FileSpreadsheet size={15} className="text-knowledge" />
              <h3 className="font-bold text-sm">CSV Dataset Preview</h3>
              <span className="ml-auto text-xs text-muted-foreground">{rows.length} rows</span>
            </div>
            <div className="overflow-x-auto max-h-72 overflow-y-auto">
              <table className="w-full text-xs">
                <thead className="bg-muted/40 text-[10px] uppercase tracking-wide text-muted-foreground sticky top-0">
                  <tr>
                    {["id_rule","topic","question","answer","requirement","deadline","unit","source_title","valid_status"].map((h) => (
                      <th key={h} className="text-left px-3 py-2 font-semibold whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-t border-border">
                      <td className="px-3 py-2 font-mono text-semantic whitespace-nowrap">{r.id}</td>
                      <td className="px-3 py-2 font-semibold whitespace-nowrap">{r.topic}</td>
                      <td className="px-3 py-2 max-w-[200px] truncate" title={r.question}>{r.question}</td>
                      <td className="px-3 py-2 max-w-[200px] truncate" title={r.answer}>{r.answer}</td>
                      <td className="px-3 py-2 max-w-[180px] truncate" title={r.requirement}>{r.requirement}</td>
                      <td className="px-3 py-2 whitespace-nowrap">{r.deadline}</td>
                      <td className="px-3 py-2 whitespace-nowrap">{r.unit}</td>
                      <td className="px-3 py-2 whitespace-nowrap">{r.source}</td>
                      <td className="px-3 py-2"><span className="rounded-full bg-knowledge/10 text-knowledge px-2 py-0.5 font-semibold">{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* RDF Flow */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-bold text-sm flex items-center gap-2"><Database size={15} className="text-semantic"/> RDF Conversion Preview</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              {["CSV Row", "RDF Triple", "Knowledge Graph", "SPARQL Endpoint", "Search Answer"].map((s, i, arr) => (
                <div key={s} className="flex items-center gap-2">
                  <span className="rounded-lg border border-border bg-background px-3 py-2 font-semibold">{s}</span>
                  {i < arr.length - 1 && <ArrowRight size={14} className="text-muted-foreground"/>}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Checklist */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-bold text-sm">Data Quality Checklist</h3>
            <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm">
              {["Rule has ID","Topic is clear","Answer is short","Requirement is explicit","Unit is included","Source is attached","Valid status is available"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CircleCheck size={14} className="text-knowledge"/> {t}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </AppShell>
  );
}

function Field({ label, className, ...rest }: any) {
  return (
    <label className={`text-xs font-semibold text-muted-foreground space-y-1 ${className ?? ""}`}>
      <span className="block">{label}</span>
      <input {...rest} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal text-foreground outline-none focus:ring-2 ring-ring transition" />
    </label>
  );
}
function TextareaField({ label, className, ...rest }: any) {
  return (
    <label className={`text-xs font-semibold text-muted-foreground space-y-1 ${className ?? ""}`}>
      <span className="block">{label}</span>
      <textarea {...rest} rows={3} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal text-foreground outline-none focus:ring-2 ring-ring transition resize-none" />
    </label>
  );
}
function SelectField({ label, children, ...rest }: any) {
  return (
    <label className="text-xs font-semibold text-muted-foreground space-y-1">
      <span className="block">{label}</span>
      <select {...rest} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal text-foreground outline-none focus:ring-2 ring-ring">
        {children}
      </select>
    </label>
  );
}
