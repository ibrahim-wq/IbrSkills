import "dotenv/config";

import { prisma } from "../../lib/prisma";

type ContentBlockData = {
  order: number;
  type:
  | "HERO"
  | "OBJECTIVES"
  | "THEORY"
  | "DEFINITION"
  | "EXAMPLE"
  | "ACTIVITY"
  | "SUMMARY"
  | "HOMEWORK";
  titleEn: string;
  titleUr: string;
  contentEn: string;
  contentUr: string;
};

async function main() {
  // =========================================================
  // FIND LESSON 12
  // =========================================================

  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "before-after-and-between",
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
      "V1 Lesson 12 'before-after-and-between' not found. STOP."
    );
  }

  // Safety check: this must actually be Lesson 12.
  if (lesson.order !== 12) {
    throw new Error(
      `Expected Lesson 12, but found order ${lesson.order}. STOP.`
    );
  }

  // =========================================================
  // REMOVE EXISTING CONTENT BLOCKS
  // Safe to re-run
  // =========================================================

  await prisma.contentBlock.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  // =========================================================
  // CONTENT BLOCKS
  // =========================================================

  const blocks: ContentBlockData[] = [
    // -------------------------------------------------------
    // 1. HERO
    // -------------------------------------------------------

    {
      order: 1,
      type: "HERO",
      titleEn: "Before, After & Between",
      titleUr: "پہلے، بعد اور درمیان",
      contentEn:
        "Learn how to identify the number that comes before, the number that comes after, and the number that comes between two numbers.",
      contentUr:
        "سیکھیں کہ کسی عدد سے پہلے آنے والا عدد، اس کے بعد آنے والا عدد، اور دو اعداد کے درمیان آنے والا عدد کیسے معلوم کیا جاتا ہے۔",
    },

    // -------------------------------------------------------
    // 2. OBJECTIVES
    // -------------------------------------------------------

    {
      order: 2,
      type: "OBJECTIVES",
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, you will be able to identify the number before a given number, identify the number after a given number, and identify the number between two given numbers.",
      contentUr:
        "اس سبق کے اختتام تک آپ کسی دیے گئے عدد سے پہلے آنے والا عدد، اس کے بعد آنے والا عدد، اور دو دیے گئے اعداد کے درمیان آنے والا عدد معلوم کر سکیں گے۔",
    },

    // -------------------------------------------------------
    // 3. THEORY
    // -------------------------------------------------------

    {
      order: 3,
      type: "THEORY",
      titleEn: "What Do Before, After & Between Mean?",
      titleUr: "پہلے، بعد اور درمیان سے کیا مراد ہے؟",
      contentEn:
        "The number before a number is the number that comes immediately before it when we count forward. The number after a number is the number that comes immediately after it. The number between two consecutive numbers is the number that lies in the middle of them.",
      contentUr:
        "کسی عدد سے پہلے آنے والا عدد وہ ہے جو آگے کی طرف گنتی کرتے وقت فوراً پہلے آتا ہے۔ کسی عدد کے بعد آنے والا عدد وہ ہے جو فوراً اس کے بعد آتا ہے۔ دو مسلسل اعداد کے درمیان والا عدد وہ عدد ہے جو ان کے درمیان ہوتا ہے۔",
    },

    // -------------------------------------------------------
    // 4. DEFINITION
    // -------------------------------------------------------

    {
      order: 4,
      type: "DEFINITION",
      titleEn: "Before, After and Between",
      titleUr: "پہلے، بعد اور درمیان",
      contentEn:
        "Before means one number less. After means one number greater. Between means the number that comes in the middle of two numbers.",
      contentUr:
        "پہلے سے مراد ایک کم عدد ہے۔ بعد سے مراد ایک زیادہ عدد ہے۔ درمیان سے مراد وہ عدد ہے جو دو اعداد کے بیچ میں آتا ہے۔",
    },

    // -------------------------------------------------------
    // 5. EXAMPLE
    // -------------------------------------------------------

    {
      order: 5,
      type: "EXAMPLE",
      titleEn: "Examples with Number Sequences",
      titleUr: "اعداد کی ترتیب کے ساتھ مثالیں",
      contentEn:
        "Example 1: The number before 6 is 5. Example 2: The number after 6 is 7. Example 3: The number between 4 and 6 is 5. We can use counting to find each answer: 4, 5, 6, 7.",
      contentUr:
        "مثال 1: 6 سے پہلے 5 آتا ہے۔ مثال 2: 6 کے بعد 7 آتا ہے۔ مثال 3: 4 اور 6 کے درمیان 5 آتا ہے۔ ہم گنتی کی ترتیب استعمال کرکے ہر جواب معلوم کر سکتے ہیں: 4، 5، 6، 7۔",
    },

    // -------------------------------------------------------
    // 6. ACTIVITY
    // -------------------------------------------------------

    {
      order: 6,
      type: "ACTIVITY",
      titleEn: "Practice Before, After & Between",
      titleUr: "پہلے، بعد اور درمیان کی مشق",
      contentEn:
        "Practice identifying missing numbers. Find the number before 8, the number after 9, and the number between 2 and 4. Think about the counting sequence and complete each answer.",
      contentUr:
        "غائب اعداد معلوم کرنے کی مشق کریں۔ 8 سے پہلے آنے والا عدد، 9 کے بعد آنے والا عدد، اور 2 اور 4 کے درمیان آنے والا عدد معلوم کریں۔ گنتی کی ترتیب کے بارے میں سوچیں اور ہر جواب مکمل کریں۔",
    },

    // -------------------------------------------------------
    // 7. SUMMARY
    // -------------------------------------------------------

    {
      order: 7,
      type: "SUMMARY",
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "The number before is one less, the number after is one greater, and the number between two consecutive numbers is the middle number. Counting in order helps us find before, after, and between numbers.",
      contentUr:
        "پہلے آنے والا عدد ایک کم ہوتا ہے، بعد میں آنے والا عدد ایک زیادہ ہوتا ہے، اور دو مسلسل اعداد کے درمیان درمیانی عدد ہوتا ہے۔ ترتیب سے گنتی کرنا پہلے، بعد اور درمیان کے اعداد معلوم کرنے میں مدد دیتا ہے۔",
    },

    // -------------------------------------------------------
    // 8. HOMEWORK
    // -------------------------------------------------------

    {
      order: 8,
      type: "HOMEWORK",
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Find the number before 10, the number after 10, and the number between 5 and 7. Then write the complete sequence from 4 to 8.",
      contentUr:
        "10 سے پہلے آنے والا عدد، 10 کے بعد آنے والا عدد، اور 5 اور 7 کے درمیان آنے والا عدد معلوم کریں۔ پھر 4 سے 8 تک مکمل ترتیب لکھیں۔",
    },
  ];

  // =========================================================
  // SAFETY CHECK
  // =========================================================

  if (blocks.length !== 8) {
    throw new Error(
      `Expected exactly 8 content blocks, but found ${blocks.length}. STOP.`
    );
  }

  // =========================================================
  // CREATE CONTENT BLOCKS
  // =========================================================

  for (const block of blocks) {
    const createdBlock = await prisma.contentBlock.create({
      data: {
        lessonId: lesson.id,
        order: block.order,
        type: block.type,
        titleEn: block.titleEn,
        titleUr: block.titleUr,
        contentEn: block.contentEn,
        contentUr: block.contentUr,
      },
    });

    console.log(
      `Block ${block.order} created: ${block.type} | ${createdBlock.id}`
    );
  }

  // =========================================================
  // SUCCESS OUTPUT
  // =========================================================

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 12");
  console.log(" CONTENT SEED COMPLETE");
  console.log("==========================================");
  console.log(`Lesson : ${lesson.titleEn}`);
  console.log(`Slug   : ${lesson.slug}`);
  console.log(`Order  : ${lesson.order}`);
  console.log(`Blocks : ${blocks.length}`);
  console.log("");
  console.log("==========================================");

  await prisma.$disconnect();
}

// ===========================================================
// ERROR HANDLING
// ===========================================================

main().catch(async (error) => {
  console.error("");
  console.error("❌ CONTENT SEED FAILED");
  console.error("==========================================");
  console.error(error);

  await prisma.$disconnect();

  process.exit(1);
});
