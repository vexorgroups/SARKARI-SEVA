"use client";

import React, { createContext, useContext, useState } from "react";
import { LangCode } from "@/lib/translations";

type LanguageContextType = {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LangCode>("en");

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
