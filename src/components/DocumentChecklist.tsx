"use client";

import { useEffect, useState } from "react";

export default function DocumentChecklist({ slug, documents }: { slug: string; documents: string[] }) {
  const key = `checklist:${slug}`;
  const [checked, setChecked] = useState<number[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setChecked(JSON.parse(saved) as number[]);
    } catch {
      /* ignore */
    }
  }, [key]);

  function toggle(i: number) {
    setChecked((prev) => {
      const next = prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i];
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  const done = checked.length;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm text-slate-600">
        <span>Tick documents as you gather them</span>
        <span className="font-semibold text-green-700">{done}/{documents.length} ready</span>
      </div>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full bg-green-600 transition-all" style={{ width: `${(done / documents.length) * 100}%` }} />
      </div>
      <ul className="space-y-2">
        {documents.map((d, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 hover:bg-slate-50">
              <input
                type="checkbox"
                checked={checked.includes(i)}
                onChange={() => toggle(i)}
                className="mt-1 h-4 w-4 accent-green-600"
              />
              <span className={checked.includes(i) ? "text-slate-400 line-through" : "text-slate-800"}>{d}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
