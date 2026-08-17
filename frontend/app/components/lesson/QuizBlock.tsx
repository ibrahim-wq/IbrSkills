"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface QuizBlockProps {
  block: LessonContentBlock;
}

export default function QuizBlock({
  block,
}: QuizBlockProps) {
  const { language } = useLanguage();

  return (
    <section className="rounded-2xl border border-purple-200 bg-purple-50 p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wider text-purple-600">
        Quiz
      </p>

      <h3 className="mt-1 text-2xl font-bold text-purple-950">
        {block.title[language]}
      </h3>

      <div className="mt-4 rounded-xl bg-white p-5 shadow-sm">
        <p className="whitespace-pre-wrap leading-8 text-slate-700">
          {block.content[language]}
        </p>
      </div>
    </section>
  );
}