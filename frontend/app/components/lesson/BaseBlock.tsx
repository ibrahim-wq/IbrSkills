"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface BaseBlockProps {
  block: LessonContentBlock;
}

export default function BaseBlock({
  block,
}: BaseBlockProps) {
  const { language } = useLanguage();

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-2xl font-bold text-slate-900">
        {block.title[language]}
      </h3>

      <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-slate-700">
        {block.content[language]}
      </p>
    </section>
  );
}