"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface SummaryBlockProps {
  block: LessonContentBlock;
}

export default function SummaryBlock({
  block,
}: SummaryBlockProps) {
  const { language } = useLanguage();

  return (
    <section className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
        Summary
      </p>

      <h3 className="mt-1 text-2xl font-bold text-indigo-950">
        {block.title[language]}
      </h3>

      <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-slate-700">
        {block.content[language]}
      </p>
    </section>
  );
}