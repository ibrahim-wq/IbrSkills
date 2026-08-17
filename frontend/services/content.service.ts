import { prisma } from "@/lib/prisma";

export async function getLessonContent(
  lessonSlug: string
) {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: lessonSlug,
      isPublished: true,
    },
    select: {
      id: true,
    },
  });

  if (!lesson) {
    return [];
  }

  return prisma.contentBlock.findMany({
    where: {
      lessonId: lesson.id,
      isPublished: true,
    },
    orderBy: {
      order: "asc",
    },
  });
}