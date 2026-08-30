import "dotenv/config";
import { prisma } from "../../lib/prisma";

async function main() {
  const lessons = await prisma.lesson.findMany({
    where: {
      unit: {
        slug: "number-sense-and-counting",
      },
    },
    orderBy: {
      order: "asc",
    },
    select: {
      id: true,
      titleEn: true,
      slug: true,
      order: true,
    },
  });

  console.table(lessons);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });