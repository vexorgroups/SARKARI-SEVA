import Link from "next/link";
import HeroSearch from "@/components/HeroSearch";
import ServiceCard from "@/components/ServiceCard";
import { categories, services, summaries } from "@/data";

export default function HomePage() {
  const popular = summaries.filter((s) => s.popular).slice(0, 9);
  const countFor = (id: string) => services.filter((s) => s.category === id).length;

  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 px-4 pb-20 pt-14 text-center text-white">
        <p className="mx-auto inline-block rounded-full bg-white/10 px-4 py-1 text-sm text-orange-200">
          🇮🇳 Free • Step-by-step • Easy language
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
          How to apply for any <span className="text-orange-400">Indian government service</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
          Clear tutorials with required documents, fees, timelines and direct links to the official portals.
        </p>
        <div className="mt-8">
          <HeroSearch services={summaries} />
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-4 text-center">
          {[
            [`${services.length}+`, "Service guides"],
            [`${categories.length}`, "Categories"],
            ["100%", "Official links"],
          ].map(([n, l]) => (
            <div key={l} className="rounded-xl bg-white/10 p-3">
              <p className="text-2xl font-bold text-orange-300">{n}</p>
              <p className="text-xs text-blue-100">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold text-blue-900">Browse by category</h2>
        <p className="mt-1 text-slate-600">Pick the type of service you need.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/services?category=${c.id}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-lg"
            >
              <span className="text-3xl">{c.icon}</span>
              <h3 className="mt-3 font-semibold text-slate-900">{c.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{c.description}</p>
              <p className="mt-3 text-xs font-semibold text-orange-600">{countFor(c.id)} guides →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-blue-900">Most popular guides</h2>
            <p className="mt-1 text-slate-600">What most citizens look for.</p>
          </div>
          <Link href="/services" className="text-sm font-semibold text-orange-600 hover:underline">
            See all →
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-center text-2xl font-bold text-blue-900">How each guide helps you</h2>
          <div className="mt-8 grid gap-6 text-center sm:grid-cols-4">
            {[
              ["✅", "Check eligibility", "Know if you qualify before you start."],
              ["📂", "Gather documents", "Interactive checklist of what to carry."],
              ["🪜", "Follow the steps", "Numbered instructions from start to finish."],
              ["🔗", "Go official", "Direct links and helpline numbers."],
            ].map(([icon, t, d]) => (
              <div key={t}>
                <div className="text-3xl">{icon}</div>
                <h3 className="mt-2 font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-6xl px-4">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-900">
          <strong>⚠️ Beware of fraud:</strong> Government services never ask for your OTP, PIN or card details over a call.
          Apply only on official <code>.gov.in</code> / <code>.nic.in</code> websites, and avoid agents who ask for extra money.
        </div>
      </section>
    </>
  );
}
