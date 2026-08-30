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
      },
    },
  });

  if (!lesson) {
    throw new Error("Lesson 01 not found.");
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 — LESSON 01 AUDIT");
  console.log("==========================================");
  console.log(`Lesson : ${lesson.titleEn}`);
  console.log(`Slug   : ${lesson.slug}`);
  console.log(`Blocks : ${lesson.contentBlocks.length}`);
  console.log("");

  for (const block of lesson.contentBlocks) {
    console.log(
      `${String(block.order).padStart(2, "0")} | ${block.type} | ${block.titleEn}`
    );
  }

  console.log("");
  console.log("==========================================");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  process.exit(1);
});
