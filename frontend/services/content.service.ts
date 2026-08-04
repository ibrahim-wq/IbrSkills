import { lessonContent } from "@/data/lessonContent";

export function getLessonContent(
  lessonId: string
) {
  return lessonContent.filter(
    (block) => block.lessonId === lessonId
  );
}