"use client";

import { useMemo, useState } from "react";
import { categories } from "@/data/categories";
import type { CategoryId, ServiceSummary } from "@/data/types";
import { matchesQuery } from "@/lib/search";
import ServiceCard from "./ServiceCard";

type Mode = "all" | "Online" | "Offline";

export default function ServiceExplorer({
  services,
  initialQuery = "",
  initialCategory = "all",
}: {
  services: ServiceSummary[];
  initialQuery?: string;
  initialCategory?: CategoryId | "all";
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryId | "all">(initialCategory);
  const [mode, setMode] = useState<Mode>("all");

  const filtered = useMemo(
    () =>
      services.filter(
        (s) =>
          (category === "all" || s.category === category) &&
          (mode === "all" || s.mode.includes(mode)) &&
          matchesQuery(s, query),
      ),
    [services, query, category, mode],
  );

  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
      active ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-blue-900"
    }`;

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services…"
          aria-label="Search services"
          className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button className={chip(category === "all")} onClick={() => setCategory("all")}>All</button>
          {categories.map((c) => (
            <button key={c.id} className={chip(category === c.id)} onClick={() => setCategory(c.id)}>
              {c.icon} {c.name}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-500">Apply:</span>
          {(["all", "Online", "Offline"] as Mode[]).map((m) => (
            <button key={m} className={chip(mode === m)} onClick={() => setMode(m)}>
              {m === "all" ? "Any way" : m === "Online" ? "Can apply online" : "Can apply offline"}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-sm text-slate-600">
        Showing <strong>{filtered.length}</strong> of {services.length} guides
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          No guides match your search. Try different keywords or clear the filters.
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      )}
    </div>
  );
}
