"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { ServiceSummary } from "@/data/types";
import { matchesQuery } from "@/lib/search";

export default function HeroSearch({ services }: { services: ServiceSummary[] }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const results = useMemo(
    () => (query.trim() ? services.filter((s) => matchesQuery(s, query)).slice(0, 6) : []),
    [query, services],
  );

  return (
    <form
      className="relative mx-auto w-full max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/services?q=${encodeURIComponent(query.trim())}`);
      }}
    >
      <div className="flex overflow-hidden rounded-2xl bg-white shadow-xl ring-2 ring-white/30 focus-within:ring-orange-400">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search e.g. Aadhaar, passport, PAN, ration card…"
          aria-label="Search government services"
          className="w-full px-5 py-4 text-base text-slate-900 outline-none placeholder:text-slate-400"
        />
        <button type="submit" className="bg-orange-500 px-6 font-semibold text-white hover:bg-orange-600">
          Search
        </button>
      </div>
      {query.trim() && (
        <ul className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-2xl bg-white text-left shadow-2xl">
          {results.length === 0 && <li className="px-5 py-3 text-sm text-slate-500">No guides found. Try another word.</li>}
          {results.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="flex items-center gap-3 px-5 py-3 text-slate-800 hover:bg-orange-50">
                <span className="text-xl">{s.icon}</span>
                <span className="text-sm font-medium">{s.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
