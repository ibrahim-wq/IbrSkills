"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface ExampleBlockProps {
  block: LessonContentBlock;
}

export default function ExampleBlock({
  block,
}: ExampleBlockProps) {
  const { language } = useLanguage();

  return (
    <section className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm">
      <h3 className="text-2xl font-bold text-green-900">
        {block.title[language]}
      </h3>

      <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-slate-700">
        {block.content[language]}
      </p>
    </section>
  );
}