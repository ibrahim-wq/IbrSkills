import "dotenv/config";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "numbers-0-10",
      unit: {
        slug: "number-sense-and-counting",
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
    throw new Error("Lesson 04 'numbers-0-10' not found.");
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills - LESSON 04 CONTENT CHECK");
  console.log("==========================================");
  console.log(`Lesson: ${lesson.titleEn}`);
  console.log(`Slug  : ${lesson.slug}`);
  console.log(`ID    : ${lesson.id}`);
  console.log(`Blocks: ${lesson.contentBlocks.length}`);
  console.log("");

  for (const block of lesson.contentBlocks) {
    console.log(
      `#${block.order} | ${block.type} | ${block.titleEn ?? "(No title)"}`,
    );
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