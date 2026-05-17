"use client";

import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, SectionHeader } from "@/components/primitives";
import { resumeTrendData, skillsMatchData, verdictData } from "@/data/mock";

const verdictColors = ["#4f46e5", "#10b981", "#f59e0b"];

export function TrendChart({ data = resumeTrendData }: { data?: typeof resumeTrendData }) {
  return (
    <Card className="space-y-4">
      <SectionHeader eyebrow="Analytics" title="Resume score trends" description="A polished line chart that tracks average scoring quality over time." />
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} stroke="rgba(100,116,139,0.8)" />
            <YAxis axisLine={false} tickLine={false} stroke="rgba(100,116,139,0.8)" />
            <Tooltip contentStyle={{ borderRadius: 18, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "rgba(15,23,42,0.95)", color: "white" }} />
            <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function VerdictChart({ data = verdictData }: { data?: typeof verdictData }) {
  return (
    <Card className="space-y-4">
      <SectionHeader eyebrow="Outcomes" title="Accepted vs rejected" description="A compact distribution chart for quick hiring decisions." />
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={92} paddingAngle={5}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={verdictColors[index % verdictColors.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: 18, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "rgba(15,23,42,0.95)", color: "white" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function SkillsChart({ data = skillsMatchData }: { data?: typeof skillsMatchData }) {
  return (
    <Card className="space-y-4">
      <SectionHeader eyebrow="Skills" title="Skills match analytics" description="A premium bar chart for role-to-resume alignment signals." />
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
            <XAxis dataKey="skill" axisLine={false} tickLine={false} stroke="rgba(100,116,139,0.8)" />
            <YAxis axisLine={false} tickLine={false} stroke="rgba(100,116,139,0.8)" />
            <Tooltip contentStyle={{ borderRadius: 18, border: "1px solid rgba(148,163,184,0.2)", backgroundColor: "rgba(15,23,42,0.95)", color: "white" }} />
            <Bar dataKey="score" radius={[12, 12, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={entry.skill} fill={index % 2 === 0 ? "#4f46e5" : "#10b981"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function ComparisonMiniChart({ data }: { data: { label: string; value: number }[] }) {
  return (
    <Card className="space-y-4">
      <SectionHeader eyebrow="Comparison" title="Role fit score" description="A quick at-a-glance comparison for AI-assisted ranking." />
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.label} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
              <span className="font-semibold text-slate-950 dark:text-white">{item.value}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
              <div className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500" style={{ width: `${item.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}