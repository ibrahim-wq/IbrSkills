"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface HeroBlockProps {
  block: LessonContentBlock;
}

export default function HeroBlock({
  block,
}: HeroBlockProps) {
  const { language } = useLanguage();

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-bold text-slate-900">
        {block.title[language]}
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-700">
        {block.content[language]}
      </p>
    </section>
  );
}
