
import { PrismaClient, ContentBlockType } from "../../lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function seedLessonContent() {
  const subject = await prisma.subject.findUnique({
    where: {
      slug: "mathematics",
    },
  });

  if (!subject) {
    console.log("❌ Mathematics subject not found");
    return;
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
    console.log("❌ Beginner level not found");
    return;
  }

  const unit = await prisma.unit.findUnique({
    where: {
      levelId_slug: {
        levelId: level.id,
        slug: "numbers",
      },
    },
  });

  if (!unit) {
    console.log("❌ Numbers unit not found");
    return;
  }

  const lesson = await prisma.lesson.findUnique({
    where: {
      unitId_slug: {
        unitId: unit.id,
        slug: "what-are-numbers",
      },
    },
  });

  if (!lesson) {
    console.log("❌ Lesson not found");
    return;
  }


  const blocks = [
    {
      type: ContentBlockType.HERO,
      order: 1,
      titleEn: "What are Numbers?",
      titleUr: "اعداد کیا ہیں؟",
      contentEn:
        "Numbers are mathematical symbols used for counting, measuring, and representing quantities.",
      contentUr:
        "اعداد ریاضیاتی علامات ہیں جن کا استعمال گنتی، پیمائش اور مقدار ظاہر کرنے کے لیے کیا جاتا ہے۔",
    },

    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "Students will learn the basic concept of numbers and understand their importance in mathematics.",
      contentUr:
        "طلبہ اعداد کے بنیادی تصور اور ریاضی میں ان کی اہمیت کو سمجھیں گے۔",
    },

    {
      type: ContentBlockType.THEORY,
      order: 3,
      titleEn: "Introduction to Numbers",
      titleUr: "اعداد کا تعارف",
      contentEn:
        "Numbers help us count objects, measure things, compare values, and solve mathematical problems.",
      contentUr:
        "اعداد ہمیں چیزیں گننے، پیمائش کرنے، مقداروں کا موازنہ کرنے اور ریاضی کے مسائل حل کرنے میں مدد دیتے ہیں۔",
    },

    {
      type: ContentBlockType.EXAMPLE,
      order: 4,
      titleEn: "Real Life Examples",
      titleUr: "حقیقی زندگی کی مثالیں",
      contentEn:
        "We use numbers when counting money, checking time, measuring distance, and calculating quantities.",
      contentUr:
        "ہم پیسے گننے، وقت دیکھنے، فاصلہ ناپنے اور مقدار معلوم کرنے میں اعداد استعمال کرتے ہیں۔",
    },

    {
      type: ContentBlockType.ACTIVITY,
      order: 5,
      titleEn: "Practice Activity",
      titleUr: "مشق",
      contentEn:
        "Find ten examples of numbers used around you and write them down.",
      contentUr:
        "اپنے اردگرد اعداد کے دس استعمال تلاش کریں اور لکھیں۔",
    },

    {
      type: ContentBlockType.SUMMARY,
      order: 6,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "Numbers are the foundation of mathematics and are used in almost every field of life.",
      contentUr:
        "اعداد ریاضی کی بنیاد ہیں اور زندگی کے تقریباً ہر شعبے میں استعمال ہوتے ہیں۔",
    },

    {
      type: ContentBlockType.HOMEWORK,
      order: 7,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Write five daily life situations where numbers are required.",
      contentUr:
        "روزمرہ زندگی کی پانچ ایسی صورتحال لکھیں جہاں اعداد کی ضرورت ہوتی ہے۔",
    },
  ];


  for (const block of blocks) {
    await prisma.contentBlock.upsert({
      where: {
        lessonId_order: {
          lessonId: lesson.id,
          order: block.order,
        },
      },

      update: {
        ...block,
      },

      create: {
        lessonId: lesson.id,
        ...block,
      },
    });
  }


  console.log("✅ Lesson Content Blocks Seeded Successfully");
}


seedLessonContent()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
