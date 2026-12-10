import type { ServiceSummary } from "@/data/types";

export function matchesQuery(s: ServiceSummary, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = `${s.name} ${s.summary} ${s.department} ${s.slug.replace(/-/g, " ")}`.toLowerCase();
  return q.split(/\s+/).every((word) => hay.includes(word));
}
