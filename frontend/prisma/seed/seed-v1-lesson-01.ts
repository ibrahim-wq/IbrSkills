import "dotenv/config";

import { prisma } from "../../lib/prisma";
import { ContentBlockType } from "../../lib/generated/prisma/client";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "what-are-numbers",
      unit: {
        slug: "number-sense-and-counting",
        level: {
          slug: "beginner",
          subject: {
            slug: "mathematics",
          },
        },
      },
    },
  });

  if (!lesson) {
    throw new Error(
      "V1 Lesson 01 'what-are-numbers' not found. STOP."
    );
  }

  const blocks = [
    {
      type: ContentBlockType.HERO,
      order: 1,
      titleEn: "What Are Numbers?",
      titleUr: "اعداد کیا ہیں؟",
      contentEn:
        "Numbers are ideas and symbols we use to tell how many, how much, or which position something has.",
      contentUr:
        "اعداد وہ تصورات اور علامتیں ہیں جنہیں ہم یہ بتانے کے لیے استعمال کرتے ہیں کہ کتنی چیزیں ہیں، مقدار کتنی ہے، یا کسی چیز کی ترتیب میں کون سی جگہ ہے۔",
    },

    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, students will be able to explain what numbers are, identify numbers in everyday situations, and describe what numbers tell us.",
      contentUr:
        "اس سبق کے اختتام تک طلبہ بتا سکیں گے کہ اعداد کیا ہیں، روزمرہ زندگی میں اعداد کی نشاندہی کر سکیں گے، اور بیان کر سکیں گے کہ اعداد ہمیں کیا بتاتے ہیں۔",
    },

    {
      type: ContentBlockType.THEORY,
      order: 3,
      titleEn: "Numbers Tell Us About Quantities",
      titleUr: "اعداد ہمیں مقدار کے بارے میں بتاتے ہیں",
      contentEn:
        "When we see three apples, the word three tells us how many apples there are. The symbol 3 represents that quantity. In the same way, 5 can tell us that there are five objects.",
      contentUr:
        "جب ہم تین سیب دیکھتے ہیں تو لفظ تین ہمیں بتاتا ہے کہ سیب کتنے ہیں۔ علامت 3 اسی مقدار کی نمائندگی کرتی ہے۔ اسی طرح 5 ہمیں بتا سکتا ہے کہ پانچ چیزیں موجود ہیں۔",
    },

    {
      type: ContentBlockType.DEFINITION,
      order: 4,
      titleEn: "What Is a Number?",
      titleUr: "عدد کیا ہے؟",
      contentEn:
        "A number is a mathematical idea used to describe quantity, order, or position.",
      contentUr:
        "عدد ایک ریاضیاتی تصور ہے جسے مقدار، ترتیب، یا مقام کو بیان کرنے کے لیے استعمال کیا جاتا ہے۔",
    },

    {
      type: ContentBlockType.EXAMPLE,
      order: 5,
      titleEn: "Numbers Around Us",
      titleUr: "ہمارے اردگرد اعداد",
      contentEn:
        "We use numbers every day. A clock uses numbers to show time. A house can have a number. A shop may show prices using numbers. We can also use numbers to count books, pencils, toys, and people.",
      contentUr:
        "ہم روزانہ اعداد استعمال کرتے ہیں۔ گھڑی وقت بتانے کے لیے اعداد استعمال کرتی ہے۔ کسی گھر کا ایک نمبر ہو سکتا ہے۔ دکان میں قیمتیں اعداد کے ذریعے لکھی جا سکتی ہیں۔ ہم کتابیں، پنسلیں، کھلونے اور لوگوں کو گننے کے لیے بھی اعداد استعمال کرتے ہیں۔",
    },

    {
      type: ContentBlockType.ACTIVITY,
      order: 6,
      titleEn: "Look Around You",
      titleUr: "اپنے اردگرد دیکھیں",
      contentEn:
        "Look around your room. Find five places where you can see or use a number. Write each number and explain what it tells you.",
      contentUr:
        "اپنے کمرے کے اردگرد دیکھیں۔ ایسی پانچ جگہیں تلاش کریں جہاں آپ کوئی عدد دیکھ سکتے ہیں یا استعمال کر سکتے ہیں۔ ہر عدد لکھیں اور بتائیں کہ وہ کیا ظاہر کرتا ہے۔",
    },

    {
      type: ContentBlockType.SUMMARY,
      order: 7,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "Numbers help us describe quantities, order, and positions. We use numbers in many situations in everyday life.",
      contentUr:
        "اعداد مقدار، ترتیب اور مقام کو بیان کرنے میں ہماری مدد کرتے ہیں۔ ہم روزمرہ زندگی میں بہت سی صورتوں میں اعداد استعمال کرتے ہیں۔",
    },

    {
      type: ContentBlockType.HOMEWORK,
      order: 8,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Find five numbers in your home or neighborhood. Write each number and describe what it represents.",
      contentUr:
        "اپنے گھر یا محلے میں پانچ اعداد تلاش کریں۔ ہر عدد لکھیں اور بیان کریں کہ وہ کس چیز کی نمائندگی کرتا ہے۔",
    },
  ];

  await prisma.contentBlock.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  await prisma.contentBlock.createMany({
    data: blocks.map((block) => ({
      lessonId: lesson.id,
      type: block.type,
      order: block.order,
      titleEn: block.titleEn,
      titleUr: block.titleUr,
      contentEn: block.contentEn,
      contentUr: block.contentUr,
      isPublished: true,
    })),
  });

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 01");
  console.log(" CONTENT SEED COMPLETE");
  console.log("==========================================");
  console.log(`Lesson : ${lesson.titleEn}`);
  console.log(`Slug   : ${lesson.slug}`);
  console.log(`Blocks : ${blocks.length}`);
  console.log("");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ LESSON CONTENT SEED FAILED");
  console.error(error);
  process.exit(1);
});
