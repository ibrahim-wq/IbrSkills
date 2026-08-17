import { prisma } from "@/lib/prisma";

export async function getSubjectProgress(userId: string) {
  const subjects = await prisma.subject.findMany({
    where: {
      isPublished: true,
    },
    include: {
      levels: {
        include: {
          units: {
            include: {
              lessons: {
                where: {
                  isPublished: true,
                },
                include: {
                  progress: {
                    where: {
                      userId,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  return subjects.map((subject) => {
    const lessons = subject.levels.flatMap((level) =>
      level.units.flatMap((unit) => unit.lessons)
    );

    const totalLessons = lessons.length;

    const completedLessons = lessons.filter(
      (lesson) =>
        lesson.progress.length > 0 &&
        lesson.progress[0].completed
    ).length;

    const earnedXP = lessons.reduce((total, lesson) => {
      if (
        lesson.progress.length > 0 &&
        lesson.progress[0].completed
      ) {
        return total + lesson.xpReward;
      }

      return total;
    }, 0);

    const percentage =
      totalLessons === 0
        ? 0
        : Math.round((completedLessons / totalLessons) * 100);

    return {
      id: subject.id,
      slug: subject.slug,
      nameEn: subject.nameEn,
      nameUr: subject.nameUr,
      icon: subject.icon,
      color: subject.color,
      totalLessons,
      completedLessons,
      percentage,
      earnedXP,
    };
  });
}
