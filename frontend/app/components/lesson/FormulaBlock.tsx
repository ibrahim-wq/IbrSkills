"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface FormulaBlockProps {
  block: LessonContentBlock;
}

export default function FormulaBlock({
  block,
}: FormulaBlockProps) {
  const { language } = useLanguage();

  return (
    <section
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      dir={language === "ur" ? "rtl" : "ltr"}
    >
      <h3 className="text-2xl font-bold text-slate-900">
        {block.title[language]}
      </h3>

      {block.content[language] && (
        <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-slate-700">
          {block.content[language]}
        </p>
      )}

      <div
        className="mt-6 overflow-x-auto rounded-2xl border border-blue-200 bg-blue-50 p-8 text-center"
        dir="ltr"
      >
        <div className="font-mono text-2xl font-semibold text-slate-900">
          {block.formula ?? ""}
        </div>
      </div>
    </section>
  );
}