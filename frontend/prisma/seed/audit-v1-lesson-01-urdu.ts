import "dotenv/config";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "what-are-numbers",
      unit: {
        slug: "number-sense-and-counting",
      },
    },
    include: {
      contentBlocks: {
        orderBy: {
          order: "asc",
        },
        select: {
          order: true,
          type: true,
          titleEn: true,
          titleUr: true,
          contentEn: true,
          contentUr: true,
        },
      },
    },
  });

  if (!lesson) {
    throw new Error("Lesson 01 not found.");
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 - URDU CONTENT AUDIT");
  console.log("==========================================");

  for (const block of lesson.contentBlocks) {
    console.log("");
    console.log(`${block.order}. ${block.type}`);
    console.log(`EN TITLE: ${block.titleEn}`);
    console.log(`UR TITLE: ${block.titleUr}`);
    console.log(`UR CONTENT: ${block.contentUr}`);
  }

  console.log("");
  console.log("==========================================");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
