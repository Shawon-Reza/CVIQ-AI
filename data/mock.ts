export type LandingFeature = {
  title: string;
  description: string;
  tone: "indigo" | "emerald" | "amber" | "rose";
};

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
};

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type DashboardMetric = {
  label: string;
  value: string;
  delta: string;
  tone: "indigo" | "emerald" | "amber" | "rose";
};

export type CandidateRow = {
  id: string;
  name: string;
  resumeScore: number;
  atsScore: number;
  status: "Accepted" | "Needs Improvement" | "Rejected";
};

export const landingFeatures: LandingFeature[] = [
  { title: "ATS Score", description: "Instant compatibility scoring with clear pass, warning, and risk signals.", tone: "indigo" },
  { title: "AI Suggestions", description: "Actionable resume fixes generated from mock AI review data.", tone: "emerald" },
  { title: "Resume Analysis", description: "Structure, grammar, skills, and keyword coverage in one polished view.", tone: "amber" },
  { title: "HR Bulk Upload", description: "Screen multiple candidates with a premium table and ranking UI.", tone: "rose" },
];

export const testimonials: Testimonial[] = [
  { quote: "CVIQ AI feels like a real product team shipped a premium screening cockpit.", name: "Maya Chen", title: "Talent Ops Lead" },
  { quote: "The dashboard layout is sharp, responsive, and easy to scan on mobile.", name: "Jordan Silva", title: "Recruiting Manager" },
  { quote: "The fake AI output is believable enough to demo the workflow without backend work.", name: "Priya Rao", title: "Founder, Hiring Studio" },
];

export const pricingPlans: PricingPlan[] = [
  { name: "Starter", price: "$0", description: "For demos and internal previews.", features: ["1 workspace", "Upload UI", "Basic score cards", "Demo analysis"] },
  { name: "Team", price: "$29", description: "For small recruiting teams.", features: ["Bulk upload", "Saved reports", "Hiring analytics", "Export UI"], highlighted: true },
  { name: "Business", price: "$79", description: "For growth-stage hiring teams.", features: ["Multi-role scorecards", "Team dashboards", "Priority support UI", "Advanced filters"] },
];

export const dashboardMetrics: DashboardMetric[] = [
  { label: "Total CVs", value: "1,248", delta: "+12.4%", tone: "indigo" },
  { label: "Accepted", value: "684", delta: "+8.1%", tone: "emerald" },
  { label: "Rejected", value: "219", delta: "-3.6%", tone: "rose" },
  { label: "Average ATS Score", value: "82%", delta: "+5.2%", tone: "amber" },
];

export const resumeTrendData = [
  { month: "Jan", score: 68 },
  { month: "Feb", score: 72 },
  { month: "Mar", score: 75 },
  { month: "Apr", score: 80 },
  { month: "May", score: 84 },
  { month: "Jun", score: 88 },
];

export const verdictData = [
  { name: "Accepted", value: 58 },
  { name: "Needs Improvement", value: 26 },
  { name: "Rejected", value: 16 },
];

export const skillsMatchData = [
  { skill: "React", score: 94 },
  { skill: "TypeScript", score: 91 },
  { skill: "UI Design", score: 82 },
  { skill: "Testing", score: 71 },
  { skill: "Leadership", score: 66 },
];

export const analysisReport = {
  overallScore: 88,
  atsScore: 91,
  hiringProbability: 74,
  strengths: ["Clear ownership examples with measurable impact.", "Strong keyword density for the target role.", "Good section hierarchy and scannable formatting."],
  weaknesses: ["Summary section is slightly long for ATS parsing.", "Some achievements need more metric depth."],
  missingKeywords: ["A/B testing", "stakeholder alignment", "resume optimization", "leadership", "workflow automation"],
  suggestions: ["Move the top skills into a tighter summary block.", "Add two quantified results in the experience section.", "Shorten repeated phrases for cleaner mobile readability."],
  sections: [
    { label: "Summary", score: 84 },
    { label: "Experience", score: 92 },
    { label: "Skills", score: 89 },
    { label: "Education", score: 95 },
    { label: "Keywords", score: 73 },
  ],
};

export const candidateRows: CandidateRow[] = [
  { id: "ava-patel", name: "Ava Patel", resumeScore: 94, atsScore: 96, status: "Accepted" },
  { id: "noah-kim", name: "Noah Kim", resumeScore: 89, atsScore: 91, status: "Accepted" },
  { id: "sofia-ross", name: "Sofia Ross", resumeScore: 77, atsScore: 80, status: "Needs Improvement" },
  { id: "liam-jones", name: "Liam Jones", resumeScore: 64, atsScore: 68, status: "Rejected" },
  { id: "mia-wilson", name: "Mia Wilson", resumeScore: 85, atsScore: 87, status: "Accepted" },
];