import "dotenv/config";
import { prisma } from "../../lib/prisma";

const LEGACY_UNIT_SLUGS = [
  "numbers",
  "fractions",
  "decimals",
  "algebra",
  "geometry",
];

async function main() {
  const subject = await prisma.subject.findFirst({
    where: { nameEn: "Mathematics" },
  });

  if (!subject) {
    throw new Error("Mathematics subject not found.");
  }

  const level = await prisma.level.findUnique({
    where: {
      subjectId_slug: {
        subjectId: subject.id,
        slug: "beginner",
      },
    },
  });

  if (!level) {
    throw new Error("Mathematics Beginner level not found.");
  }

  const units = await prisma.unit.findMany({
    where: {
      levelId: level.id,
      slug: {
        in: LEGACY_UNIT_SLUGS,
      },
    },
    include: {
      _count: {
        select: {
          lessons: true,
        },
      },
    },
  });

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 LEGACY CLEANUP");
  console.log("==========================================");
  console.log(`Level: ${level.titleEn}`);
  console.log("");

  console.log("Legacy units to delete:");

  let totalLessons = 0;

  for (const unit of units) {
    totalLessons += unit._count.lessons;

    console.log(
      `- ${unit.slug} | ${unit.titleEn} | lessons: ${unit._count.lessons}`
    );
  }

  console.log("");
  console.log(`Units   : ${units.length}`);
  console.log(`Lessons : ${totalLessons}`);
  console.log("");

  if (units.length !== 5) {
    throw new Error(
      `Expected exactly 5 legacy units, found ${units.length}. STOP.`
    );
  }

  if (totalLessons !== 18) {
    throw new Error(
      `Expected exactly 18 legacy lessons, found ${totalLessons}. STOP.`
    );
  }

  const result = await prisma.unit.deleteMany({
    where: {
      levelId: level.id,
      slug: {
        in: LEGACY_UNIT_SLUGS,
      },
    },
  });

  console.log("==========================================");
  console.log(" CLEANUP COMPLETE");
  console.log("==========================================");
  console.log(`Units deleted: ${result.count}`);
  console.log(`Legacy lessons removed by cascade: ${totalLessons}`);
  console.log("");
  console.log("224 V1 curriculum lessons were NOT targeted.");
  console.log("");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ LEGACY CLEANUP FAILED");
  console.error(error);

  await prisma.$disconnect();
  process.exit(1);
});
