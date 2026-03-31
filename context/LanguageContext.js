"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import en from "@/lib/dictionaries/en.json";
import de from "@/lib/dictionaries/de.json";
import es from "@/lib/dictionaries/es.json";

const dictionaries = { en, de, es };

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("ainsurance_locale");
    if (saved && dictionaries[saved]) {
      setLocale(saved);
    }
  }, []);

  const changeLocale = useCallback((newLocale) => {
    if (dictionaries[newLocale]) {
      setLocale(newLocale);
      localStorage.setItem("ainsurance_locale", newLocale);
    }
  }, []);

  const t = useCallback(
    (key) => {
      return dictionaries[locale]?.[key] || dictionaries.en?.[key] || key;
    },
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, changeLocale, t, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useTranslation must be used within a LanguageProvider");
  }
  return context;
}
