import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data";

export const metadata: Metadata = {
  title: "Helplines & Official Portals",
  description: "Directory of official government websites and helpline numbers for popular services.",
};

export default function HelplinesPage() {
  const sorted = [...services].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-blue-900">Helplines & official portals</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Use only these official websites to apply. Numbers can change, so confirm on the portal.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["112", "Emergency (police, fire, ambulance)"],
          ["1930", "Cyber-crime financial fraud"],
          ["1098", "Childline"],
          ["181", "Women helpline"],
        ].map(([n, l]) => (
          <div key={n} className="rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="text-2xl font-extrabold text-red-700">{n}</p>
            <p className="text-sm text-red-900">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Official website</th>
              <th className="px-4 py-3">Helpline</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {sorted.map((s) => (
              <tr key={s.slug} className="hover:bg-orange-50/50">
                <td className="px-4 py-3 font-medium">
                  <Link href={`/services/${s.slug}`} className="text-blue-900 hover:underline">{s.icon} {s.name}</Link>
                </td>
                <td className="px-4 py-3">
                  <a href={s.officialUrl} target="_blank" rel="noopener noreferrer" className="break-all text-orange-600 hover:underline">
                    {s.officialUrl.replace(/^https?:\/\//, "")} ↗
                  </a>
                </td>
                <td className="px-4 py-3 text-slate-700">{s.helpline ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
