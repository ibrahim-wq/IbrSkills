import { lessons } from "@/data/lessons";

export function getLessonById(
  lessonId: string
) {
  return lessons.find(
    (lesson) => lesson.id === lessonId
  );
}

export function getLessonsByUnit(
  unitId: string
) {
  return lessons.filter(
    (lesson) => lesson.unitId === unitId
  );
}