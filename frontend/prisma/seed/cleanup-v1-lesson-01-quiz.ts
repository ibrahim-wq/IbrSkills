import "dotenv/config";

import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "what-are-numbers",
      unit: {
        slug: "number-sense-and-counting",
        level: {
          slug: "beginner",
          subject: {
            slug: "mathematics",
          },
        },
      },
    },
    include: {
      quiz: {
        include: {
          questions: true,
        },
      },
    },
  });

  if (!lesson) {
    throw new Error("Lesson 01 not found. STOP.");
  }

  if (!lesson.quiz) {
    console.log("No existing quiz found. Nothing to clean.");
    await prisma.$disconnect();
    return;
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 - PARTIAL QUIZ CLEANUP");
  console.log("==========================================");
  console.log(`Lesson : ${lesson.titleEn}`);
  console.log(`Quiz   : ${lesson.quiz.titleEn}`);
  console.log(`Questions: ${lesson.quiz.questions.length}`);
  console.log("");

  await prisma.quiz.delete({
    where: {
      id: lesson.quiz.id,
    },
  });

  console.log("Partial Quiz deleted.");
  console.log("Cascade removed its questions/options.");
  console.log("");
  console.log("CLEANUP COMPLETE.");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ CLEANUP FAILED");
  console.error(error);

  await prisma.$disconnect();
  process.exit(1);
});
