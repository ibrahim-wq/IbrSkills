import "dotenv/config";

import {
  ContentBlockType,
} from "../../lib/generated/prisma/client";
import { prisma } from "../../lib/prisma";

type LessonBlock = {
  type: ContentBlockType;
  order: number;
  titleEn: string;
  titleUr: string;
  contentEn: string;
  contentUr: string;
};

async function main() {
  // =========================================================
  // FIND LESSON 09
  // =========================================================

  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "counting-backward",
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
      "V1 Lesson 09 'counting-backward' not found. STOP."
    );
  }

  // Safety check:
  // This must actually be Lesson 09.
  if (lesson.order !== 9) {
    throw new Error(
      `Expected Lesson 09, but found order ${lesson.order}. STOP.`
    );
  }

  // =========================================================
  // REMOVE EXISTING CONTENT
  // Safe to re-run
  // =========================================================

  await prisma.contentBlock.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  // =========================================================
  // LESSON 09 CONTENT
  // =========================================================

  const blocks: LessonBlock[] = [
    // =======================================================
    // 1. HERO
    // =======================================================

    {
      type: ContentBlockType.HERO,
      order: 1,

      titleEn: "Counting Backward",
      titleUr: "پیچھے کی طرف گنتی",

      contentEn:
        "Counting backward means saying numbers in reverse counting order by moving from one number to the previous smaller number. For example, starting at 8 and counting backward gives 7, 6, 5, and so on. Counting backward helps us find what number comes before another number.",

      contentUr:
        "پیچھے کی طرف گنتی کرنے کا مطلب اعداد کو الٹی گنتی کی ترتیب میں بیان کرنا ہے، یعنی ایک عدد سے پچھلے چھوٹے عدد کی طرف جانا۔ مثال کے طور پر 8 سے شروع کرکے پیچھے کی طرف گننے سے 7، 6، 5 اور اسی طرح آگے اعداد آتے ہیں۔ پیچھے کی طرف گنتی ہمیں یہ معلوم کرنے میں مدد دیتی ہے کہ کسی عدد سے پہلے کون سا عدد آتا ہے۔",
    },

    // =======================================================
    // 2. OBJECTIVES
    // =======================================================

    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,

      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",

      contentEn:
        "By the end of this lesson, students will be able to count backward from different starting numbers, identify the previous number in a counting sequence, count backward from 10 to 0, and use counting backward to solve simple number problems.",

      contentUr:
        "اس سبق کے اختتام تک طلبہ مختلف ابتدائی اعداد سے پیچھے کی طرف گن سکیں گے، گنتی کی ترتیب میں پچھلے عدد کی شناخت کر سکیں گے، 10 سے 0 تک پیچھے کی طرف گن سکیں گے، اور سادہ عددی مسائل حل کرنے کے لیے پیچھے کی طرف گنتی استعمال کر سکیں گے۔",
    },

    // =======================================================
    // 3. THEORY
    // =======================================================

    {
      type: ContentBlockType.THEORY,
      order: 3,

      titleEn: "What Does Counting Backward Mean?",
      titleUr: "پیچھے کی طرف گنتی کرنے کا کیا مطلب ہے؟",

      contentEn:
        "When we count backward, we move through numbers in reverse counting order. Each new number is one less than the number before it. For example, after 5 when counting backward comes 4, then 3, then 2. We can start counting backward from any number. If we start at 9, the next numbers are 8, 7, 6, and 5.",

      contentUr:
        "جب ہم پیچھے کی طرف گنتے ہیں تو ہم اعداد کو الٹی گنتی کی ترتیب میں بیان کرتے ہیں۔ ہر نیا عدد پچھلے عدد سے ایک کم ہوتا ہے۔ مثال کے طور پر 5 سے پیچھے کی طرف گننے پر 4، پھر 3، پھر 2 آتا ہے۔ ہم کسی بھی عدد سے پیچھے کی طرف گنتی شروع کر سکتے ہیں۔ اگر ہم 9 سے شروع کریں تو اگلے اعداد 8، 7، 6 اور 5 ہوں گے۔",
    },

    // =======================================================
    // 4. DEFINITION
    // =======================================================

    {
      type: ContentBlockType.DEFINITION,
      order: 4,

      titleEn: "The Previous Number",
      titleUr: "پچھلا عدد",

      contentEn:
        "The previous number is the number that comes immediately before a given number when we count backward. To find the previous number, subtract 1 from the starting number. For example, the number before 6 is 5, the number before 4 is 3, and the number before 1 is 0.",

      contentUr:
        "پچھلا عدد وہ عدد ہے جو کسی دیے گئے عدد سے فوراً پہلے آتا ہے جب ہم پیچھے کی طرف گنتی کرتے ہیں۔ پچھلا عدد معلوم کرنے کے لیے ابتدائی عدد میں سے 1 منفی کریں۔ مثال کے طور پر 6 سے پہلے 5، 4 سے پہلے 3، اور 1 سے پہلے 0 آتا ہے۔",
    },

    // =======================================================
    // 5. EXAMPLE
    // =======================================================

    {
      type: ContentBlockType.EXAMPLE,
      order: 5,

      titleEn: "Counting Backward from 10 to 0",
      titleUr: "10 سے 0 تک پیچھے کی طرف گنتی",

      contentEn:
        "Starting at 10, count backward one number at a time: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0. Notice that each number is one less than the number before it. If we start at 7 and count backward three numbers, we get 6, 5, and 4. If we start at 5 and count backward two numbers, we get 4 and 3.",

      contentUr:
        "10 سے شروع کرکے ایک وقت میں ایک عدد پیچھے کی طرف گنیں: 10، 9، 8، 7، 6، 5، 4، 3، 2، 1، 0۔ غور کریں کہ ہر عدد پچھلے عدد سے ایک کم ہے۔ اگر ہم 7 سے شروع کرکے تین اعداد پیچھے گنیں تو 6، 5 اور 4 آتے ہیں۔ اگر ہم 5 سے شروع کرکے دو اعداد پیچھے گنیں تو 4 اور 3 آتے ہیں۔",
    },

    // =======================================================
    // 6. ACTIVITY
    // =======================================================

    {
      type: ContentBlockType.ACTIVITY,
      order: 6,

      titleEn: "Practice Counting Backward",
      titleUr: "پیچھے کی طرف گنتی کی مشق",

      contentEn:
        "Choose a number from 1 to 10 and count backward aloud. Start with 8 and say the previous five numbers. Then start with 6 and say the previous three numbers. Finally, start at 10 and count backward until you reach 0. Write each sequence on paper and check that every number is one less than the number before it.",

      contentUr:
        "1 سے 10 تک کوئی عدد منتخب کریں اور بلند آواز سے پیچھے کی طرف گنیں۔ 8 سے شروع کریں اور اس سے پہلے کے پانچ اعداد بولیں۔ پھر 6 سے شروع کریں اور اس سے پہلے کے تین اعداد بولیں۔ آخر میں 10 سے شروع کریں اور پیچھے کی طرف گنتے جائیں یہاں تک کہ 0 تک پہنچ جائیں۔ ہر ترتیب کاغذ پر لکھیں اور چیک کریں کہ ہر عدد پچھلے عدد سے ایک کم ہے۔",
    },

    // =======================================================
    // 7. SUMMARY
    // =======================================================

    {
      type: ContentBlockType.SUMMARY,
      order: 7,

      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",

      contentEn:
        "Counting backward means moving through numbers in reverse counting order. Each number is one less than the number before it. We can start counting backward from any number. Counting backward helps us find the previous number and continue a number sequence in reverse order.",

      contentUr:
        "پیچھے کی طرف گنتی کرنے کا مطلب اعداد کو الٹی گنتی کی ترتیب میں بیان کرنا ہے۔ ہر عدد پچھلے عدد سے ایک کم ہوتا ہے۔ ہم کسی بھی عدد سے پیچھے کی طرف گنتی شروع کر سکتے ہیں۔ پیچھے کی طرف گنتی ہمیں پچھلا عدد معلوم کرنے اور اعداد کی ترتیب کو الٹی سمت میں جاری رکھنے میں مدد دیتی ہے۔",
    },

    // =======================================================
    // 8. HOMEWORK
    // =======================================================

    {
      type: ContentBlockType.HOMEWORK,
      order: 8,

      titleEn: "Homework",
      titleUr: "گھر کا کام",

      contentEn:
        "Write five counting sequences. Start each sequence from a different number between 5 and 10 and count backward three numbers. For example, starting at 8 gives 8, 7, 6, 5. Then circle the starting number and underline the last number in each sequence.",

      contentUr:
        "پانچ گنتی کی ترتیبیں لکھیں۔ ہر ترتیب کو 5 اور 10 کے درمیان مختلف عدد سے شروع کریں اور تین اعداد پیچھے گنیں۔ مثال کے طور پر 8 سے شروع کرنے پر 8، 7، 6، 5 آتے ہیں۔ پھر ہر ترتیب میں ابتدائی عدد کے گرد دائرہ بنائیں اور آخری عدد کے نیچے لکیر کھینچیں۔",
    },
  ];

  // =========================================================
  // CREATE CONTENT BLOCKS
  // =========================================================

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

  // =========================================================
  // SUCCESS OUTPUT
  // =========================================================

  console.log("");

  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 09");
  console.log(" CONTENT SEED COMPLETE");
  console.log("==========================================");

  console.log(`Lesson : ${lesson.titleEn}`);
  console.log(`Slug   : ${lesson.slug}`);
  console.log(`Order  : ${lesson.order}`);
  console.log(`ID     : ${lesson.id}`);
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