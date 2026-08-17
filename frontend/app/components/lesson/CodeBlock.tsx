"use client";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface CodeBlockProps {
  block: LessonContentBlock;
}

export default function CodeBlock({
  block,
}: CodeBlockProps) {
  const { language } = useLanguage();

  return (
    <section
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      dir={language === "ur" ? "rtl" : "ltr"}
    >
      <div className="border-b border-slate-200 px-6 py-4">
        <h3 className="text-2xl font-bold text-slate-900">
          {block.title[language]}
        </h3>

        {block.content[language] && (
          <p className="mt-2 whitespace-pre-wrap text-base leading-7 text-slate-700">
            {block.content[language]}
          </p>
        )}
      </div>

      <div className="bg-slate-950 p-6" dir="ltr">
        <pre className="overflow-x-auto rounded-xl bg-slate-900 p-5 text-sm leading-7 text-slate-100">
          <code>{block.code ?? ""}</code>
        </pre>
      </div>
    </section>
  );
}