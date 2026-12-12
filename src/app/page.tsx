import type { Metadata } from "next";
import Link from "next/link";
import HeroSearch from "@/components/HeroSearch";
import ServiceCard from "@/components/ServiceCard";
import { categories, services, summaries } from "@/data";

export const metadata: Metadata = {
  title: "Sarkari Seva Guide – Indian Government Services",
  description: "Find clear, step-by-step guides for Aadhaar, PAN, passport, certificates, welfare schemes, driving licences and other Indian government services.",
};

export default function HomePage() {
  const popularServices = services
    .filter((service) => service.popular)
    .slice(0, 6)
    .map((service) => summaries.find((item) => item.slug === service.slug))
    .filter((service) => service !== undefined);

  return (
    <>
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 px-4 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">Your guide to public services</p>
          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl">Government services, made simple.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Find clear application steps, required documents, fees and official portals for everyday Indian government services.
          </p>
          <div className="mt-8"><HeroSearch services={summaries} /></div>
          <p className="mt-4 text-sm text-blue-200">Search Aadhaar, PAN, passport, voter ID, certificates and more.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-blue-950">Browse by category</h2>
            <p className="mt-2 text-slate-600">Choose the type of service you need.</p>
          </div>
          <Link href="/services" className="text-sm font-semibold text-orange-600 hover:underline">View all services →</Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.id} href={`/services?category=${category.id}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md">
              <span className="text-3xl" aria-hidden="true">{category.icon}</span>
              <h3 className="mt-3 font-semibold text-blue-950">{category.name}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-blue-950">Popular service guides</h2>
              <p className="mt-2 text-slate-600">Start with some of the most-used citizen services.</p>
            </div>
            <Link href="/services" className="text-sm font-semibold text-orange-600 hover:underline">Explore every guide →</Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl bg-blue-950 px-6 py-8 text-center text-white sm:px-10">
          <h2 className="text-2xl font-bold">Need an official helpline or portal?</h2>
          <p className="mx-auto mt-2 max-w-2xl text-blue-100">Find government website links and useful contact numbers in one directory.</p>
          <Link href="/helplines" className="mt-5 inline-flex rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600">View helplines & official portals</Link>
        </div>
      </section>
    </>
  );
}
