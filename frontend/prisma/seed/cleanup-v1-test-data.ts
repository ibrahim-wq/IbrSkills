import "dotenv/config";
import { prisma } from "../../lib/prisma";

async function main() {
  console.log("🧹 IbrSkills V1 Test Data Cleanup");
  console.log("================================");

  // 1. Delete temporary Test Level 2
  const deletedLevel = await prisma.level.deleteMany({
    where: {
      id: "cmssibaoj0001ggvv3dblfjak",
    },
  });

  console.log(`✅ Test Level 2 deleted: ${deletedLevel.count}`);

  // 2. Delete temporary Test Unit
  const deletedUnit = await prisma.unit.deleteMany({
    where: {
      id: "cmsq6xshe00006svveo62qiis",
    },
  });

  console.log(`✅ Test Unit deleted: ${deletedUnit.count}`);

  // 3. Delete temporary Test Lesson V1
  const deletedLesson = await prisma.lesson.deleteMany({
    where: {
      id: "cmt06mdew000o8cvvq82dsak8",
    },
  });

  console.log(`✅ Test Lesson V1 deleted: ${deletedLesson.count}`);

  console.log("");
  console.log("🎉 IbrSkills V1 test-data cleanup completed.");
}

main()
  .catch((error) => {
    console.error("❌ Cleanup failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });