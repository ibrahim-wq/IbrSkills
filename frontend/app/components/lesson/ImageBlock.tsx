"use client";

import Image from "next/image";

import { useLanguage } from "@/app/LanguageProvider";
import type { LessonContentBlock } from "@/types/contentBlock";

interface ImageBlockProps {
  block: LessonContentBlock;
}

export default function ImageBlock({
  block,
}: ImageBlockProps) {
  const { language } = useLanguage();

  const title = block.title[language];
  const imageSource =
    block.imageUrl ?? block.content[language];

  if (!imageSource) {
    return null;
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <div className="mt-5 overflow-hidden rounded-xl bg-slate-100">
        <Image
          src={imageSource}
          alt={title}
          width={1200}
          height={675}
          className="h-auto w-full object-contain"
        />
      </div>

      {block.content[language] && (
        <p className="mt-4 whitespace-pre-wrap text-base leading-8 text-slate-700">
          {block.content[language]}
        </p>
      )}
    </section>
  );
}
