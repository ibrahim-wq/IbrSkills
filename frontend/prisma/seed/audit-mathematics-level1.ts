import "dotenv/config";
import { prisma } from "../../lib/prisma";

async function main() {
  const level = await prisma.level.findUnique({
    where: {
      subjectId_slug: {
        subjectId: (
          await prisma.subject.findFirstOrThrow({
            where: { nameEn: "Mathematics" }
          })
        ).id,
        slug: "beginner"
      }
    },
    include: {
      units: {
        orderBy: { order: "asc" },
        include: {
          _count: {
            select: {
              lessons: true
            }
          }
        }
      }
    }
  });

  if (!level) {
    throw new Error("Mathematics Beginner level not found.");
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills Mathematics Level 1");
  console.log(" UNIT DATABASE AUDIT");
  console.log("==========================================");
  console.log(`Level: ${level.titleEn}`);
  console.log(`Units found: ${level.units.length}`);
  console.log("");

  for (const unit of level.units) {
    console.log(
      `${String(unit.order).padStart(2, "0")} | ${unit.slug} | ${unit.titleEn} | lessons: ${unit._count.lessons}`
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
