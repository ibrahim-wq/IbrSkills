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
      quiz: true,
    },
  });

  if (!lesson) {
    throw new Error("Lesson 01 not found. STOP.");
  }

  if (!lesson.quiz) {
    throw new Error("Lesson 01 quiz not found. STOP.");
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 - FIX LESSON 01 PASS MARKS");
  console.log("==========================================");
  console.log(`Lesson : ${lesson.titleEn}`);
  console.log(`Quiz   : ${lesson.quiz.titleEn}`);
  console.log(`Before : ${lesson.quiz.passingMarks}%`);
  console.log("");

  const updatedQuiz = await prisma.quiz.update({
    where: {
      id: lesson.quiz.id,
    },
    data: {
      passingMarks: 60,
    },
  });

  console.log(`After  : ${updatedQuiz.passingMarks}%`);
  console.log("");
  console.log("PASSING MARKS FIX COMPLETE.");
  console.log("");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ PASSING MARKS FIX FAILED");
  console.error(error);

  await prisma.$disconnect();
  process.exit(1);
});
