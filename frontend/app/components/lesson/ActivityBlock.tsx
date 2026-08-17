"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface ActivityBlockProps {
  block: LessonContentBlock;
}

export default function ActivityBlock({
  block,
}: ActivityBlockProps) {
  const { language } = useLanguage();

  return (
    <section className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
      <div className="mb-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Activity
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