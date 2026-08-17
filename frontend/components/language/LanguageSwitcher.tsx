"use client";

import { useLanguage } from "@/app/LanguageProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="relative">
      <label
        htmlFor="language-switcher"
        className="sr-only"
      >
        Language
      </label>

      <select
        id="language-switcher"
        value={language}
        onChange={(event) =>
          setLanguage(event.target.value as "en" | "ur")
        }
        className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-white outline-none transition hover:border-lime-400 focus:border-lime-400"
      >
        <option value="en">English</option>
        <option value="ur">Urdu</option>
      </select>
    </div>
  );
}