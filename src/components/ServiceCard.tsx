import Link from "next/link";
import { categoryById } from "@/data/categories";
import type { ServiceSummary } from "@/data/types";

const modeStyle: Record<ServiceSummary["mode"], string> = {
  Online: "bg-emerald-100 text-emerald-800",
  Offline: "bg-amber-100 text-amber-800",
  "Online + Offline": "bg-sky-100 text-sky-800",
};

export default function ServiceCard({ service }: { service: ServiceSummary }) {
  const categoryName = categoryById(service.category)?.name ?? "Other services";

  return (
    <Link href={`/services/${service.slug}`} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-50 text-2xl">{service.icon}</span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${modeStyle[service.mode]}`}>{service.mode}</span>
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-900 group-hover:text-blue-900">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-600">{service.summary}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>{categoryName}</span>
        <span className="font-semibold text-orange-600 group-hover:underline">View guide →</span>
      </div>
    </Link>
  );
}
