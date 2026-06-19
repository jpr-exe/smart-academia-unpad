export type Rule = {
  id: string;
  topic: string;
  category: string;
  question: string;
  answer: string;
  requirements: string[];
  deadline: string;
  unit: string;
  source: string;
  sourceChapter?: string;
  status: "Berlaku" | "Tidak Berlaku";
  intent: "Requirement" | "Deadline" | "Procedure" | "Unit" | "Source" | "General";
};

export const rules: Rule[] = [
  {
    id: "RULE-001",
    topic: "Cuti Akademik",
    category: "Academic Leave",
    question: "Apa syarat cuti akademik?",
    answer:
      "Mahasiswa perlu mengajukan surat permohonan cuti dan mendapatkan persetujuan dosen wali sebelum masa KRS berakhir.",
    requirements: ["Surat permohonan cuti", "Persetujuan dosen wali", "Status mahasiswa aktif"],
    deadline: "Sebelum masa KRS berakhir",
    unit: "Bagian Akademik Fakultas",
    source: "Pedoman Akademik Fakultas",
    sourceChapter: "Bab Cuti Akademik",
    status: "Berlaku",
    intent: "Requirement",
  },
  {
    id: "RULE-002",
    topic: "Pengisian KRS",
    category: "KRS",
    question: "Kapan batas pengisian KRS?",
    answer:
      "Pengisian KRS dilakukan sesuai jadwal kalender akademik. Mahasiswa wajib aktif dan telah melunasi UKT.",
    requirements: ["Status aktif", "Pembayaran UKT lunas", "Persetujuan dosen wali"],
    deadline: "Sesuai kalender akademik",
    unit: "Bagian Akademik Fakultas",
    source: "Kalender Akademik",
    sourceChapter: "Periode KRS",
    status: "Berlaku",
    intent: "Deadline",
  },
  {
    id: "RULE-003",
    topic: "Keterlambatan Pembayaran UKT",
    category: "UKT and Payment",
    question: "Kalau telat bayar UKT, apa dampaknya?",
    answer:
      "Keterlambatan pembayaran UKT dapat menyebabkan akses akademik mahasiswa dibatasi, termasuk kemungkinan tidak dapat mengisi KRS sampai status pembayaran diperbarui sesuai ketentuan akademik.",
    requirements: ["Status mahasiswa aktif", "Pembayaran UKT sesuai jadwal", "Konfirmasi ke bagian keuangan"],
    deadline: "Sesuai jadwal pembayaran",
    unit: "Bagian Keuangan & Bagian Akademik",
    source: "Surat Edaran Pembayaran UKT",
    sourceChapter: "Bab Pembayaran UKT dan KRS",
    status: "Berlaku",
    intent: "Procedure",
  },
  {
    id: "RULE-004",
    topic: "Pengambilan Skripsi",
    category: "Thesis",
    question: "Berapa minimal SKS untuk ambil skripsi?",
    answer:
      "Mahasiswa dapat mengambil skripsi setelah memenuhi minimal jumlah SKS yang ditentukan dan mendapat persetujuan akademik.",
    requirements: ["Minimal 120 SKS", "Persetujuan dosen pembimbing", "Status aktif"],
    deadline: "Sesuai kalender akademik",
    unit: "Program Studi",
    source: "Pedoman Akademik Fakultas",
    sourceChapter: "Bab Tugas Akhir",
    status: "Berlaku",
    intent: "Requirement",
  },
  {
    id: "RULE-005",
    topic: "Sidang Skripsi",
    category: "Thesis Defense",
    question: "Apa syarat ikut sidang skripsi?",
    answer:
      "Mahasiswa perlu memenuhi syarat akademik dan administrasi sebelum mengikuti sidang skripsi.",
    requirements: ["Naskah skripsi disetujui", "Lulus seminar proposal", "Dokumen administrasi lengkap"],
    deadline: "Sesuai jadwal sidang",
    unit: "Program Studi & Bagian Akademik",
    source: "Pedoman Tugas Akhir",
    status: "Berlaku",
    intent: "Requirement",
  },
  {
    id: "RULE-006",
    topic: "Legalisir Ijazah",
    category: "Legalization",
    question: "Siapa yang harus dihubungi untuk legalisir ijazah?",
    answer:
      "Layanan legalisir ijazah ditangani oleh bagian akademik atau unit layanan administrasi fakultas.",
    requirements: ["Ijazah asli atau salinan", "Identitas mahasiswa atau alumni"],
    deadline: "Sesuai jam layanan akademik",
    unit: "Bagian Akademik Fakultas",
    source: "FAQ Layanan Akademik",
    status: "Berlaku",
    intent: "Unit",
  },
  {
    id: "RULE-007",
    topic: "Ujian Susulan",
    category: "Exams",
    question: "Bagaimana cara mengajukan ujian susulan?",
    answer:
      "Mahasiswa mengajukan permohonan ujian susulan dengan melampirkan bukti alasan yang dapat dipertanggungjawabkan.",
    requirements: ["Surat permohonan", "Bukti pendukung (surat sakit/tugas)", "Persetujuan dosen pengampu"],
    deadline: "Maksimal 7 hari setelah jadwal ujian",
    unit: "Program Studi",
    source: "Pedoman Akademik Fakultas",
    status: "Berlaku",
    intent: "Procedure",
  },
  {
    id: "RULE-008",
    topic: "Pengajuan Beasiswa",
    category: "Scholarship",
    question: "Dokumen apa saja untuk beasiswa?",
    answer:
      "Mahasiswa melengkapi dokumen administrasi dan akademik sesuai jenis beasiswa yang dituju.",
    requirements: ["Transkrip nilai terbaru", "Surat keterangan tidak mampu (jika perlu)", "Esai motivasi"],
    deadline: "Sesuai pengumuman beasiswa",
    unit: "Bagian Kemahasiswaan",
    source: "Panduan Beasiswa",
    status: "Berlaku",
    intent: "Requirement",
  },
];

export const categories = [
  { name: "KRS and Study Plan", short: "KRS", count: 18, icon: "ClipboardCheck", color: "semantic" },
  { name: "UKT and Payment", short: "UKT", count: 14, icon: "Wallet", color: "warning" },
  { name: "Academic Leave", short: "Cuti", count: 10, icon: "CalendarOff", color: "academic" },
  { name: "Thesis and Final Project", short: "Skripsi", count: 16, icon: "BookOpen", color: "knowledge" },
  { name: "Thesis Defense", short: "Sidang", count: 8, icon: "GraduationCap", color: "academic" },
  { name: "Exams and Remedial", short: "Ujian", count: 12, icon: "FileEdit", color: "semantic" },
  { name: "Scholarship", short: "Beasiswa", count: 8, icon: "Award", color: "knowledge" },
  { name: "Academic Documents", short: "Dokumen", count: 10, icon: "FileText", color: "navy" },
  { name: "Legalization", short: "Legalisir", count: 7, icon: "Stamp", color: "warning" },
  { name: "Academic Status", short: "Status", count: 6, icon: "ShieldCheck", color: "knowledge" },
];

export type SourceDoc = {
  title: string;
  type: string;
  coverage: string[];
  rulesCount: number;
  updated: string;
  status: string;
  url: string;
  publisher: string;
};

export const sources: SourceDoc[] = [
  {
    title: "Pedoman Penyusunan dan Penulisan Tesis Unpad 2025",
    type: "Guide Document",
    coverage: ["Tesis", "Pembimbing", "Sidang", "Persyaratan akademik"],
    rulesCount: 34,
    updated: "Mar 2025",
    status: "Berlaku",
    url: "https://pasca.unpad.ac.id/wp-content/uploads/2026/03/PEDOMAN-TESIS-UNPAD-2026.pdf",
    publisher: "Sekolah Pascasarjana Unpad",
  },
  {
    title: "Kalender Kegiatan Akademik Unpad 2024/2025",
    type: "Academic Calendar",
    coverage: ["KRS", "Perkuliahan", "UAS/UTS", "Pembayaran UKT"],
    rulesCount: 18,
    updated: "2024",
    status: "Berlaku",
    url: "https://www.unpad.ac.id/pengumuman/kalender-kegiatan-akademik-unpad-tahun-akademik-2024-2025/",
    publisher: "Universitas Padjadjaran",
  },
  {
    title: "Kalender Akademik Unpad 2025/2026",
    type: "Academic Calendar",
    coverage: ["Semester Ganjil", "Semester Genap", "Wisuda"],
    rulesCount: 18,
    updated: "Jun 2025",
    status: "Berlaku",
    url: "https://www.unpad.ac.id/pengumuman/kalender-kegiatan-akademik-universitas-padjadjaran-tahun-akademik-2025-2026/",
    publisher: "Universitas Padjadjaran",
  },
  {
    title: "Pedoman Akademik FISIP Unpad",
    type: "Academic Handbook",
    coverage: ["Kurikulum", "Skripsi", "Cuti", "Ujian"],
    rulesCount: 30,
    updated: "2013/2014",
    status: "Berlaku",
    url: "https://www.unpad.ac.id/wp-content/uploads/2012/07/FISIP.pdf",
    publisher: "FISIP Unpad",
  },
  {
    title: "Pedoman Penyelenggaraan Pendidikan FMIPA Unpad",
    type: "Academic Handbook",
    coverage: ["KRS", "Mata kuliah", "Sidang", "Persyaratan kelulusan"],
    rulesCount: 26,
    updated: "2013/2014",
    status: "Berlaku",
    url: "https://www.unpad.ac.id/wp-content/uploads/2012/07/FMIPA.pdf",
    publisher: "FMIPA Unpad",
  },
  {
    title: "Pedoman Akademik Fakultas Ilmu Budaya Unpad",
    type: "Academic Handbook",
    coverage: ["Pendidikan", "KRS", "Tugas Akhir"],
    rulesCount: 22,
    updated: "2013/2014",
    status: "Berlaku",
    url: "https://www.unpad.ac.id/wp-content/uploads/2012/07/FIB.pdf",
    publisher: "FIB Unpad",
  },
];

export const dashboardMetrics = [
  { label: "Total Academic Rules", value: 86, hint: "Rules stored in RDF dataset", icon: "Database", tone: "semantic" },
  { label: "FAQ Items", value: 42, hint: "Frequently asked questions", icon: "MessageCircle", tone: "academic" },
  { label: "Source Documents", value: 12, hint: "Handbooks, letters, FAQ", icon: "FileText", tone: "navy" },
  { label: "SPARQL Templates", value: 8, hint: "Query patterns by intent", icon: "Code", tone: "knowledge" },
  { label: "Answer Coverage", value: "82%", hint: "Answered from graph", icon: "CircleCheck", tone: "knowledge" },
  { label: "Source Completeness", value: "95%", hint: "Answers with source", icon: "ShieldCheck", tone: "warning" },
];

export const weeklyActivity = [
  { day: "Mon", queries: 12 },
  { day: "Tue", queries: 18 },
  { day: "Wed", queries: 24 },
  { day: "Thu", queries: 31 },
  { day: "Fri", queries: 28 },
  { day: "Sat", queries: 16 },
  { day: "Sun", queries: 11 },
];

export const intentSummary = [
  { intent: "Requirement", count: 30 },
  { intent: "Deadline", count: 18 },
  { intent: "Procedure", count: 22 },
  { intent: "Unit", count: 12 },
  { intent: "Source", count: 10 },
  { intent: "General", count: 8 },
];

export const categoryDistribution = [
  { name: "KRS", value: 18 },
  { name: "UKT & Payment", value: 14 },
  { name: "Thesis", value: 16 },
  { name: "Academic Leave", value: 10 },
  { name: "Exams", value: 12 },
  { name: "Documents", value: 8 },
  { name: "Scholarship", value: 8 },
];

export const suggestedQuestions = [
  "Kalau telat bayar UKT, apa dampaknya?",
  "Berapa minimal SKS untuk ambil skripsi?",
  "Kalau cuti kuliah, syaratnya apa?",
  "Siapa yang harus dihubungi untuk legalisir ijazah?",
  "Kapan batas pengisian KRS?",
  "Apa syarat ikut sidang skripsi?",
  "Bagaimana cara mengajukan ujian susulan?",
  "Dokumen apa saja untuk beasiswa?",
];

export const recentQuestions = [
  { q: "Kalau cuti kuliah, syaratnya apa?", intent: "Requirement", topic: "Academic Leave", answer: "Found", source: "Source shown" },
  { q: "Kapan batas KRS?", intent: "Deadline", topic: "KRS", answer: "Found", source: "Source shown" },
  { q: "Siapa legalisir ijazah?", intent: "Unit", topic: "Document Service", answer: "Found", source: "Source shown" },
  { q: "Bagaimana ujian susulan?", intent: "Procedure", topic: "Exam", answer: "Found", source: "Source shown" },
  { q: "Apa syarat beasiswa?", intent: "Requirement", topic: "Scholarship", answer: "Found", source: "Source shown" },
];

export const graphNodes = [
  // Center
  { id: "Mahasiswa", type: "User" as const, x: 50, y: 50 },
  // Rules (orbit ring)
  { id: "KRS", type: "Rule" as const, x: 0, y: 0 },
  { id: "Pembayaran UKT", type: "Rule" as const, x: 0, y: 0 },
  { id: "Cuti Akademik", type: "Rule" as const, x: 0, y: 0 },
  { id: "Skripsi", type: "Rule" as const, x: 0, y: 0 },
  { id: "Sidang Skripsi", type: "Rule" as const, x: 0, y: 0 },
  { id: "Ujian Susulan", type: "Rule" as const, x: 0, y: 0 },
  { id: "Legalisir Ijazah", type: "Rule" as const, x: 0, y: 0 },
  { id: "Beasiswa", type: "Rule" as const, x: 0, y: 0 },
  // Units
  { id: "Bagian Akademik", type: "Unit" as const, x: 0, y: 0 },
  { id: "Bagian Keuangan", type: "Unit" as const, x: 0, y: 0 },
  { id: "Dosen Wali", type: "Unit" as const, x: 0, y: 0 },
  { id: "Program Studi", type: "Unit" as const, x: 0, y: 0 },
  { id: "Bagian Kemahasiswaan", type: "Unit" as const, x: 0, y: 0 },
  // Sources
  { id: "Pedoman Akademik", type: "Source" as const, x: 0, y: 0 },
  { id: "Kalender Akademik", type: "Source" as const, x: 0, y: 0 },
  { id: "Surat Edaran UKT", type: "Source" as const, x: 0, y: 0 },
  { id: "Pedoman Tesis", type: "Source" as const, x: 0, y: 0 },
  { id: "Panduan Beasiswa", type: "Source" as const, x: 0, y: 0 },
];

// Symmetric pattern: every Rule has exactly ONE Unit (handledBy) and ONE Source (basedOnSource),
// and connects back to the User (asksAbout). This yields a clean radial structure.
export const graphEdges: Array<{ from: string; to: string; label: string }> = [
  // User -> all rules
  { from: "Mahasiswa", to: "KRS", label: "asksAbout" },
  { from: "Mahasiswa", to: "Pembayaran UKT", label: "asksAbout" },
  { from: "Mahasiswa", to: "Cuti Akademik", label: "asksAbout" },
  { from: "Mahasiswa", to: "Skripsi", label: "asksAbout" },
  { from: "Mahasiswa", to: "Sidang Skripsi", label: "asksAbout" },
  { from: "Mahasiswa", to: "Ujian Susulan", label: "asksAbout" },
  { from: "Mahasiswa", to: "Legalisir Ijazah", label: "asksAbout" },
  { from: "Mahasiswa", to: "Beasiswa", label: "asksAbout" },
  // Rule -> Unit (handledBy)
  { from: "KRS", to: "Bagian Akademik", label: "handledBy" },
  { from: "Pembayaran UKT", to: "Bagian Keuangan", label: "handledBy" },
  { from: "Cuti Akademik", to: "Dosen Wali", label: "handledBy" },
  { from: "Skripsi", to: "Program Studi", label: "handledBy" },
  { from: "Sidang Skripsi", to: "Program Studi", label: "handledBy" },
  { from: "Ujian Susulan", to: "Program Studi", label: "handledBy" },
  { from: "Legalisir Ijazah", to: "Bagian Akademik", label: "handledBy" },
  { from: "Beasiswa", to: "Bagian Kemahasiswaan", label: "handledBy" },
  // Rule -> Source (basedOnSource)
  { from: "KRS", to: "Kalender Akademik", label: "basedOnSource" },
  { from: "Pembayaran UKT", to: "Surat Edaran UKT", label: "basedOnSource" },
  { from: "Cuti Akademik", to: "Pedoman Akademik", label: "basedOnSource" },
  { from: "Skripsi", to: "Pedoman Tesis", label: "basedOnSource" },
  { from: "Sidang Skripsi", to: "Pedoman Tesis", label: "basedOnSource" },
  { from: "Ujian Susulan", to: "Pedoman Akademik", label: "basedOnSource" },
  { from: "Legalisir Ijazah", to: "Pedoman Akademik", label: "basedOnSource" },
  { from: "Beasiswa", to: "Panduan Beasiswa", label: "basedOnSource" },
  // Rule -> Rule (prerequisite / leadsTo)
  { from: "KRS", to: "Pembayaran UKT", label: "requires" },
  { from: "Skripsi", to: "Sidang Skripsi", label: "leadsTo" },
];

export const sparqlTemplates = [
  {
    name: "Find requirements by topic",
    topic: "cuti",
    query: `PREFIX : <http://contoh.org/akademik#>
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
  FILTER(CONTAINS(LCASE(STR(?aturan)), "cuti"))
}`,
    results: [
      { aturan: "Cuti Akademik", syarat: "Surat permohonan cuti", deadline: "Sebelum masa KRS berakhir", unit: "Bagian Akademik Fakultas", sumber: "Pedoman Akademik" },
    ],
  },
  {
    name: "Find deadlines by rule",
    topic: "krs",
    query: `PREFIX : <http://contoh.org/akademik#>
SELECT ?aturan ?deadline WHERE {
  ?rule a :AcademicRule ;
        rdfs:label ?aturan ;
        :hasDeadline ?dl .
  ?dl rdfs:label ?deadline .
  FILTER(CONTAINS(LCASE(STR(?aturan)), "krs"))
}`,
    results: [{ aturan: "Pengisian KRS", deadline: "Sesuai kalender akademik", unit: "-", syarat: "-", sumber: "-" }],
  },
  {
    name: "Find responsible unit",
    topic: "ijazah",
    query: `PREFIX : <http://contoh.org/akademik#>
SELECT ?aturan ?unit WHERE {
  ?rule rdfs:label ?aturan ;
        :handledBy ?u .
  ?u rdfs:label ?unit .
  FILTER(CONTAINS(LCASE(STR(?aturan)), "legalisir"))
}`,
    results: [{ aturan: "Legalisir Ijazah", unit: "Bagian Akademik Fakultas", deadline: "-", syarat: "-", sumber: "-" }],
  },
  {
    name: "Find source document",
    topic: "ukt",
    query: `PREFIX : <http://contoh.org/akademik#>
SELECT ?aturan ?sumber WHERE {
  ?rule rdfs:label ?aturan ;
        :basedOnSource ?src .
  ?src dcterms:title ?sumber .
  FILTER(CONTAINS(LCASE(STR(?aturan)), "ukt"))
}`,
    results: [{ aturan: "Pembayaran UKT", sumber: "Surat Edaran Pembayaran UKT", unit: "-", deadline: "-", syarat: "-" }],
  },
];

export const evaluationMetrics = [
  { label: "Intent Accuracy", value: 86, suffix: "%" },
  { label: "Answer Accuracy", value: 82, suffix: "%" },
  { label: "Source Completeness", value: 95, suffix: "%" },
  { label: "Avg Response Time", value: 1.2, suffix: "s" },
  { label: "User Clarity Score", value: 4.4, suffix: "/5" },
];

export const evaluationTests = [
  { q: "Apa syarat cuti akademik?", intent: "Requirement", status: "Found", source: "Yes", result: "Passed" },
  { q: "Kapan batas KRS?", intent: "Deadline", status: "Found", source: "Yes", result: "Passed" },
  { q: "Kalau telat bayar UKT harus ke mana?", intent: "Unit", status: "Found", source: "Yes", result: "Passed" },
  { q: "Bagaimana cara mengajukan ujian susulan?", intent: "Procedure", status: "Found", source: "Yes", result: "Passed" },
  { q: "Dokumen apa untuk beasiswa?", intent: "Requirement", status: "Found", source: "Yes", result: "Passed" },
  { q: "Aturan ini sumbernya dari mana?", intent: "Source", status: "Found", source: "Yes", result: "Passed" },
];

export function searchRule(query: string): Rule | null {
  const q = query.toLowerCase();
  const synonyms: Record<string, string[]> = {
    skripsi: ["tugas akhir", "ta", "thesis"],
    ukt: ["spp", "uang kuliah", "bayar"],
    krs: ["kartu rencana studi", "ambil mata kuliah"],
    cuti: ["berhenti sementara", "cuti kuliah"],
    legalisir: ["legalisasi", "ijazah", "transkrip"],
    sidang: ["ujian skripsi", "defense"],
    susulan: ["ujian susulan", "remedial"],
    beasiswa: ["scholarship", "bantuan dana"],
  };
  for (const rule of rules) {
    const haystack = [rule.topic, rule.question, rule.category, ...rule.requirements, rule.unit]
      .join(" ")
      .toLowerCase();
    if (haystack.includes(q)) return rule;
    for (const [key, syns] of Object.entries(synonyms)) {
      if (q.includes(key) && haystack.includes(key)) return rule;
      if (syns.some((s) => q.includes(s)) && haystack.includes(key)) return rule;
    }
  }
  return null;
}
