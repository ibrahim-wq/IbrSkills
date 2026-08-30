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
    orderBy: {
      slug: "asc",
    },
  });

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 LEGACY UNIT CLEANUP");
  console.log(" DRY RUN");
  console.log("==========================================");
  console.log(`Level: ${level.titleEn}`);
  console.log("");

  let totalLessons = 0;

  for (const unit of units) {
    totalLessons += unit._count.lessons;

    console.log(
      `${unit.slug} | ${unit.titleEn} | lessons: ${unit._count.lessons}`
    );
  }

  console.log("");
  console.log("------------------------------------------");
  console.log(`Legacy units found   : ${units.length}`);
  console.log(`Legacy lessons found : ${totalLessons}`);
  console.log("------------------------------------------");
  console.log("");

  if (units.length !== LEGACY_UNIT_SLUGS.length) {
    throw new Error(
      `Expected ${LEGACY_UNIT_SLUGS.length} legacy units, found ${units.length}. STOP.`
    );
  }

  console.log("DRY RUN ONLY — NOTHING WAS DELETED.");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ LEGACY AUDIT FAILED");
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
