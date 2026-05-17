export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function scoreLabel(score: number) {
  if (score >= 85) return "Accepted";
  if (score >= 65) return "Needs Improvement";
  return "Rejected";
}

export function scoreTone(score: number) {
  if (score >= 85) return "emerald";
  if (score >= 65) return "amber";
  return "rose";
}

export function formatPercent(value: number) {
  return `${Math.round(value)}%`;
}