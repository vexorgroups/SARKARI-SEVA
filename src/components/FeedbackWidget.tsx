"use client";

import { useEffect, useState } from "react";

type Stats = {
  yes: number;
  no: number;
  views: number;
  comments: { id: number; comment: string; createdAt: string }[];
};

export default function FeedbackWidget({ slug, initial }: { slug: string; initial: Stats }) {
  const [stats, setStats] = useState<Stats>(initial);
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    try {
      const v = localStorage.getItem(`voted:${slug}`);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (v) setStatus("done");
    } catch {
      /* ignore */
    }
  }, [slug]);

  async function submit() {
    if (helpful === null) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, helpful, comment }),
      });
      if (!res.ok) throw new Error("failed");
      setStats((await res.json()) as Stats);
      setStatus("done");
      setComment("");
      try {
        localStorage.setItem(`voted:${slug}`, "1");
      } catch {
        /* ignore */
      }
    } catch {
      setStatus("error");
    }
  }

  const total = stats.yes + stats.no;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-blue-900">Was this guide helpful?</h2>
      <p className="mt-1 text-sm text-slate-500">
        {total > 0 ? `${stats.yes} of ${total} readers found this helpful · ` : ""}
        {stats.views.toLocaleString("en-IN")} views
      </p>

      {status === "done" ? (
        <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm font-medium text-green-800">
          Thank you for your feedback! It helps us improve these guides.
        </p>
      ) : (
        <div className="mt-4 space-y-3">
          <div className="flex gap-3">
            <button
              onClick={() => setHelpful(true)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold ${helpful === true ? "border-green-600 bg-green-600 text-white" : "border-slate-300 hover:border-green-600"}`}
            >
              👍 Yes
            </button>
            <button
              onClick={() => setHelpful(false)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold ${helpful === false ? "border-red-600 bg-red-600 text-white" : "border-slate-300 hover:border-red-600"}`}
            >
              👎 No
            </button>
          </div>
          {helpful !== null && (
            <>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                maxLength={500}
                rows={3}
                placeholder={helpful ? "Any tip to share with others? (optional)" : "What was missing or outdated? (optional)"}
                className="w-full rounded-xl border border-slate-300 p-3 text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              />
              <button
                onClick={submit}
                disabled={status === "sending"}
                className="rounded-xl bg-orange-500 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Submit feedback"}
              </button>
              {status === "error" && <p className="text-sm text-red-600">Could not send feedback. Please try again.</p>}
            </>
          )}
        </div>
      )}

      {stats.comments.length > 0 && (
        <div className="mt-6 border-t border-slate-200 pt-4">
          <h3 className="text-sm font-semibold text-slate-700">Recent reader comments</h3>
          <ul className="mt-2 space-y-2">
            {stats.comments.map((c) => (
              <li key={c.id} className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                {c.comment}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
