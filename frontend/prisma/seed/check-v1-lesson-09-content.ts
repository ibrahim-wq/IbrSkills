import "dotenv/config";

import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "counting-backward",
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
      "V1 Lesson 09 'counting-backward' not found. STOP."
    );
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills - LESSON 09 CONTENT CHECK");
  console.log("==========================================");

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
  console.error(error);

  await prisma.$disconnect();

  process.exit(1);
});