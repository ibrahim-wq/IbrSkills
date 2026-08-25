import { prisma } from "@/lib/prisma";

export type ResumeLesson = {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;

  unit: {
    slug: string;

    level: {
      slug: string;

      subject: {
        slug: string;
      };
    };
  };
};

export async function getResumeLesson(
  userId: string
): Promise<ResumeLesson | null> {
  const lessons = await prisma.lesson.findMany({
    where: {
      isPublished: true,

      unit: {
        level: {
          subject: {
            isPublished: true,
          },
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

    select: {
      id: true,
      slug: true,
      titleEn: true,
      titleUr: true,

      unit: {
        select: {
          slug: true,

          level: {
            select: {
              slug: true,

              subject: {
                select: {
                  slug: true,
                },
              },
            },
          },
        },
      },

      progress: {
        where: {
          userId,
        },

        select: {
          completed: true,
        },
      },
    },
  });

  if (lessons.length === 0) {
    return null;
  }

  for (
    let index = 0;
    index < lessons.length;
    index++
  ) {
    const lesson = lessons[index];

    const progress =
      lesson.progress[0] ?? null;

    /*
     * Already completed.
     */
    if (progress?.completed === true) {
      continue;
    }

    /*
     * First lesson is accessible.
     */
    if (index === 0) {
      return {
        id: lesson.id,
        slug: lesson.slug,
        titleEn: lesson.titleEn,
        titleUr: lesson.titleUr,
        unit: lesson.unit,
      };
    }

    /*
     * Every following lesson requires
     * the previous lesson to be completed.
     */
    const previousLesson =
      lessons[index - 1];

    const previousProgress =
      previousLesson.progress[0] ?? null;

    if (previousProgress?.completed === true) {
      return {
        id: lesson.id,
        slug: lesson.slug,
        titleEn: lesson.titleEn,
        titleUr: lesson.titleUr,
        unit: lesson.unit,
      };
    }
  }

  /*
   * All published lessons are complete.
   */
  return null;
}
