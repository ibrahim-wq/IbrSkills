import { prisma } from "@/lib/prisma";

/**
 * =========================================================
 * FIND CURRENT LESSON
 * =========================================================
 *
 * lessonSlug = lesson URL slug
 * unitRef    = unit slug OR unit ID
 *
 * Supports both:
 *
 * /courses/mathematics/beginner/numbers/what-are-numbers
 *
 * and internal database IDs.
 */
async function getCurrentLesson(
  lessonSlug: string,
  unitRef?: string
) {
  return prisma.lesson.findFirst({
    where: {
      slug: lessonSlug,

      ...(unitRef
        ? {
          unit: {
            OR: [
              {
                slug: unitRef,
              },
              {
                id: unitRef,
              },
            ],
          },
        }
        : {}),
    },

    select: {
      id: true,
      slug: true,
      titleEn: true,
      titleUr: true,
      order: true,
      unitId: true,
      isPublished: true,
    },
  });
}

/**
 * =========================================================
 * GET PREVIOUS LESSON
 * =========================================================
 */
export async function getPreviousLesson(
  lessonSlug: string,
  unitRef?: string
) {
  const currentLesson = await getCurrentLesson(
    lessonSlug,
    unitRef
  );

  if (!currentLesson) {
    return null;
  }

  return prisma.lesson.findFirst({
    where: {
      unitId: currentLesson.unitId,
      isPublished: true,
      order: {
        lt: currentLesson.order,
      },
    },

    orderBy: {
      order: "desc",
    },

    select: {
      id: true,
      slug: true,
      titleEn: true,
      titleUr: true,
      order: true,
    },
  });
}

/**
 * =========================================================
 * GET NEXT LESSON
 * =========================================================
 */
export async function getNextLesson(
  lessonSlug: string,
  unitRef?: string
) {
  const currentLesson = await getCurrentLesson(
    lessonSlug,
    unitRef
  );

  if (!currentLesson) {
    return null;
  }

  return prisma.lesson.findFirst({
    where: {
      unitId: currentLesson.unitId,
      isPublished: true,
      order: {
        gt: currentLesson.order,
      },
    },

    orderBy: {
      order: "asc",
    },

    select: {
      id: true,
      slug: true,
      titleEn: true,
      titleUr: true,
      order: true,
    },
  });
}

/**
 * =========================================================
 * GET ALL LESSONS IN CURRENT UNIT
 * =========================================================
 *
 * unitRef = unit slug OR unit ID
 * levelRef = optional level slug OR level ID
 */
export async function getUnitLessons(
  unitRef: string,
  levelRef?: string
) {
  return prisma.lesson.findMany({
    where: {
      isPublished: true,

      unit: {
        OR: [
          {
            slug: unitRef,
          },
          {
            id: unitRef,
          },
        ],

        ...(levelRef
          ? {
            level: {
              OR: [
                {
                  slug: levelRef,
                },
                {
                  id: levelRef,
                },
              ],
            },
          }
          : {}),
      },
    },

    orderBy: {
      order: "asc",
    },

    select: {
      id: true,
      slug: true,
      titleEn: true,
      titleUr: true,
      order: true,
      estimatedMinutes: true,
      xpReward: true,
    },
  });
}