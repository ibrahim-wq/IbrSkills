"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface HomeworkBlockProps {
  block: LessonContentBlock;
}

export default function HomeworkBlock({
  block,
}: HomeworkBlockProps) {
  const { language } = useLanguage();

  return (
    <section className="rounded-2xl border border-orange-200 bg-orange-50 p-6">
      <div className="mb-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">
          Homework
        </p>

        <h3 className="mt-1 text-2xl font-bold text-slate-900">
          {block.title[language]}
        </h3>
      </div>

      <div className="rounded-xl bg-white p-5 shadow-sm">
        <p className="whitespace-pre-wrap leading-8 text-slate-700">
          {block.content[language]}
        </p>
      </div>
    </section>
  );
}