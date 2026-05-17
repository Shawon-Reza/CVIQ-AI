"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaBars,
  FaCheckCircle,
  FaCloudUploadAlt,
  FaDownload,
  FaEye,
  FaMoon,
  FaRegFileAlt,
  FaSun,
  FaTrashAlt,
  FaUpload,
} from "react-icons/fa";
import { useTheme } from "@/components/theme-provider";
import type { CandidateRow } from "@/data/mock";
import { scoreTone } from "@/utils/format";

type ClassValue = string | false | null | undefined;

function cn(...values: ClassValue[]) {
  return values.filter(Boolean).join(" ");
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("glass-panel rounded-[28px] border border-white/60 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] dark:border-slate-800/80", className)}>{children}</div>;
}

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export function Button({ href, children, className, variant = "primary", size = "md", onClick, type = "button", disabled }: ButtonProps) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:pointer-events-none disabled:opacity-60";
  const sizeClasses = { sm: "h-10 px-4 text-sm", md: "h-12 px-5 text-sm md:text-base", lg: "h-14 px-6 text-base" };
  const variantClasses = {
    primary: "bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 hover:shadow-xl",
    secondary: "border border-slate-200 bg-white/80 text-slate-900 shadow-sm hover:border-indigo-200 hover:bg-white dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-100",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900",
    glass: "glass-panel text-slate-900 dark:text-slate-100",
  };

  const classes = cn(base, sizeClasses[size], variantClasses[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes} aria-disabled={disabled}>
        {children}
        <FaArrowRight className="h-3.5 w-3.5" />
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

const badgeToneMap = {
  indigo: "bg-indigo-500/12 text-indigo-700 ring-1 ring-inset ring-indigo-500/20 dark:text-indigo-300",
  emerald: "bg-emerald-500/12 text-emerald-700 ring-1 ring-inset ring-emerald-500/20 dark:text-emerald-300",
  amber: "bg-amber-500/12 text-amber-700 ring-1 ring-inset ring-amber-500/20 dark:text-amber-300",
  rose: "bg-rose-500/12 text-rose-700 ring-1 ring-inset ring-rose-500/20 dark:text-rose-300",
  slate: "bg-slate-500/12 text-slate-700 ring-1 ring-inset ring-slate-500/20 dark:text-slate-300",
};

export function Badge({ children, tone = "slate" }: { children: React.ReactNode; tone?: keyof typeof badgeToneMap }) {
  return <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide", badgeToneMap[tone])}>{children}</span>;
}

export function SectionHeader({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="space-y-2">
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.28em] text-indigo-500 dark:text-indigo-300">{eyebrow}</p> : null}
      <h2 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-2xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400">{description}</p> : null}
    </div>
  );
}

const barToneMap = {
  indigo: "from-indigo-500 via-violet-500 to-cyan-400",
  emerald: "from-emerald-500 via-teal-500 to-cyan-400",
  amber: "from-amber-500 via-orange-500 to-rose-400",
  rose: "from-rose-500 via-pink-500 to-fuchsia-500",
};

export function ProgressBar({ label, value, note, tone = "indigo" }: { label: string; value: number; note?: string; tone?: keyof typeof barToneMap }) {
  const clipped = Math.max(0, Math.min(100, value));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-slate-700 dark:text-slate-200">{label}</span>
        <span className="font-semibold text-slate-950 dark:text-white">{Math.round(clipped)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-800">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clipped}%` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={cn("h-full rounded-full bg-linear-to-r", barToneMap[tone])}
        />
      </div>
      {note ? <p className="text-xs leading-6 text-slate-500 dark:text-slate-400">{note}</p> : null}
    </div>
  );
}

export function StatCard({ label, value, delta, tone = "indigo", icon }: { label: string; value: string; delta?: string; tone?: keyof typeof badgeToneMap; icon?: React.ReactNode }) {
  return (
    <Card className="flex h-full flex-col justify-between gap-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{value}</p>
        </div>
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", badgeToneMap[tone])}>{icon}</div>
      </div>
      {delta ? <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{delta}</p> : null}
    </Card>
  );
}

export function ScoreCircle({ score, label, subtitle, size = 180 }: { score: number; label: string; subtitle?: string; size?: number }) {
  const id = useId();
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, score)) / 100) * circumference;
  const tone = scoreTone(score);

  const ringTone = tone === "emerald" ? "stroke-emerald-500" : tone === "amber" ? "stroke-amber-500" : "stroke-rose-500";

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="h-full w-full -rotate-90" viewBox="0 0 180 180" aria-hidden>
          <defs>
            <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="50%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <circle cx="90" cy="90" r={radius} className="fill-none stroke-slate-200/80 stroke-[12px] dark:stroke-slate-800" />
          <motion.circle
            cx="90"
            cy="90"
            r={radius}
            className={cn("fill-none stroke-[12px]", ringTone)}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke={`url(#${id})`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">{Math.round(score)}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">score</p>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-950 dark:text-white">{label}</p>
        {subtitle ? <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p> : null}
      </div>
    </div>
  );
}

export function ScoreCard({ score, label, subtitle }: { score: number; label: string; subtitle?: string }) {
  return (
    <Card className="flex items-center gap-5">
      <ScoreCircle score={score} label={label} size={140} />
      <div className="space-y-3">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{Math.round(score)}%</p>
        </div>
        {subtitle ? <p className="max-w-md text-sm leading-7 text-slate-500 dark:text-slate-400">{subtitle}</p> : null}
      </div>
    </Card>
  );
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <Card className="flex flex-col items-center justify-center gap-4 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
        <FaRegFileAlt className="h-6 w-6" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{title}</h3>
        <p className="max-w-lg text-sm leading-7 text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      {action}
    </Card>
  );
}

export function SkeletonCard() {
  return (
    <Card className="animate-pulse space-y-4">
      <div className="h-4 w-28 rounded-full bg-slate-200 dark:bg-slate-800" />
      <div className="h-8 w-1/2 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      <div className="h-24 rounded-3xl bg-slate-200 dark:bg-slate-800" />
    </Card>
  );
}

export function UploadDropzone({ onFiles }: { onFiles: (files: File[]) => void }) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    onFiles(Array.from(files));
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={cn(
        "rounded-4xl border border-dashed p-8 transition-all duration-200",
        dragActive
          ? "border-indigo-400 bg-indigo-500/8 shadow-[0_20px_80px_rgba(99,102,241,0.16)]"
          : "border-slate-300/70 bg-white/80 dark:border-slate-700 dark:bg-slate-900/70",
      )}
      onDragEnter={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragActive(true);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
      onDragLeave={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragActive(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setDragActive(false);
        handleFiles(event.dataTransfer.files);
      }}
    >
      <input ref={inputRef} type="file" accept=".pdf,.doc,.docx" multiple className="hidden" onChange={(event) => handleFiles(event.target.files)} />
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-indigo-500/15 blur-2xl animate-pulse-glow" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-indigo-600 via-violet-600 to-cyan-500 text-white shadow-xl shadow-indigo-500/20">
            <FaCloudUploadAlt className="h-8 w-8" />
          </div>
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">Drag and drop CV files</h3>
          <p className="max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">Upload PDF, DOC, or DOCX resumes. Multiple files are supported and each file appears in a premium preview card.</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button onClick={() => inputRef.current?.click()}>
            <FaUpload className="h-4 w-4" />
            Choose files
          </Button>
          <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:bg-slate-800 dark:text-slate-300">PDF / DOC / DOCX</span>
        </div>
      </div>
    </motion.div>
  );
}

export function CandidateTable({ rows, onViewReport }: { rows: CandidateRow[]; onViewReport: (candidateId: string) => void }) {
  if (!rows.length) {
    return <EmptyState title="No candidates found" description="Try a different filter or upload a new batch of resumes to populate the table." />;
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-50/90 text-xs uppercase tracking-[0.22em] text-slate-500 dark:bg-slate-900/80 dark:text-slate-400">
            <tr>
              <th className="px-5 py-4 font-semibold">Candidate Name</th>
              <th className="px-5 py-4 font-semibold">Resume Score</th>
              <th className="px-5 py-4 font-semibold">ATS Score</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
            {rows.map((row) => (
              <tr key={row.id} className="bg-white/80 transition hover:bg-slate-50/90 dark:bg-slate-950/60 dark:hover:bg-slate-900/60">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-600 via-violet-600 to-cyan-500 text-sm font-semibold text-white">{row.name.slice(0, 1)}</div>
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">{row.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{row.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4 font-semibold text-slate-950 dark:text-white">{row.resumeScore}%</td>
                <td className="px-5 py-4 font-semibold text-slate-950 dark:text-white">{row.atsScore}%</td>
                <td className="px-5 py-4">
                  <Badge tone={row.status === "Accepted" ? "emerald" : row.status === "Needs Improvement" ? "amber" : "rose"}>{row.status}</Badge>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="secondary" onClick={() => onViewReport(row.id)}>
                      <FaEye className="h-3.5 w-3.5" />
                      View Report
                    </Button>
                    <Button size="sm" variant="ghost">
                      <FaDownload className="h-3.5 w-3.5" />
                      PDF
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

type NavItem = { label: string; href: string; icon: React.ReactNode };

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button type="button" onClick={toggleTheme} className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200" aria-label="Toggle theme">
      {theme === "dark" ? <FaSun className="h-4 w-4 text-amber-300" /> : <FaMoon className="h-4 w-4 text-slate-700" />}
    </button>
  );
}

export function Navbar({ links, ctaLabel = "Upload CV", ctaHref = "/upload" }: { links: { label: string; href: string }[]; ctaLabel?: string; ctaHref?: string }) {
  return (
    <header className="glass-panel sticky top-4 z-30 mx-auto w-full max-w-7xl rounded-[30px] px-4 py-4 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-600 via-violet-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/20">
            <FaRegFileAlt className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400">CVIQ AI</p>
            <p className="text-sm font-medium text-slate-950 dark:text-white">Resume Intelligence</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button href={ctaHref} size="sm" className="hidden sm:inline-flex">
            {ctaLabel}
          </Button>
        </div>
      </div>
    </header>
  );
}

export function Sidebar({ items, activePath, open, onClose }: { items: NavItem[]; activePath: string; open: boolean; onClose: () => void }) {
  return (
    <>
      <div className={cn("fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm transition lg:hidden", open ? "opacity-100" : "pointer-events-none opacity-0")} onClick={onClose} />
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-full w-[82%] max-w-[320px] flex-col gap-6 border-r border-slate-200/80 bg-white/95 p-5 shadow-2xl transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950/95 lg:sticky lg:top-4 lg:z-auto lg:h-[calc(100vh-2rem)] lg:w-75 lg:rounded-[30px] lg:border lg:shadow-[0_24px_70px_rgba(15,23,42,0.12)]",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex items-center justify-between lg:justify-start">
          <Link href="/" className="flex items-center gap-3" onClick={onClose}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-600 via-violet-600 to-cyan-500 text-white">
              <FaRegFileAlt className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400">CVIQ AI</p>
              <p className="text-sm font-medium text-slate-950 dark:text-white">Dashboard</p>
            </div>
          </Link>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-900 lg:hidden" aria-label="Close sidebar">
            <FaBars className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-1">
          {items.map((item) => {
            const active = activePath === item.href || activePath.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                  active ? "bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white",
                )}
              >
                <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", active ? "bg-white/15" : "bg-slate-100 dark:bg-slate-900")}>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </div>

        <Card className="mt-auto space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">AI status</p>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">Mock analyzer is active and generating premium scoring feedback for each uploaded resume.</p>
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-300">
            <FaCheckCircle className="h-4 w-4" />
            Live preview enabled
          </div>
        </Card>
      </aside>
    </>
  );
}