import "dotenv/config";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "counting-objects",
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
    throw new Error("Lesson 03 'counting-objects' not found.");
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills - LESSON 03 CONTENT CHECK");
  console.log("==========================================");
  console.log(`Lesson: ${lesson.titleEn}`);
  console.log(`Slug  : ${lesson.slug}`);
  console.log(`ID    : ${lesson.id}`);
  console.log(`Blocks: ${lesson.contentBlocks.length}`);
  console.log("");

  for (const block of lesson.contentBlocks) {
    console.log(
      `#${block.order} | ${block.type} | ${block.titleEn ?? "(no title)"}`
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
