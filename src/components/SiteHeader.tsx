"use client";

import Link from "next/link";
import { LANGUAGES, LangCode, useLanguage } from "@/context/LanguageContext";

export default function SiteHeader() {
  const { lang, setLang } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-1.5">
        <div className="flex-1 bg-orange-500" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-green-600" />
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo.png.png"
            alt="Sarkari Seva Guide"
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="leading-tight">
            <span className="block text-lg font-bold text-blue-900">Sarkari Seva Guide</span>
            <span className="block text-[11px] text-slate-500">Step-by-step help for government services</span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium text-slate-700 sm:gap-3">
          <Link href="/" className="rounded-lg px-3 py-2 hover:bg-slate-100">Home</Link>
          <Link href="/services" className="rounded-lg px-3 py-2 hover:bg-slate-100">All Services</Link>
          <Link href="/helplines" className="hidden rounded-lg px-3 py-2 hover:bg-slate-100 sm:block">Helplines</Link>

          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as LangCode)}
            aria-label="Select Language"
            className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-sm font-medium text-blue-900 hover:bg-slate-100 focus:outline-none"
          >
            {LANGUAGES.map((item) => (
              <option key={item.code} value={item.code}>
                {item.label}
              </option>
            ))}
          </select>
        </nav>
      </div>
    </header>
  );
}
