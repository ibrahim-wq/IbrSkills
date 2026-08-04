import type { LessonContentBlock } from "@/types/contentBlock";
import { currentLanguage } from "@/lib/language";

interface HeroBlockProps {
  block: LessonContentBlock;
}

export default function HeroBlock({
  block,
}: HeroBlockProps) {
  return (
    <section className="rounded-3xl bg-lime-500/10 border border-lime-500/20 p-8">
      <h1 className="text-5xl font-bold text-lime-300">
        {block.title[currentLanguage]}
      </h1>

      <p className="mt-6 text-xl text-gray-300">
        {block.content[currentLanguage]}
      </p>
    </section>
  );
}