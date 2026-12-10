import type { Metadata } from "next";
import ServiceExplorer from "@/components/ServiceExplorer";
import { categories, summaries } from "@/data";
import type { CategoryId } from "@/data";

export const metadata: Metadata = {
  title: "All Services",
  description: "Browse every government service guide: identity, certificates, tax, transport, welfare and more.",
};

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q, category } = await searchParams;
  const validCategory = categories.find((c) => c.id === category)?.id as CategoryId | undefined;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-blue-900">All government service guides</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Search or filter to find the tutorial you need. Each guide lists eligibility, documents, fees, steps and the official link.
      </p>
      <div className="mt-6">
        <ServiceExplorer
          key={`${q ?? ""}-${validCategory ?? "all"}`}
          services={summaries}
          initialQuery={q ?? ""}
          initialCategory={validCategory ?? "all"}
        />
      </div>
    </div>
  );
}
