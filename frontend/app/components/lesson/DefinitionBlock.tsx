"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface DefinitionBlockProps {
  block: LessonContentBlock;
}

export default function DefinitionBlock({
  block,
}: DefinitionBlockProps) {
  const { language } = useLanguage();

  return (
    <section className="rounded-2xl border border-blue-200 bg-blue-50 p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
        Definition
      </p>

      <h3 className="mt-2 text-2xl font-bold text-blue-950">
        {block.title[language]}
      </h3>

      <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-slate-700">
        {block.content[language]}
      </p>
    </section>
  );
}