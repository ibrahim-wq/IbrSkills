import "dotenv/config";

import { ContentBlockType } from "../../lib/generated/prisma/client";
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
  // FIND V1 LESSON 08
  // =========================================================

  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "counting-forward",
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
      "V1 Lesson 08 'counting-forward' not found. STOP."
    );
  }

  // =========================================================
  // SAFETY CHECK
  // =========================================================

  if (lesson.order !== 8) {
    throw new Error(
      `Expected Lesson 08, but found order ${lesson.order}. STOP.`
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
  // LESSON CONTENT
  // =========================================================

  const blocks: LessonBlock[] = [
    // -------------------------------------------------------
    // 1. HERO
    // -------------------------------------------------------
    {
      type: ContentBlockType.HERO,
      order: 1,
      titleEn: "Counting Forward",
      titleUr: "آگے کی طرف گنتی",
      contentEn:
        "Counting forward means saying numbers in their counting order by moving from one number to the next greater number. For example, starting at 3 and counting forward gives 4, 5, 6, 7, and so on. Counting forward helps us find what number comes next.",
      contentUr:
        "آگے کی طرف گنتی کا مطلب اعداد کو ان کی گنتی کی ترتیب میں ایک عدد سے اگلے بڑے عدد کی طرف بڑھتے ہوئے بولنا ہے۔ مثال کے طور پر 3 سے شروع کرکے آگے گنیں تو 4، 5، 6، 7 اور اسی طرح آگے آتے ہیں۔ آگے کی طرف گنتی ہمیں یہ معلوم کرنے میں مدد دیتی ہے کہ اگلا عدد کون سا ہے۔",
    },

    // -------------------------------------------------------
    // 2. OBJECTIVES
    // -------------------------------------------------------
    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, students will be able to count forward from different starting numbers, identify the next number in a counting sequence, count forward from 0 to 10, and use counting forward to solve simple number problems.",
      contentUr:
        "اس سبق کے اختتام تک طلبہ مختلف ابتدائی اعداد سے آگے کی طرف گنتی کر سکیں گے، گنتی کی ترتیب میں اگلے عدد کی شناخت کر سکیں گے، 0 سے 10 تک آگے کی طرف گنتی کر سکیں گے، اور گنتی کو آگے بڑھا کر اعداد کے آسان مسائل حل کر سکیں گے۔",
    },

    // -------------------------------------------------------
    // 3. THEORY
    // -------------------------------------------------------
    {
      type: ContentBlockType.THEORY,
      order: 3,
      titleEn: "What Does Counting Forward Mean?",
      titleUr: "آگے کی طرف گنتی کرنے کا کیا مطلب ہے؟",
      contentEn:
        "When we count forward, we move through numbers in their usual counting order. Each new number is one greater than the number before it. For example, after 1 comes 2, after 2 comes 3, and after 3 comes 4. We can start counting forward from any number. If we start at 5, the next numbers are 6, 7, 8, and 9.",
      contentUr:
        "جب ہم آگے کی طرف گنتی کرتے ہیں تو ہم اعداد کی عام گنتی کی ترتیب میں آگے بڑھتے ہیں۔ ہر نیا عدد اپنے سے پہلے والے عدد سے ایک زیادہ ہوتا ہے۔ مثال کے طور پر 1 کے بعد 2، 2 کے بعد 3، اور 3 کے بعد 4 آتا ہے۔ ہم کسی بھی عدد سے آگے کی طرف گنتی شروع کر سکتے ہیں۔ اگر ہم 5 سے شروع کریں تو اگلے اعداد 6، 7، 8 اور 9 ہوں گے۔",
    },

    // -------------------------------------------------------
    // 4. DEFINITION
    // -------------------------------------------------------
    {
      type: ContentBlockType.DEFINITION,
      order: 4,
      titleEn: "The Next Number",
      titleUr: "اگلا عدد",
      contentEn:
        "The next number is the number that comes immediately after a given number when we count forward. To find the next number, add 1 to the starting number. For example, the next number after 4 is 5, the next number after 7 is 8, and the next number after 9 is 10.",
      contentUr:
        "اگلا عدد وہ عدد ہے جو کسی دیے گئے عدد کے فوراً بعد آگے کی طرف گنتی کرنے پر آتا ہے۔ اگلا عدد معلوم کرنے کے لیے ابتدائی عدد میں 1 جمع کرتے ہیں۔ مثال کے طور پر 4 کے بعد اگلا عدد 5 ہے، 7 کے بعد 8 ہے، اور 9 کے بعد 10 ہے۔",
    },

    // -------------------------------------------------------
    // 5. EXAMPLE
    // -------------------------------------------------------
    {
      type: ContentBlockType.EXAMPLE,
      order: 5,
      titleEn: "Counting Forward from 0 to 10",
      titleUr: "0 سے 10 تک آگے کی طرف گنتی",
      contentEn:
        "Starting at 0, count forward one number at a time: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10. Notice that each number is one greater than the number before it. If we start at 4 and count forward three numbers, we get 5, 6, and 7. If we start at 7 and count forward two numbers, we get 8 and 9.",
      contentUr:
        "0 سے شروع کرتے ہوئے ایک ایک عدد آگے کی طرف گنیں: 0، 1، 2، 3، 4، 5، 6، 7، 8، 9، 10۔ غور کریں کہ ہر عدد اپنے سے پہلے والے عدد سے ایک زیادہ ہے۔ اگر ہم 4 سے شروع کرکے تین اعداد آگے گنیں تو 5، 6 اور 7 آتے ہیں۔ اگر ہم 7 سے شروع کرکے دو اعداد آگے گنیں تو 8 اور 9 آتے ہیں۔",
    },

    // -------------------------------------------------------
    // 6. ACTIVITY
    // -------------------------------------------------------
    {
      type: ContentBlockType.ACTIVITY,
      order: 6,
      titleEn: "Practice Counting Forward",
      titleUr: "آگے کی طرف گنتی کی مشق",
      contentEn:
        "Choose a number from 0 to 10 and count forward aloud. Start with 2 and say the next five numbers. Then start with 5 and say the next three numbers. Finally, start with 7 and count forward until you reach 10. Write each sequence on paper and check that every number is one greater than the number before it.",
      contentUr:
        "0 سے 10 تک کوئی ایک عدد منتخب کریں اور بلند آواز سے آگے کی طرف گنتی کریں۔ 2 سے شروع کریں اور اگلے پانچ اعداد بولیں۔ پھر 5 سے شروع کریں اور اگلے تین اعداد بولیں۔ آخر میں 7 سے شروع کریں اور 10 تک آگے کی طرف گنتی کریں۔ ہر ترتیب کو کاغذ پر لکھیں اور جانچیں کہ ہر عدد اپنے سے پہلے والے عدد سے ایک زیادہ ہے۔",
    },

    // -------------------------------------------------------
    // 7. SUMMARY
    // -------------------------------------------------------
    {
      type: ContentBlockType.SUMMARY,
      order: 7,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "Counting forward means moving through numbers in their counting order. Each number is one greater than the number before it. We can start counting forward from any number. Counting forward helps us find the next number and continue a number sequence.",
      contentUr:
        "آگے کی طرف گنتی کا مطلب اعداد کی گنتی کی ترتیب میں آگے بڑھنا ہے۔ ہر عدد اپنے سے پہلے والے عدد سے ایک زیادہ ہوتا ہے۔ ہم کسی بھی عدد سے آگے کی طرف گنتی شروع کر سکتے ہیں۔ آگے کی طرف گنتی ہمیں اگلا عدد معلوم کرنے اور اعداد کی ترتیب کو جاری رکھنے میں مدد دیتی ہے۔",
    },

    // -------------------------------------------------------
    // 8. HOMEWORK
    // -------------------------------------------------------
    {
      type: ContentBlockType.HOMEWORK,
      order: 8,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Write five counting sequences. Start each sequence from a different number between 0 and 9 and count forward three numbers. For example, starting at 3 gives 3, 4, 5, 6. Then circle the starting number and underline the last number in each sequence.",
      contentUr:
        "آگے کی طرف گنتی کی پانچ ترتیبیں لکھیں۔ ہر ترتیب کو 0 سے 9 کے درمیان ایک مختلف عدد سے شروع کریں اور تین اعداد آگے گنیں۔ مثال کے طور پر 3 سے شروع کرنے پر 3، 4، 5، 6 آتے ہیں۔ پھر ہر ترتیب میں ابتدائی عدد کے گرد دائرہ لگائیں اور آخری عدد کے نیچے لکیر کھینچیں۔",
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
  // SUCCESS
  // =========================================================

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 08");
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