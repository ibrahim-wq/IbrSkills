import { prisma } from "@/lib/prisma";

export async function getResumeLesson(userId: string) {
  /*
   * =========================================================
   * 1. FIND THE MOST RECENTLY OPENED INCOMPLETE LESSON
   * =========================================================
   *
   * If the student is currently in the middle of a lesson,
   * resume that lesson first.
   */

  const latestIncompleteProgress =
    await prisma.userProgress.findFirst({
      where: {
        userId,

        completed: false,

        lesson: {
          isPublished: true,
        },
      },

      orderBy: [
        {
          lastOpenedAt: "desc",
        },
        {
          updatedAt: "desc",
        },
      ],

      include: {
        lesson: {
          include: {
            unit: {
              include: {
                level: true,
              },
            },
          },
        },
      },
    });

  if (latestIncompleteProgress) {
    return latestIncompleteProgress.lesson;
  }

  /*
   * =========================================================
   * 2. FIND THE FIRST INCOMPLETE PUBLISHED LESSON
   * =========================================================
   *
   * This handles:
   *
   * - New students
   * - Students who completed lessons out of order
   * - Students whose most recent lesson is already completed
   */

  const firstIncompleteLesson =
    await prisma.lesson.findFirst({
      where: {
        isPublished: true,

        progress: {
          none: {
            userId,
            completed: true,
          },
        },
      },

      orderBy: [
        {
          unit: {
            level: {
              order: "asc",
            },
          },
        },
        {
          unit: {
            order: "asc",
          },
        },
        {
          order: "asc",
        },
      ],

      include: {
        unit: {
          include: {
            level: true,
          },
        },
      },
    });

  /*
   * =========================================================
   * 3. ALL AVAILABLE LESSONS ARE COMPLETE
   * =========================================================
   *
   * Returning null allows the dashboard to show its
   * "Course Complete / Explore More" state.
   */

  return firstIncompleteLesson;
}