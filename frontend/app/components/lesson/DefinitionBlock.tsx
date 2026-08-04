import type { LessonContentBlock } from "@/types/contentBlock";
import { currentLanguage } from "@/lib/language";

interface DefinitionBlockProps {
  block: LessonContentBlock;
}

export default function DefinitionBlock({
  block,
}: DefinitionBlockProps) {
  return (
    <section className="rounded-2xl border border-blue-500/20 bg-blue-500/10 p-6">
      <h2 className="text-3xl font-bold text-blue-300">
        {block.title[currentLanguage]}
      </h2>

      <p className="mt-4 text-gray-300">
        {block.content[currentLanguage]}
      </p>
    </section>
  );
}