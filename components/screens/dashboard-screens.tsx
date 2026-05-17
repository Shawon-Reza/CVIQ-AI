"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaCheckCircle,
  FaCloudUploadAlt,
  FaExclamationTriangle,
  FaMagic,
  FaStar,
  FaTrashAlt,
  FaUsers,
} from "react-icons/fa";
import { fadeUp, stagger } from "@/animations/motion";
import { DashboardShell } from "@/components/dashboard-shell";
import { ComparisonMiniChart, SkillsChart, TrendChart, VerdictChart } from "@/components/charts";
import {
  Badge,
  Button,
  Card,
  CandidateTable,
  EmptyState,
  Navbar,
  ProgressBar,
  ScoreCard,
  SkeletonCard,
  StatCard,
  SectionHeader,
  UploadDropzone,
} from "@/components/primitives";
import { analysisReport, candidateRows, dashboardMetrics, landingFeatures, pricingPlans, resumeTrendData, testimonials } from "@/data/mock";
import { scoreLabel, scoreTone, slugify } from "@/utils/format";

type FileRecord = {
  id: string;
  name: string;
  size: string;
  type: string;
};

function fileSizeLabel(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function LandingScreen() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-0 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl animate-float-slow" />
      <div className="absolute right-0 top-24 h-80 w-80 translate-x-1/3 rounded-full bg-emerald-400/15 blur-3xl animate-float-slow" />
      <div className="absolute inset-0 premium-grid opacity-40" />

      <div className="relative">
        <Navbar
          links={[
            { label: "Features", href: "#features" },
            { label: "Testimonials", href: "#testimonials" },
            { label: "Pricing", href: "#pricing" },
          ]}
          ctaLabel="Upload CV"
          ctaHref="/upload"
        />

        <main className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-4 pb-24 pt-8 md:px-6 lg:px-8">
          <motion.section variants={stagger} initial="hidden" animate="visible" className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div variants={fadeUp} className="space-y-7">
              <Badge tone="indigo">AI Resume Intelligence</Badge>
              <div className="space-y-5">
                <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-6xl">AI-Powered Resume Screening & CV Analysis</h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">CVIQ AI is a premium frontend MVP for modern recruiting teams. Upload resumes, inspect ATS compatibility, compare skills, and review AI-generated feedback in a polished SaaS dashboard.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/upload" size="lg">Upload CV</Button>
                <Button href="/dashboard" variant="secondary" size="lg">Try Demo</Button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <Card className="p-4"><p className="text-sm text-slate-500 dark:text-slate-400">ATS Coverage</p><p className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">92%</p></Card>
                <Card className="p-4"><p className="text-sm text-slate-500 dark:text-slate-400">AI Suggestions</p><p className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">18</p></Card>
                <Card className="p-4"><p className="text-sm text-slate-500 dark:text-slate-400">HR Bulk Upload</p><p className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">128</p></Card>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative">
              <Card className="relative overflow-hidden">
                <div className="absolute inset-0 premium-grid opacity-30" />
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <Badge tone="emerald">Live AI scan</Badge>
                    <div className="rounded-full bg-emerald-500/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600 dark:text-emerald-300">92% confidence</div>
                  </div>
                  <ScoreCard score={analysisReport.overallScore} label="Resume acceptance score" subtitle="Mock AI scoring based on structure, ATS readiness, and skills alignment." />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Card className="p-4"><p className="text-sm text-slate-500 dark:text-slate-400">ATS compatibility</p><div className="mt-3"><ProgressBar label="Parsed successfully" value={analysisReport.atsScore} tone="emerald" /></div></Card>
                    <Card className="p-4"><p className="text-sm text-slate-500 dark:text-slate-400">Hiring probability</p><div className="mt-3"><ProgressBar label="AI confidence" value={analysisReport.hiringProbability} tone="indigo" /></div></Card>
                  </div>
                  <Card className="bg-slate-950 text-white dark:bg-slate-900">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm text-slate-300">AI verdict</p>
                        <p className="mt-2 text-2xl font-semibold">{scoreLabel(analysisReport.overallScore)}</p>
                        <p className="mt-2 max-w-md text-sm leading-7 text-slate-300">The candidate is strong on structure and ATS compatibility, with a few improvement opportunities in keyword density and readability.</p>
                      </div>
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-emerald-300"><FaStar /></div>
                    </div>
                  </Card>
                </div>
              </Card>
            </motion.div>
          </motion.section>

          <section id="features" className="space-y-8">
            <SectionHeader eyebrow="Features" title="Simple, premium screens for the full MVP workflow" description="Every core screen is designed as a polished frontend experience with reusable cards, motion, and clear status states." />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {landingFeatures.map((feature, index) => (
                <motion.div key={feature.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                  <Card className="h-full space-y-4"><Badge tone={feature.tone}>{feature.title}</Badge><p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{feature.description}</p></Card>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <TrendChart data={resumeTrendData} />
            <ComparisonMiniChart
              data={[
                { label: "Resume match", value: 94 },
                { label: "ATS readiness", value: 91 },
                { label: "Skill fit", value: 87 },
                { label: "Readability", value: 78 },
              ]}
            />
          </section>

          <section id="testimonials" className="space-y-8">
            <SectionHeader eyebrow="Testimonials" title="Designed like a real AI SaaS product" description="The UI borrows the calm density of Notion AI, the structure of Rezi, and the cleanliness of a Stripe dashboard." />
            <div className="grid gap-5 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="space-y-4">
                  <div className="flex text-amber-400">{Array.from({ length: 5 }).map((_, index) => <FaStar key={index} className="h-4 w-4" />)}</div>
                  <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{testimonial.quote}</p>
                  <div><p className="font-semibold text-slate-950 dark:text-white">{testimonial.name}</p><p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.title}</p></div>
                </Card>
              ))}
            </div>
          </section>

          <section id="pricing" className="space-y-8">
            <SectionHeader eyebrow="Pricing" title="Simple plans UI for demo and product storytelling" description="A clean pricing layout helps the landing page feel complete without adding backend complexity." />
            <div className="grid gap-5 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <Card key={plan.name} className={plan.highlighted ? "border-indigo-400/30 bg-linear-to-br from-indigo-500/10 to-cyan-500/10" : ""}>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div><p className="text-lg font-semibold text-slate-950 dark:text-white">{plan.name}</p><p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{plan.description}</p></div>
                      <Badge tone={plan.highlighted ? "emerald" : "slate"}>{plan.price}</Badge>
                    </div>
                    <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                      {plan.features.map((feature) => <li key={feature} className="flex items-center gap-3"><FaCheckCircle className="h-4 w-4 text-emerald-500" />{feature}</li>)}
                    </ul>
                    <Button variant={plan.highlighted ? "primary" : "secondary"} href="/upload" className="w-full">{plan.highlighted ? "Start Team Demo" : "Choose Plan"}</Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <footer className="flex flex-col gap-4 border-t border-slate-200/70 pt-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>CVIQ AI is a frontend-only MVP built with mock data, Framer Motion, Tailwind CSS, React Icons, and Recharts.</p>
            <div className="flex flex-wrap gap-3"><Button href="/dashboard" variant="ghost" size="sm">Open dashboard</Button><Button href="/analysis" variant="ghost" size="sm">Review analysis</Button></div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export function DashboardScreen() {
  return (
    <DashboardShell title="Dashboard" subtitle="Overview of screening trends, ATS performance, and AI recommendations.">
      <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {dashboardMetrics.map((metric) => (
            <motion.div key={metric.label} variants={fadeUp}><StatCard label={metric.label} value={metric.value} delta={metric.delta} tone={metric.tone} icon={<FaUsers className="h-4 w-4" />} /></motion.div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <TrendChart />
            <div className="grid gap-6 lg:grid-cols-2"><VerdictChart /><SkillsChart /></div>
          </div>

          <div className="space-y-6">
            <Card className="space-y-4">
              <SectionHeader eyebrow="AI assistant" title="Smart recommendations" description="A live-style panel that mimics what the AI would tell a recruiter or applicant." />
              <div className="space-y-3">
                {analysisReport.suggestions.map((suggestion, index) => (
                  <div key={suggestion} className="rounded-[22px] bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900/60 dark:text-slate-300"><span className="mr-3 font-semibold text-indigo-500">0{index + 1}</span>{suggestion}</div>
                ))}
              </div>
              <Button variant="secondary" className="w-full">View all suggestions</Button>
            </Card>

            <ComparisonMiniChart data={[{ label: "Overall fit", value: 88 }, { label: "ATS health", value: 91 }, { label: "Keywords", value: 76 }]} />

            <Card className="space-y-4">
              <SectionHeader eyebrow="Activity" title="Recent activity feed" description="A quick feed for screeners to spot the latest uploads and AI actions." />
              <div className="space-y-3">
                {[
                  "Ava Patel's resume reached Accepted with a score of 94.",
                  "Three new resumes were bulk uploaded for the frontend role.",
                  "AI added five missing keywords to the latest analysis note.",
                ].map((item) => <div key={item} className="rounded-[22px] bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900/60 dark:text-slate-300">{item}</div>)}
              </div>
            </Card>
          </div>
        </div>
      </motion.div>
    </DashboardShell>
  );
}

export function UploadScreen() {
  const [files, setFiles] = useState<FileRecord[]>([]);
  const [progress, setProgress] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!analyzing) return;

    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(100, current + 12);
        if (next >= 100) {
          window.clearInterval(timer);
          setAnalyzing(false);
          setFinished(true);
        }
        return next;
      });
    }, 220);

    return () => window.clearInterval(timer);
  }, [analyzing]);

  function handleFiles(selectedFiles: File[]) {
    setFinished(false);
    setProgress(0);
    setAnalyzing(false);
    setFiles((current) => [
      ...current,
      ...selectedFiles.map((file) => ({ id: `${file.name}-${file.lastModified}`, name: file.name, size: fileSizeLabel(file.size), type: file.type || "application/octet-stream" })),
    ]);
  }

  function removeFile(id: string) {
    setFiles((current) => current.filter((file) => file.id !== id));
  }

  function analyze() {
    if (!files.length) return;
    setFinished(false);
    setProgress(8);
    setAnalyzing(true);
  }

  return (
    <DashboardShell title="Upload CV" subtitle="Drag-and-drop resumes, preview files, and simulate AI analysis in one place.">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <UploadDropzone onFiles={handleFiles} />

          {files.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {files.map((file) => (
                <Card key={file.id} className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div><p className="font-semibold text-slate-950 dark:text-white">{file.name}</p><p className="text-sm text-slate-500 dark:text-slate-400">{file.type}</p></div>
                    <button type="button" onClick={() => removeFile(file.id)} className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-rose-500 dark:hover:bg-slate-900" aria-label="Remove file"><FaTrashAlt /></button>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400"><span>{file.size}</span><Badge tone="indigo">Queued</Badge></div>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState title="No files uploaded yet" description="Add one or multiple CVs to activate the fake AI analyzer and preview upload progress." action={<Button href="/hr" variant="secondary">Try HR bulk workflow</Button>} />
          )}
        </div>

        <div className="space-y-6">
          <Card className="space-y-4">
            <SectionHeader eyebrow="Analyzer" title="Resume analysis simulator" description="This UI mimics a premium AI loading state with progress and a post-analysis success reveal." />
            <ProgressBar label="Upload and parsing" value={progress} tone={finished ? "emerald" : "indigo"} note="PDF and DOCX parsing is simulated locally." />
            <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-900/60">
              {analyzing ? (
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300"><motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="h-3 w-3 rounded-full bg-emerald-500" />AI is reading structure, ATS keywords, and readability signals...</div>
              ) : finished ? (
                <div className="flex items-center gap-3 text-sm text-emerald-600 dark:text-emerald-300"><FaCheckCircle />Analysis complete. A premium report is ready.</div>
              ) : (
                <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400"><FaCloudUploadAlt />Upload files to begin your mock analysis.</div>
              )}
            </div>
            <Button onClick={analyze} disabled={!files.length || analyzing} className="w-full"><FaMagic className="h-4 w-4" />Analyze Resume</Button>
          </Card>

          {analyzing ? (
            <SkeletonCard />
          ) : (
            <Card className="space-y-4">
              <SectionHeader eyebrow="Result preview" title="Upload completion state" description="A polished success card appears after the mock analysis completes." />
              <ScoreCard score={finished ? analysisReport.overallScore : 0} label="AI quality score" subtitle={finished ? "Premium result cards and progress feedback make the analyzer feel production ready." : "Awaiting analysis"} />
              <div className="flex flex-wrap gap-2">
                <Badge tone={finished ? "emerald" : "slate"}>{finished ? "Accepted" : "Idle"}</Badge>
                <Badge tone="indigo">ATS {analysisReport.atsScore}%</Badge>
                <Badge tone="amber">AI suggestions ready</Badge>
              </div>
            </Card>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}

export function AnalysisScreen() {
  const verdict = scoreLabel(analysisReport.overallScore);
  const tone = scoreTone(analysisReport.overallScore);

  return (
    <DashboardShell title="AI Analysis Result" subtitle="Premium report interface with score circles, verdict cards, and quality signals.">
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="space-y-5">
          <SectionHeader eyebrow="Report" title="Overall resume score" description="A polished report hero with color-coded signal states." />
          <ScoreCard score={analysisReport.overallScore} label="Acceptance score" subtitle="This mock score is driven by structure, ATS fit, and keyword quality." />
          <div className="grid gap-3 sm:grid-cols-3">
            <Card className="p-4 text-center"><p className="text-sm text-slate-500 dark:text-slate-400">ATS compatibility</p><p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">{analysisReport.atsScore}%</p></Card>
            <Card className="p-4 text-center"><p className="text-sm text-slate-500 dark:text-slate-400">Hiring probability</p><p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">{analysisReport.hiringProbability}%</p></Card>
            <Card className="p-4 text-center"><p className="text-sm text-slate-500 dark:text-slate-400">Final verdict</p><p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-white">{verdict}</p></Card>
          </div>
          <div className="space-y-3 rounded-3xl bg-slate-50 p-4 dark:bg-slate-900/60">
            <ProgressBar label="ATS Compatibility Score" value={analysisReport.atsScore} tone="emerald" note="A strong ATS result thanks to clear structure and concise section headings." />
            <ProgressBar label="Grammar / readability" value={69} tone="amber" note="A few shorter sentences would make the resume easier to scan." />
            <ProgressBar label="Hiring probability" value={analysisReport.hiringProbability} tone={tone} note="This is a mock probability score based on the analysis summary." />
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="emerald">Accepted</Badge><Badge tone="amber">Needs Improvement</Badge><Badge tone="rose">Rejected</Badge>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="space-y-4">
            <SectionHeader eyebrow="Overview" title="Resume strengths and weaknesses" description="A premium AI summary with clear signals for candidates and recruiters." />
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">Strengths</p>
                {analysisReport.strengths.map((item) => <div key={item} className="rounded-[22px] bg-emerald-500/10 p-4 text-sm text-slate-700 dark:text-slate-200">{item}</div>)}
              </div>
              <div className="space-y-3">
                <p className="text-sm font-semibold text-rose-600 dark:text-rose-300">Weaknesses</p>
                {analysisReport.weaknesses.map((item) => <div key={item} className="rounded-[22px] bg-rose-500/10 p-4 text-sm text-slate-700 dark:text-slate-200">{item}</div>)}
              </div>
            </div>
          </Card>

          <Card className="space-y-4">
            <SectionHeader eyebrow="ATS" title="Missing keywords" description="These keywords can help the resume fit the target role better." />
            <div className="flex flex-wrap gap-2">{analysisReport.missingKeywords.map((keyword) => <Badge key={keyword} tone="amber">{keyword}</Badge>)}</div>
          </Card>

          <Card className="space-y-4">
            <SectionHeader eyebrow="Suggestions" title="Improvement recommendations" description="Priority-ranked suggestions that look and feel like a real AI assistant output." />
            <div className="space-y-3">{analysisReport.suggestions.map((suggestion, index) => <div key={suggestion} className="flex items-start gap-4 rounded-[22px] bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900/60 dark:text-slate-300"><Badge tone={index === 0 ? "indigo" : index === 1 ? "emerald" : "amber"}>0{index + 1}</Badge><span>{suggestion}</span></div>)}</div>
          </Card>

          <Card className="space-y-4">
            <SectionHeader eyebrow="Breakdown" title="Resume section breakdown" description="A visual summary of the main sections inside the CV." />
            <div className="space-y-4">{analysisReport.sections.map((section) => <ProgressBar key={section.label} label={section.label} value={section.score} tone={section.score >= 85 ? "emerald" : section.score >= 65 ? "amber" : "rose"} />)}</div>
          </Card>

          <Card className="space-y-4">
            <SectionHeader eyebrow="Final verdict" title={`Final AI verdict: ${verdict}`} description="The candidate is evaluated using the mock score signals, ATS fit, and narrative quality." />
            <div className="grid gap-3 sm:grid-cols-3">
              <Card className="p-4 text-center"><p className="text-sm text-slate-500 dark:text-slate-400">Accepted</p><p className="mt-2 text-2xl font-semibold text-emerald-600 dark:text-emerald-300">Good fit</p></Card>
              <Card className="p-4 text-center"><p className="text-sm text-slate-500 dark:text-slate-400">Needs improvement</p><p className="mt-2 text-2xl font-semibold text-amber-600 dark:text-amber-300">Review notes</p></Card>
              <Card className="p-4 text-center"><p className="text-sm text-slate-500 dark:text-slate-400">Rejected</p><p className="mt-2 text-2xl font-semibold text-rose-600 dark:text-rose-300">Low fit</p></Card>
            </div>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}

export function HRScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Accepted" | "Needs Improvement" | "Rejected">("All");

  const filteredRows = useMemo(() => {
    return candidateRows.filter((row) => {
      const matchesQuery = row.name.toLowerCase().includes(query.toLowerCase()) || row.id.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || row.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  return (
    <DashboardShell title="HR Bulk Upload Dashboard" subtitle="Bulk screening interface with ranking, filters, and candidate table actions.">
      <div className="space-y-6">
        <div className="grid gap-5 md:grid-cols-4">
          <StatCard label="Candidates" value="128" delta="+24 this week" tone="indigo" icon={<FaUsers className="h-4 w-4" />} />
          <StatCard label="Accepted" value="31" delta="+8 this week" tone="emerald" icon={<FaCheckCircle className="h-4 w-4" />} />
          <StatCard label="Needs review" value="19" delta="+2 this week" tone="amber" icon={<FaExclamationTriangle className="h-4 w-4" />} />
          <StatCard label="Rejected" value="15" delta="-1 this week" tone="rose" icon={<FaTrashAlt className="h-4 w-4" />} />
        </div>

        <Card className="space-y-4">
          <SectionHeader eyebrow="Bulk upload" title="Screen multiple resumes at once" description="Drag files into the upload area or work directly from the ranking table below." />
          <div className="grid gap-3 xl:grid-cols-[1fr_auto]">
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search candidates in bulk" className="h-12 rounded-full border border-slate-200 bg-white px-5 text-sm text-slate-950 outline-none ring-0 transition placeholder:text-slate-400 focus:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-white" />
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">{(["All", "Accepted", "Needs Improvement", "Rejected"] as const).map((status) => <button key={status} type="button" onClick={() => setStatusFilter(status)} className={`rounded-full px-4 py-3 text-sm font-medium transition ${statusFilter === status ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"}`}>{status}</button>)}</div>
          </div>
        </Card>

        <CandidateTable rows={filteredRows} onViewReport={(id) => router.push(`/analysis?candidate=${slugify(id)}`)} />
      </div>
    </DashboardShell>
  );
}
