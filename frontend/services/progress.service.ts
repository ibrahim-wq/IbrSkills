import { progress } from "@/data/progress";

export function getProgress(
  lessonId: string
) {
  return progress.find(
    (item) => item.lessonId === lessonId
  );
}