
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DocumentChecklist from "@/components/DocumentChecklist";
import FeedbackWidget from "@/components/FeedbackWidget";
import {
  categoryById,
  getService,
  services,
  toSummary,
} from "@/data";
import {
  getFeedbackStats,
  recordView,
} from "@/lib/feedback";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  return {
    title: service.name,
    description: service.summary,
  };
}

export default async function ServicePage({
  params,
}: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const category = categoryById(service.category);

  if (!category) {
    notFound();
  }

  let stats = {
    yes: 0,
    no: 0,
    views: 0,
    comments: [] as {
      id: number;
      comment: string;
      createdAt: string;
    }[],
  };

  try {
    await recordView(slug);
    stats = await getFeedbackStats(slug);
  } catch {
    // Database issues must not break the service guide.
  }

  const related = services
    .filter(
      (s) =>
        s.category === service.category &&
        s.slug !== service.slug,
    )
    .slice(0, 3)
    .map(toSummary);

  const facts = [
    { label: "Fee", value: service.fee, icon: "₹" },
    { label: "Time", value: service.time, icon: "⏱" },
    { label: "Mode", value: service.mode, icon: "🌐" },
    {
      label: "Department",
      value: service.department,
      icon: "🏛",
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-950 to-blue-800 px-4 py-10 text-white">
        <div className="mx-auto max-w-6xl">
          <nav className="text-sm text-blue-200">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            {" / "}
            <Link
              href={`/services?category=${category.id}`}
              className="hover:underline"
            >
              {category.name}
            </Link>
          </nav>

          <div className="mt-4 flex items-start gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/10 text-4xl">
              {service.icon}
            </span>

            <div>
              <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                {service.name}
              </h1>

              <p className="mt-2 max-w-3xl text-blue-100">
                {service.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={service.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-orange-500 px-5 py-2.5 font-semibold text-white shadow hover:bg-orange-600"
                >
                  Go to official website ↗
                </a>

                {service.helpline && (
                  <span className="rounded-xl bg-white/10 px-4 py-2.5 text-sm">
                    📞 Helpline:{" "}
                    <strong>{service.helpline}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-8">
          <div className="grid gap-3 sm:grid-cols-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {fact.icon} {fact.label}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-900">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-blue-900">
              ✅ Who can apply?
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-700">
              {service.eligibility.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-blue-900">
              📂 Documents required
            </h2>
            <div className="mt-3">
              <DocumentChecklist
                slug={service.slug}
                documents={service.documents}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-blue-900">
              🪜 Step-by-step: how to apply
            </h2>

            <ol className="mt-5 space-y-5">
              {service.steps.map((step, index) => (
                <li key={index} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange-500 font-bold text-white">
                    {index + 1}
                  </span>

                  <div className="border-l-2 border-orange-100 pl-4">
                    <h3 className="font-semibold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-slate-700">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-2xl border border-green-200 bg-green-50 p-6">
            <h2 className="text-xl font-bold text-green-900">
              💡 Useful tips
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-green-900">
              {service.tips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-blue-900">
              ❓ Frequently asked questions
            </h2>

            <div className="mt-3 divide-y divide-slate-200">
              {service.faqs.map((faq, index) => (
                <details key={index} className="group py-3">
                  <summary className="cursor-pointer list-none font-semibold text-slate-900 marker:hidden">
                    <span className="mr-2 text-orange-500 group-open:hidden">
                      ＋
                    </span>
                    <span className="mr-2 hidden text-orange-500 group-open:inline">
                      －
                    </span>
                    {faq.q}
                  </summary>

                  <p className="mt-2 pl-6 text-slate-700">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          <FeedbackWidget
            slug={service.slug}
            initial={stats}
          />
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="font-bold text-blue-900">
              Official source
            </h2>

            <p className="mt-1 break-all text-sm text-slate-600">
              {service.officialUrl}
            </p>

            <a
              href={service.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded-lg bg-blue-900 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-800"
            >
              Open portal ↗
            </a>

            <p className="mt-4 rounded-lg bg-amber-50 p-3 text-xs text-amber-900">
              Fees and procedures change often. Confirm the
              latest details on the official portal before paying.
            </p>

            {related.length > 0 && (
              <>
                <h3 className="mt-6 font-bold text-blue-900">
                  Related guides
                </h3>

                <ul className="mt-2 space-y-2 text-sm">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="flex items-center gap-2 rounded-lg p-2 hover:bg-orange-50"
                      >
                        <span className="text-lg">
                          {item.icon}
                        </span>
                        <span className="font-medium text-slate-800">
                          {item.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
