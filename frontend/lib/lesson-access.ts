import { prisma } from "@/lib/prisma";

export async function canAccessLesson(
  userId: string,
  lessonId: string
) {
  const lesson = await prisma.lesson.findUnique({
    where: {
      id: lessonId,
    },
    include: {
      unit: {
        include: {
          lessons: {
            where: {
              isPublished: true,
            },
            orderBy: {
              order: "asc",
            },
          },
        },
      },
    },
  });

  if (!lesson || !lesson.isPublished) {
    return false;
  }

  const lessons = lesson.unit.lessons;

  const lessonIndex = lessons.findIndex(
    (l) => l.id === lessonId
  );

  // Lesson must exist in the published lesson list
  if (lessonIndex === -1) {
    return false;
  }

  // First published lesson in the unit is unlocked
  if (lessonIndex === 0) {
    return true;
  }

  const previousLesson = lessons[lessonIndex - 1];

  const previousProgress =
    await prisma.userProgress.findUnique({
      where: {
        userId_lessonId: {
          userId,
          lessonId: previousLesson.id,
        },
      },
    });

  return previousProgress?.completed === true;
}