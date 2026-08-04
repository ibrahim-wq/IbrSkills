import type { LessonContentBlock } from "@/types/contentBlock";
import { currentLanguage } from "@/lib/language";

interface BaseBlockProps {
  block: LessonContentBlock;
}

export default function BaseBlock({ block }: BaseBlockProps) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
      <h2 className="text-3xl font-bold text-lime-300">
        {block.title[currentLanguage]}
      </h2>

      <p className="mt-4 text-gray-300">
        {block.content[currentLanguage]}
      </p>
    </section>
  );
}