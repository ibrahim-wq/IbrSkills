import type { LessonContentBlock } from "@/types/contentBlock";
import { blockRegistry } from "./blockRegistry";

interface LessonRendererProps {
  blocks: LessonContentBlock[];
}

export default function LessonRenderer({
  blocks,
}: LessonRendererProps) {
  return (
    <div className="space-y-8">
      {blocks.map((block) => {
        const BlockComponent = blockRegistry[block.type];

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