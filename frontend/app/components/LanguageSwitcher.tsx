"use client";

import { useLanguage } from "@/app/LanguageProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
      <button
        type="button"
        onClick={() => setLanguage("en")}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${language === "en"
            ? "bg-blue-600 text-white"
            : "text-slate-700 hover:bg-slate-100"
          }`}
      >
        English
      </button>

      <button
        type="button"
        onClick={() => setLanguage("ur")}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${language === "ur"
            ? "bg-blue-600 text-white"
            : "text-slate-700 hover:bg-slate-100"
          }`}
      >
        اردو
      </button>
    </div>
  );
}