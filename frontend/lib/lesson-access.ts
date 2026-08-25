import { prisma } from "@/lib/prisma";

export async function canAccessLesson(
  userId: string,
  lessonId: string
) {
  console.log("");
  console.log("======================================");
  console.log("LESSON ACCESS DIAGNOSTIC");
  console.log("======================================");
  console.log("USER ID:", userId);
  console.log("REQUESTED LESSON ID:", lessonId);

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
            select: {
              id: true,
              titleEn: true,
              slug: true,
              order: true,
              isPublished: true,
            },
          },
        },
      },
    },
  });

  if (!lesson) {
    console.log("RESULT: LESSON NOT FOUND");
    console.log("======================================");
    console.log("");

    return false;
  }

  if (!lesson.isPublished) {
    console.log("RESULT: LESSON NOT PUBLISHED");
    console.log("======================================");
    console.log("");

    return false;
  }

  const lessons = lesson.unit.lessons;

  console.log("");
  console.log("PUBLISHED LESSONS IN UNIT:");

  console.table(lessons);

  const lessonIndex = lessons.findIndex(
    (l) => l.id === lessonId
  );

  console.log("");
  console.log("CURRENT LESSON INDEX:", lessonIndex);

  // Safety check
  if (lessonIndex === -1) {
    console.log(
      "RESULT: LESSON NOT FOUND IN PUBLISHED UNIT LESSON LIST"
    );

    console.log("======================================");
    console.log("");

    return false;
  }

  // First published lesson is always unlocked
  if (lessonIndex === 0) {
    console.log(
      "RESULT: FIRST LESSON - ACCESS GRANTED"
    );

    console.log("======================================");
    console.log("");

    return true;
  }

  const previousLesson =
    lessons[lessonIndex - 1];

  console.log("");
  console.log("PREVIOUS LESSON:");

  console.table([
    {
      id: previousLesson.id,
      titleEn: previousLesson.titleEn,
      slug: previousLesson.slug,
      order: previousLesson.order,
    },
  ]);

  const previousProgress =
    await prisma.userProgress.findUnique({
      where: {
        userId_lessonId: {
          userId,
          lessonId: previousLesson.id,
        },
      },
      select: {
        id: true,
        userId: true,
        lessonId: true,
        completed: true,
        percentage: true,
        timeSpent: true,
        completedAt: true,
        lastOpenedAt: true,
      },
    });

  console.log("");
  console.log("PREVIOUS LESSON PROGRESS:");

  console.log(previousProgress);

  console.log("");
  console.log(
    "PREVIOUS COMPLETED:",
    previousProgress?.completed
  );

  const accessGranted =
    previousProgress?.completed === true;

  console.log("");
  console.log(
    "FINAL ACCESS RESULT:",
    accessGranted
      ? "ACCESS GRANTED"
      : "ACCESS DENIED"
  );

  console.log("======================================");
  console.log("");

  return accessGranted;
}