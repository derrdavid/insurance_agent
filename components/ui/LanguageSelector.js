"use client";

import { useTranslation } from "@/context/LanguageContext";

const languages = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "de", label: "DE", flag: "🇩🇪" },
  { code: "es", label: "ES", flag: "🇪🇸" },
];

export default function LanguageSelector() {
  const { locale, changeLocale } = useTranslation();

  return (
    <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm rounded-lg p-1 border border-gray-200">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLocale(lang.code)}
          className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-all ${
            locale === lang.code
              ? "bg-primary-600 text-white shadow-sm"
              : "text-gray-600 hover:bg-gray-100"
          }`}
          title={lang.label}
        >
          <span className="mr-1">{lang.flag}</span>
          {lang.label}
        </button>
      ))}
    </div>
  );
}
