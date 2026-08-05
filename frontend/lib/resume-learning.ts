import { prisma } from "@/lib/prisma";

export async function getResumeLesson(
  userId: string
) {
  const progress = await prisma.userProgress.findFirst({
    where: {
      userId,
    },

    orderBy: {
      lastOpenedAt: "desc",
    },

    include: {
      lesson: {
        select: {
          id: true,
          titleEn: true,
          unitId: true,
        },
      },
    },
  });

  return progress?.lesson ?? null;
}