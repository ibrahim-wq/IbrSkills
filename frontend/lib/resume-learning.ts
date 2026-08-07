import { prisma } from "@/lib/prisma";

export async function getResumeLesson(userId: string) {
  const progress = await prisma.userProgress.findFirst({
    where: {
      userId,
    },
    orderBy: {
      lastOpenedAt: "desc",
    },
    include: {
      lesson: {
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
      },
    },
  });

  if (!progress) {
    return null;
  }

  // If lesson is not completed, resume it.
  if (!progress.completed) {
    return progress.lesson;
  }

  // Otherwise, find the next lesson.
  const lessons = progress.lesson.unit.lessons;

  const currentIndex = lessons.findIndex(
    (lesson) => lesson.id === progress.lesson.id
  );

  const nextLesson = lessons[currentIndex + 1];

  if (nextLesson) {
    return nextLesson;
  }

  // No next lesson (course finished).
  return progress.lesson;
}