"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { FaBars, FaChartLine, FaClipboardList, FaCloudUploadAlt, FaRobot } from "react-icons/fa";
import { Sidebar, ThemeToggle } from "@/components/primitives";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: <FaChartLine className="h-4 w-4" /> },
  { label: "Upload CV", href: "/upload", icon: <FaCloudUploadAlt className="h-4 w-4" /> },
  { label: "AI Analysis", href: "/analysis", icon: <FaRobot className="h-4 w-4" /> },
  { label: "HR Bulk Upload", href: "/hr", icon: <FaClipboardList className="h-4 w-4" /> },
];

export function DashboardShell({
  title,
  subtitle,
  active,
  children,
}: {
  title: string;
  subtitle: string;
  active?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const activePath = active ?? pathname;

  return (
    <div className="min-h-screen px-4 py-4 md:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-screen-2xl gap-6">
        <Sidebar items={navItems} activePath={activePath} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <header className="glass-panel sticky top-4 z-20 rounded-[30px] px-4 py-4 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 lg:hidden"
                  aria-label="Open sidebar"
                >
                  <FaBars className="h-4 w-4" />
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">CVIQ AI</p>
                  <h1 className="truncate text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{title}</h1>
                  <p className="max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400">{subtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ThemeToggle />
              </div>
            </div>
          </header>

          <main className="pb-8">{children}</main>
        </div>
      </div>
    </div>
  );
}