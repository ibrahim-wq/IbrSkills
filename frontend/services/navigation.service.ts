import { prisma } from "@/lib/prisma";

/**
 * =========================================================
 * FIND CURRENT LESSON
 * =========================================================
 *
 * lessonSlug = URL lesson slug
 * unitSlug   = URL unit slug
 *
 * Example:
 *
 * /courses/mathematics/stage-1/numbers/number-names
 *
 * lessonSlug = "number-names"
 * unitSlug   = "numbers"
 */
async function getCurrentLesson(
  lessonSlug: string,
  unitSlug?: string
) {
  return prisma.lesson.findFirst({
    where: {
      slug: lessonSlug,

      ...(unitSlug
        ? {
          unit: {
            slug: unitSlug,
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
  unitSlug?: string
) {
  const currentLesson = await getCurrentLesson(
    lessonSlug,
    unitSlug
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
  unitSlug?: string
) {
  const currentLesson = await getCurrentLesson(
    lessonSlug,
    unitSlug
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
 */
export async function getUnitLessons(
  unitSlug: string,
  levelId?: string
) {
  return prisma.lesson.findMany({
    where: {
      isPublished: true,

      unit: {
        slug: unitSlug,

        ...(levelId
          ? {
            levelId,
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