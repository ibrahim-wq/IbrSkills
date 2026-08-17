"use client";

import type { LessonContentBlock } from "@/types/contentBlock";
import { blockRegistry } from "./blockRegistry";

type PrismaContentBlock = {
  id: string;
  lessonId: string;
  type: string;
  titleEn: string;
  titleUr: string;
  contentEn: string;
  contentUr: string;
  imageUrl: string | null;
  videoUrl: string | null;
  code: string | null;
  formula: string | null;
  tableData: unknown | null;
};

interface LessonRendererProps {
  blocks: LessonContentBlock[] | PrismaContentBlock[];
}

function normalizeBlock(
  block: LessonContentBlock | PrismaContentBlock
): LessonContentBlock {
  if ("title" in block && "content" in block) {
    return block;
  }

  return {
    id: block.id,
    lessonId: block.lessonId,

    type: block.type.toLowerCase() as LessonContentBlock["type"],

    title: {
      en: block.titleEn,
      ur: block.titleUr,
    },

    content: {
      en: block.contentEn,
      ur: block.contentUr,
    },

    imageUrl: block.imageUrl,
    videoUrl: block.videoUrl,
    code: block.code,
    formula: block.formula,
    tableData: block.tableData,
  };
}

export default function LessonRenderer({
  blocks,
}: LessonRendererProps) {
  const normalizedBlocks = blocks.map(normalizeBlock);

  return (
    <div className="space-y-8">
      {normalizedBlocks.map((block) => {
        const BlockComponent =
          blockRegistry[
          block.type as keyof typeof blockRegistry
          ];

        if (!BlockComponent) {
          return null;
        }

        return (
          <BlockComponent
            key={block.id}
            block={block}
          />
        );
      })}
    </div>
  );
}