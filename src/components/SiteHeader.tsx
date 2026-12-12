"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { LANGUAGES, LangCode, useLanguage } from "@/context/LanguageContext";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

export default function SiteHeader() {
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,hi,te,kn,ta,ml",
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const handleLanguageSelect = (
    e: React.MouseEvent<HTMLButtonElement>,
    newLang: LangCode
  ) => {
    e.preventDefault();
    e.stopPropagation();

    setLang(newLang);

    try {
      window.localStorage.setItem("sarkari_seva_lang", newLang);
    } catch {
      // Ignore storage access restrictions
    }

    document.cookie = `googtrans=/en/${newLang}; path=/`;

    const googleCombo = document.querySelector(
      ".goog-te-combo"
    ) as HTMLSelectElement | null;
    if (googleCombo) {
      googleCombo.value = newLang;
      googleCombo.dispatchEvent(new Event("change"));
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      {/* Hidden Google Translate container */}
      <div id="google_translate_element" className="hidden" />
      <div className="flex h-1.5">
        <div className="flex-1 bg-orange-500" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-green-600" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/logo.png.png"
            alt="Sarkari Seva Guide"
            className="h-9 w-9 rounded-lg object-contain"
          />
          <span className="leading-tight">
            <span className="block text-lg font-bold text-blue-900">
              Sarkari Seva Guide
            </span>
            <span className="block text-[11px] text-slate-500">
              Step-by-step help for government services
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 text-sm font-medium text-slate-700 sm:gap-3">
          <Link href="/" className="rounded-lg px-3 py-2 hover:bg-slate-100">
            Home
          </Link>
          <Link
            href="/services"
            className="rounded-lg px-3 py-2 hover:bg-slate-100"
          >
            All Services
          </Link>
          <Link
            href="/helplines"
            className="hidden rounded-lg px-3 py-2 hover:bg-slate-100 sm:block"
          >
            Helplines
          </Link>
        </nav>

        <div
          role="group"
          aria-label="Select Language"
          className="flex flex-wrap items-center gap-1.5"
        >
          {LANGUAGES.map((item) => {
            const isSelected = lang === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={(e) => handleLanguageSelect(e, item.code)}
                aria-pressed={isSelected}
                className={
                  isSelected
                    ? "rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white shadow-sm"
                    : "rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-blue-900 hover:bg-slate-100"
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
