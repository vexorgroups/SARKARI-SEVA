"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";

export type LangCode = "en" | "hi" | "te" | "kn" | "ta" | "ml";

export const LANGUAGES: { code: LangCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ta", label: "தமிழ்" },
  { code: "ml", label: "മലയാളം" },
];

const STORAGE_KEY = "sarkari_seva_lang";

type LanguageContextType = {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
});

function isValidLang(value: string | null): value is LangCode {
  return (
    value === "en" ||
    value === "hi" ||
    value === "te" ||
    value === "kn" ||
    value === "ta" ||
    value === "ml"
  );
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLang(saved)) {
        setLangState(saved);
      }
    } catch {
      // Ignore storage access restrictions
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isValidLang(event.newValue)) {
        setLangState(event.newValue);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setLang = useCallback((nextLang: LangCode) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
