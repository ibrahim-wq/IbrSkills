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
  // FIND LESSON 11
  // =========================================================

  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "ordering-numbers",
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
      "V1 Lesson 11 'ordering-numbers' not found. STOP."
    );
  }

  // Safety check: this must actually be Lesson 11.
  if (lesson.order !== 11) {
    throw new Error(
      `Expected Lesson 11, but found order ${lesson.order}. STOP.`
    );
  }

  // =========================================================
  // LESSON CONTENT
  // =========================================================

  const blocks: LessonBlock[] = [
    // -------------------------------------------------------
    // BLOCK 1 — HERO
    // -------------------------------------------------------

    {
      type: ContentBlockType.HERO,
      order: 1,
      titleEn: "Ordering Numbers",
      titleUr: "اعداد کو ترتیب دینا",
      contentEn:
        "Ordering numbers means arranging numbers in a particular order. We can arrange numbers from smallest to greatest or from greatest to smallest. Ordering numbers helps us understand which numbers come first, which come later, and how numbers are related to one another.",
      contentUr:
        "اعداد کو ترتیب دینے کا مطلب ہے اعداد کو ایک خاص ترتیب میں رکھنا۔ ہم اعداد کو چھوٹے سے بڑے یا بڑے سے چھوٹے کی ترتیب میں رکھ سکتے ہیں۔ اعداد کو ترتیب دینے سے ہمیں سمجھنے میں مدد ملتی ہے کہ کون سا عدد پہلے آتا ہے، کون سا بعد میں آتا ہے، اور اعداد ایک دوسرے سے کیسے متعلق ہیں۔",
    },

    // -------------------------------------------------------
    // BLOCK 2 — OBJECTIVES
    // -------------------------------------------------------

    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, students will be able to arrange numbers from smallest to greatest, arrange numbers from greatest to smallest, identify the smallest and greatest number in a group, and use number order to solve simple problems.",
      contentUr:
        "اس سبق کے اختتام تک طلبہ اعداد کو چھوٹے سے بڑے کی ترتیب میں رکھ سکیں گے، اعداد کو بڑے سے چھوٹے کی ترتیب میں رکھ سکیں گے، کسی گروپ میں سب سے چھوٹے اور سب سے بڑے عدد کی شناخت کر سکیں گے، اور سادہ مسائل کو حل کرنے کے لیے اعداد کی ترتیب استعمال کر سکیں گے۔",
    },

    // -------------------------------------------------------
    // BLOCK 3 — THEORY
    // -------------------------------------------------------

    {
      type: ContentBlockType.THEORY,
      order: 3,
      titleEn: "What Does Ordering Numbers Mean?",
      titleUr: "اعداد کو ترتیب دینے کا کیا مطلب ہے؟",
      contentEn:
        "Ordering numbers means putting numbers in a planned sequence. When we order numbers from smallest to greatest, we begin with the number that has the least value and move toward the number that has the greatest value. For example, 2, 4, 6, 8 is in order from smallest to greatest. When we order numbers from greatest to smallest, we begin with the greatest value and move toward the smallest value. For example, 8, 6, 4, 2 is in order from greatest to smallest.",
      contentUr:
        "اعداد کو ترتیب دینے کا مطلب ہے اعداد کو ایک مقررہ ترتیب میں رکھنا۔ جب ہم اعداد کو چھوٹے سے بڑے کی ترتیب میں رکھتے ہیں تو ہم اس عدد سے شروع کرتے ہیں جس کی قدر سب سے کم ہو اور پھر بڑی قدر والے اعداد کی طرف جاتے ہیں۔ مثال کے طور پر 2، 4، 6، 8 چھوٹے سے بڑے کی ترتیب ہے۔ جب ہم اعداد کو بڑے سے چھوٹے کی ترتیب میں رکھتے ہیں تو ہم سب سے بڑی قدر والے عدد سے شروع کرتے ہیں اور پھر چھوٹی قدر والے اعداد کی طرف جاتے ہیں۔ مثال کے طور پر 8، 6، 4، 2 بڑے سے چھوٹے کی ترتیب ہے۔",
    },

    // -------------------------------------------------------
    // BLOCK 4 — DEFINITION
    // -------------------------------------------------------

    {
      type: ContentBlockType.DEFINITION,
      order: 4,
      titleEn: "Smallest and Greatest",
      titleUr: "سب سے چھوٹا اور سب سے بڑا",
      contentEn:
        "The smallest number is the number with the least value in a group. The greatest number is the number with the most value in a group. For example, in the group 3, 7, 5, and 2, the smallest number is 2 and the greatest number is 7. We can find the smallest and greatest numbers by comparing their values.",
      contentUr:
        "سب سے چھوٹا عدد وہ عدد ہے جس کی قدر کسی گروپ میں سب سے کم ہو۔ سب سے بڑا عدد وہ عدد ہے جس کی قدر کسی گروپ میں سب سے زیادہ ہو۔ مثال کے طور پر 3، 7، 5 اور 2 کے گروپ میں سب سے چھوٹا عدد 2 اور سب سے بڑا عدد 7 ہے۔ ہم اعداد کی قدروں کا موازنہ کرکے سب سے چھوٹے اور سب سے بڑے عدد کو تلاش کر سکتے ہیں۔",
    },

    // -------------------------------------------------------
    // BLOCK 5 — EXAMPLE
    // -------------------------------------------------------

    {
      type: ContentBlockType.EXAMPLE,
      order: 5,
      titleEn: "Ordering Numbers from Smallest to Greatest",
      titleUr: "اعداد کو چھوٹے سے بڑے کی ترتیب میں رکھنا",
      contentEn:
        "Suppose we have the numbers 6, 2, 9, and 4. First, find the smallest number. It is 2. Next comes 4, then 6, and finally 9. Therefore, the numbers from smallest to greatest are 2, 4, 6, 9. Now reverse the order to arrange them from greatest to smallest: 9, 6, 4, 2.",
      contentUr:
        "فرض کریں ہمارے پاس 6، 2، 9 اور 4 اعداد ہیں۔ سب سے پہلے سب سے چھوٹا عدد تلاش کریں۔ وہ 2 ہے۔ اس کے بعد 4، پھر 6، اور آخر میں 9 آتا ہے۔ اس لیے چھوٹے سے بڑے کی ترتیب 2، 4، 6، 9 ہے۔ اب اسی ترتیب کو الٹ کر بڑے سے چھوٹے کی ترتیب بنائیں: 9، 6، 4، 2۔",
    },

    // -------------------------------------------------------
    // BLOCK 6 — ACTIVITY
    // -------------------------------------------------------

    {
      type: ContentBlockType.ACTIVITY,
      order: 6,
      titleEn: "Practice Ordering Numbers",
      titleUr: "اعداد کو ترتیب دینے کی مشق",
      contentEn:
        "Practice with the following numbers: 5, 1, 8, 3, and 6. First, arrange them from smallest to greatest. Then arrange the same numbers from greatest to smallest. After that, identify the smallest number and the greatest number. Check your work by making sure each number moves in the correct direction.",
      contentUr:
        "درج ذیل اعداد کے ساتھ مشق کریں: 5، 1، 8، 3 اور 6۔ پہلے انہیں چھوٹے سے بڑے کی ترتیب میں رکھیں۔ پھر انہی اعداد کو بڑے سے چھوٹے کی ترتیب میں رکھیں۔ اس کے بعد سب سے چھوٹے اور سب سے بڑے عدد کی شناخت کریں۔ اپنے جواب کو یہ دیکھ کر چیک کریں کہ ہر عدد درست سمت میں ترتیب دیا گیا ہے۔",
    },

    // -------------------------------------------------------
    // BLOCK 7 — SUMMARY
    // -------------------------------------------------------

    {
      type: ContentBlockType.SUMMARY,
      order: 7,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "Ordering numbers means arranging numbers in a particular order. From smallest to greatest, we begin with the least value and move toward the greatest value. From greatest to smallest, we begin with the greatest value and move toward the least value. We can use comparison to find the smallest and greatest numbers before arranging a group of numbers.",
      contentUr:
        "اعداد کو ترتیب دینے کا مطلب ہے اعداد کو ایک خاص ترتیب میں رکھنا۔ چھوٹے سے بڑے کی ترتیب میں ہم سب سے کم قدر سے شروع کرکے سب سے زیادہ قدر کی طرف جاتے ہیں۔ بڑے سے چھوٹے کی ترتیب میں ہم سب سے زیادہ قدر سے شروع کرکے سب سے کم قدر کی طرف جاتے ہیں۔ کسی گروپ کے اعداد کو ترتیب دینے سے پہلے ہم موازنے کے ذریعے سب سے چھوٹے اور سب سے بڑے عدد کو تلاش کر سکتے ہیں۔",
    },

    // -------------------------------------------------------
    // BLOCK 8 — HOMEWORK
    // -------------------------------------------------------

    {
      type: ContentBlockType.HOMEWORK,
      order: 8,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Write the following numbers: 7, 2, 9, 4, and 1. Arrange them from smallest to greatest and then from greatest to smallest. Circle the smallest number and underline the greatest number. Finally, create one more group of five numbers between 0 and 10 and arrange them in both orders.",
      contentUr:
        "درج ذیل اعداد لکھیں: 7، 2، 9، 4 اور 1۔ انہیں پہلے چھوٹے سے بڑے اور پھر بڑے سے چھوٹے کی ترتیب میں رکھیں۔ سب سے چھوٹے عدد کے گرد دائرہ لگائیں اور سب سے بڑے عدد کے نیچے لکیر کھینچیں۔ آخر میں 0 اور 10 کے درمیان پانچ مزید اعداد کا ایک گروپ بنائیں اور انہیں دونوں ترتیبوں میں رکھیں۔",
    },
  ];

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
  console.log(" IbrSkills V1 — Lesson 11");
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
  console.error("❌ LESSON CONTENT SEED FAILED");
  console.error("==========================================");
  console.error(error);

  await prisma.$disconnect();

  process.exit(1);
});