import "dotenv/config";

import { prisma } from "../../lib/prisma";

async function main() {
  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills - LESSON 08 CONTENT CHECK");
  console.log("==========================================");

  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "counting-forward",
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
      contentBlocks: {
        orderBy: {
          order: "asc",
        },
      },
    },
  });

  if (!lesson) {
    throw new Error(
      "V1 Lesson 08 'counting-forward' not found. STOP."
    );
  }

  if (lesson.order !== 8) {
    throw new Error(
      `Expected Lesson 08, but found order ${lesson.order}. STOP.`
    );
  }

  console.log(`Lesson: ${lesson.titleEn}`);
  console.log(`Slug  : ${lesson.slug}`);
  console.log(`Order : ${lesson.order}`);
  console.log(`ID    : ${lesson.id}`);
  console.log(`Blocks: ${lesson.contentBlocks.length}`);
  console.log("");

  for (const block of lesson.contentBlocks) {
    console.log(
      `#${block.order} | ${block.type} | ${block.titleEn}`
    );
  }

  console.log("");
  console.log("==========================================");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ CONTENT CHECK FAILED");
  console.error("==========================================");
  console.error(error);

  await prisma.$disconnect();

  process.exit(1);
});