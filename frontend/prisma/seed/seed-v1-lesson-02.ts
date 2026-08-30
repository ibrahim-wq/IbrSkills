import "dotenv/config";

import { prisma } from "../../lib/prisma";
import { ContentBlockType } from "../../lib/generated/prisma/client";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "numbers-around-us",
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
      "V1 Lesson 02 'numbers-around-us' not found. STOP."
    );
  }

  const blocks = [
    {
      type: ContentBlockType.HERO,
      order: 1,
      titleEn: "Numbers Around Us",
      titleUr: "ہمارے اردگرد اعداد",
      contentEn:
        "Numbers are all around us. We use them to count objects, tell time, show prices, identify places, and describe quantities in everyday life.",
      contentUr:
        "اعداد ہمارے اردگرد ہر جگہ موجود ہوتے ہیں۔ ہم انہیں چیزوں کو گننے، وقت بتانے، قیمتیں ظاہر کرنے، جگہوں کی شناخت کرنے اور روزمرہ زندگی میں مقدار بیان کرنے کے لیے استعمال کرتے ہیں۔",
    },

    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, students will be able to identify numbers in everyday situations, explain what those numbers tell us, and give examples of how numbers are used around them.",
      contentUr:
        "اس سبق کے اختتام تک طلبہ روزمرہ زندگی میں اعداد کی نشاندہی کر سکیں گے، وضاحت کر سکیں گے کہ یہ اعداد ہمیں کیا بتاتے ہیں، اور اپنے اردگرد اعداد کے استعمال کی مثالیں دے سکیں گے۔",
    },

    {
      type: ContentBlockType.THEORY,
      order: 3,
      titleEn: "Numbers in Everyday Life",
      titleUr: "روزمرہ زندگی میں اعداد",
      contentEn:
        "We use numbers in many different situations. A clock uses numbers to show time. A calendar uses numbers to show dates. Prices use numbers to tell us how much something costs. We also use numbers to count books, pencils, toys, people, and many other things.",
      contentUr:
        "ہم مختلف حالات میں اعداد استعمال کرتے ہیں۔ گھڑی وقت بتانے کے لیے اعداد استعمال کرتی ہے۔ کیلنڈر تاریخیں ظاہر کرنے کے لیے اعداد استعمال کرتا ہے۔ قیمتوں میں اعداد ہمیں بتاتے ہیں کہ کسی چیز کی قیمت کتنی ہے۔ ہم کتابیں، پنسلیں، کھلونے، لوگ اور بہت سی دوسری چیزیں گننے کے لیے بھی اعداد استعمال کرتے ہیں۔",
    },

    {
      type: ContentBlockType.DEFINITION,
      order: 4,
      titleEn: "What Do Numbers Tell Us?",
      titleUr: "اعداد ہمیں کیا بتاتے ہیں؟",
      contentEn:
        "Numbers can tell us how many things there are, what time it is, how much something costs, or which position something has.",
      contentUr:
        "اعداد ہمیں بتا سکتے ہیں کہ کتنی چیزیں موجود ہیں، وقت کیا ہے، کسی چیز کی قیمت کتنی ہے، یا کسی چیز کی ترتیب میں کون سی جگہ ہے۔",
    },

    {
      type: ContentBlockType.EXAMPLE,
      order: 5,
      titleEn: "Examples Around Us",
      titleUr: "ہمارے اردگرد مثالیں",
      contentEn:
        "A clock may show 8:30. A house may have the number 25. A shop may show a price of 100 rupees. A book may have page number 10. A classroom may have 20 students. Each number gives us useful information.",
      contentUr:
        "ایک گھڑی 8:30 دکھا سکتی ہے۔ کسی گھر کا نمبر 25 ہو سکتا ہے۔ ایک دکان کسی چیز کی قیمت 100 روپے دکھا سکتی ہے۔ کسی کتاب کا صفحہ نمبر 10 ہو سکتا ہے۔ ایک کلاس میں 20 طلبہ ہو سکتے ہیں۔ ہر عدد ہمیں مفید معلومات فراہم کرتا ہے۔",
    },

    {
      type: ContentBlockType.ACTIVITY,
      order: 6,
      titleEn: "Find Numbers Around You",
      titleUr: "اپنے اردگرد اعداد تلاش کریں",
      contentEn:
        "Look around your room or home. Find five numbers. Write each number and explain what it tells you. For example, a clock may show 8, which is part of the time.",
      contentUr:
        "اپنے کمرے یا گھر کے اردگرد دیکھیں۔ پانچ اعداد تلاش کریں۔ ہر عدد لکھیں اور بتائیں کہ وہ کیا ظاہر کرتا ہے۔ مثال کے طور پر، گھڑی پر 8 لکھا ہو سکتا ہے جو وقت کا ایک حصہ ظاہر کرتا ہے۔",
    },

    {
      type: ContentBlockType.SUMMARY,
      order: 7,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "Numbers are used everywhere in everyday life. They help us count things, tell time, show prices, identify places, and describe quantities or positions.",
      contentUr:
        "اعداد روزمرہ زندگی میں ہر جگہ استعمال ہوتے ہیں۔ وہ چیزوں کو گننے، وقت بتانے، قیمتیں ظاہر کرنے، جگہوں کی شناخت کرنے اور مقدار یا ترتیب بیان کرنے میں ہماری مدد کرتے ہیں۔",
    },

    {
      type: ContentBlockType.HOMEWORK,
      order: 8,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Find ten numbers in your home or neighborhood. Write each number and explain what it represents.",
      contentUr:
        "اپنے گھر یا محلے میں دس اعداد تلاش کریں۔ ہر عدد لکھیں اور بیان کریں کہ وہ کس چیز کی نمائندگی کرتا ہے۔",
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
  console.log(" IbrSkills V1 — Lesson 02");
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
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});