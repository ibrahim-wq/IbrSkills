import { PrismaClient } from "../../lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function seedMathematics() {
  const subject = await prisma.subject.findUnique({
    where: {
      slug: "mathematics",
    },
  });

  if (!subject) {
    console.log("❌ Mathematics subject not found.");
    return;
  }

  const beginner = await prisma.level.upsert({
    where: {
      subjectId_slug: {
        subjectId: subject.id,
        slug: "beginner",
      },
    },
    update: {},
    create: {
      subjectId: subject.id,
      slug: "beginner",
      order: 1,
      titleEn: "Beginner",
      titleUr: "ابتدائی",
      descriptionEn: "Foundation Mathematics",
      descriptionUr: "ریاضی کی بنیاد",
    },
  });

  const units = [
    {
      slug: "numbers",
      order: 1,
      titleEn: "Numbers",
      titleUr: "اعداد",
    },
    {
      slug: "fractions",
      order: 2,
      titleEn: "Fractions",
      titleUr: "کسر",
    },
    {
      slug: "decimals",
      order: 3,
      titleEn: "Decimals",
      titleUr: "اعشاریہ",
    },
    {
      slug: "algebra",
      order: 4,
      titleEn: "Basic Algebra",
      titleUr: "بنیادی الجبرا",
    },
    {
      slug: "geometry",
      order: 5,
      titleEn: "Geometry",
      titleUr: "جیومیٹری",
    },
  ];

  for (const unit of units) {
    await prisma.unit.upsert({
      where: {
        levelId_slug: {
          levelId: beginner.id,
          slug: unit.slug,
        },
      },
      update: {},
      create: {
        levelId: beginner.id,
        ...unit,
      },
    });
  }

  const numbersUnit = await prisma.unit.findUnique({
    where: {
      levelId_slug: {
        levelId: beginner.id,
        slug: "numbers",
      },
    },
  });

  if (numbersUnit) {
    await prisma.lesson.upsert({
      where: {
        unitId_slug: {
          unitId: numbersUnit.id,
          slug: "what-are-numbers",
        },
      },
      update: {},
      create: {
        unitId: numbersUnit.id,
        slug: "what-are-numbers",
        order: 1,
        titleEn: "What are Numbers?",
        titleUr: "اعداد کیا ہیں؟",
      },
    });
  }

  console.log("✅ Mathematics Beginner Units + Lessons Seeded");
}

seedMathematics()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });