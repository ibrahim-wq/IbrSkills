import type { LessonContentBlock } from "@/types/contentBlock";
import { currentLanguage } from "@/lib/language";

interface ExampleBlockProps {
  block: LessonContentBlock;
}

export default function ExampleBlock({
  block,
}: ExampleBlockProps) {
  return (
    <section className="rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-6">
      <h2 className="text-3xl font-bold text-yellow-300">
        {block.title[currentLanguage]}
      </h2>

      <p className="mt-4 text-gray-300">
        {block.content[currentLanguage]}
      </p>
    </section>
  );
}