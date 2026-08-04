import type { LessonContentBlock } from "@/types/contentBlock";
import { currentLanguage } from "@/lib/language";

interface SummaryBlockProps {
  block: LessonContentBlock;
}

export default function SummaryBlock({
  block,
}: SummaryBlockProps) {
  return (
    <section className="rounded-2xl border border-green-500/20 bg-green-500/10 p-6">
      <h2 className="text-3xl font-bold text-green-300">
        {block.title[currentLanguage]}
      </h2>

      <p className="mt-4 text-gray-300">
        {block.content[currentLanguage]}
      </p>
    </section>
  );
}