import { lessons } from "@/data/lessons";

export function getLessonIndex(
  lessonId: string
) {
  return lessons.findIndex(
    (lesson) => lesson.id === lessonId
  );
}

export function getPreviousLesson(
  lessonId: string
) {
  const index = getLessonIndex(lessonId);

  if (index <= 0) return null;

  return lessons[index - 1];
}

export function getNextLesson(
  lessonId: string
) {
  const index = getLessonIndex(lessonId);

  if (index === -1) return null;

  if (index >= lessons.length - 1) return null;

  return lessons[index + 1];
}