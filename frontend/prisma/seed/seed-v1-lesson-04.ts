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
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "numbers-0-10",
      unit: {
        slug: "number-sense-and-counting",
      },
    },
  });

  if (!lesson) {
    throw new Error("Lesson 04 'numbers-0-10' not found.");
  }

  // Remove existing content blocks so the seed is safe to re-run.
  await prisma.contentBlock.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  const blocks: LessonBlock[] = [
    {
      type: ContentBlockType.HERO,
      order: 1,
      titleEn: "Numbers 0–10",
      titleUr: "اعداد 0 سے 10 تک",
      contentEn:
        "Numbers from 0 to 10 help us describe how many objects there are. We use these numbers when counting, comparing small groups, and talking about quantities.",
      contentUr:
        "0 سے 10 تک کے اعداد ہمیں بتانے میں مدد دیتے ہیں کہ کتنی چیزیں موجود ہیں۔ ہم ان اعداد کو گنتی کرنے، چھوٹے گروہوں کا موازنہ کرنے اور مقدار بیان کرنے کے لیے استعمال کرتے ہیں۔",
    },

    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, students will be able to identify the numbers 0 to 10, say them in order, connect each number with the quantity it represents, and recognize simple groups containing 0 to 10 objects.",
      contentUr:
        "اس سبق کے اختتام تک طلبہ 0 سے 10 تک کے اعداد کو پہچان سکیں گے، انہیں ترتیب سے بول سکیں گے، ہر عدد کو اس کی مقدار سے جوڑ سکیں گے، اور 0 سے 10 اشیاء پر مشتمل سادہ گروہوں کو پہچان سکیں گے۔",
    },

    {
      type: ContentBlockType.THEORY,
      order: 3,
      titleEn: "Numbers from 0 to 10",
      titleUr: "0 سے 10 تک کے اعداد",
      contentEn:
        "The numbers from 0 to 10 are 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, and 10. We use them to describe quantities. Zero means that there are no objects. One means there is one object, two means there are two objects, and so on. Ten means there are ten objects.",
      contentUr:
        "0 سے 10 تک کے اعداد یہ ہیں: 0، 1، 2، 3، 4، 5، 6، 7، 8، 9، اور 10۔ ہم ان اعداد کو مقدار بیان کرنے کے لیے استعمال کرتے ہیں۔ صفر کا مطلب ہے کہ کوئی چیز موجود نہیں۔ ایک کا مطلب ایک چیز، دو کا مطلب دو چیزیں، اور اسی طرح آگے۔ دس کا مطلب دس چیزیں ہیں۔",
    },

    {
      type: ContentBlockType.DEFINITION,
      order: 4,
      titleEn: "What Does Zero Mean?",
      titleUr: "صفر کا کیا مطلب ہے؟",
      contentEn:
        "Zero represents an empty group. If there are no pencils in a box, we can say there are 0 pencils. Zero tells us that the quantity is none.",
      contentUr:
        "صفر ایک خالی گروہ کی نمائندگی کرتا ہے۔ اگر کسی ڈبے میں کوئی پنسل نہ ہو تو ہم کہہ سکتے ہیں کہ وہاں 0 پنسلیں ہیں۔ صفر ہمیں بتاتا ہے کہ مقدار کوئی نہیں ہے۔",
    },

    {
      type: ContentBlockType.EXAMPLE,
      order: 5,
      titleEn: "Counting from 0 to 10",
      titleUr: "0 سے 10 تک گنتی",
      contentEn:
        "We can count forward from 0 to 10: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10. For example, if a table has 6 books, the number 6 tells us how many books are on the table. If there are no books, the number is 0.",
      contentUr:
        "ہم 0 سے 10 تک آگے گن سکتے ہیں: 0، 1، 2، 3، 4، 5، 6، 7، 8، 9، 10۔ مثال کے طور پر اگر ایک میز پر 6 کتابیں ہوں تو عدد 6 ہمیں بتاتا ہے کہ میز پر کتنی کتابیں ہیں۔ اگر کوئی کتاب نہ ہو تو عدد 0 ہوگا۔",
    },

    {
      type: ContentBlockType.ACTIVITY,
      order: 6,
      titleEn: "Find Numbers 0 to 10 Around You",
      titleUr: "اپنے اردگرد 0 سے 10 تک اعداد تلاش کریں",
      contentEn:
        "Choose small groups of objects around you. Make groups containing 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, and 10 objects. Count each group carefully and say the number that represents its quantity.",
      contentUr:
        "اپنے اردگرد موجود چیزوں کے چھوٹے گروہ منتخب کریں۔ 0، 1، 2، 3، 4، 5، 6، 7، 8، 9، اور 10 اشیاء کے گروہ بنائیں۔ ہر گروہ کو احتیاط سے گنیں اور وہ عدد بولیں جو اس کی مقدار کو ظاہر کرتا ہے۔",
    },

    {
      type: ContentBlockType.SUMMARY,
      order: 7,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "The numbers 0 to 10 are used to describe quantities. We can count objects from 0 through 10 and connect each number with the number of objects in a group. Zero means none, while 1 through 10 represent increasing quantities.",
      contentUr:
        "0 سے 10 تک کے اعداد مقدار بیان کرنے کے لیے استعمال ہوتے ہیں۔ ہم 0 سے 10 تک اشیاء گن سکتے ہیں اور ہر عدد کو کسی گروہ میں موجود اشیاء کی تعداد سے جوڑ سکتے ہیں۔ صفر کا مطلب کوئی نہیں، جبکہ 1 سے 10 تک کے اعداد بڑھتی ہوئی مقداروں کو ظاہر کرتے ہیں۔",
    },

    {
      type: ContentBlockType.HOMEWORK,
      order: 8,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Find groups of objects at home that contain different quantities from 0 to 10. Count each group and write the number that represents its quantity. Try to make at least five different groups.",
      contentUr:
        "گھر میں ایسی چیزوں کے گروہ تلاش کریں جن میں 0 سے 10 تک مختلف مقداریں ہوں۔ ہر گروہ کو گنیں اور وہ عدد لکھیں جو اس کی مقدار کو ظاہر کرتا ہے۔ کم از کم پانچ مختلف گروہ بنانے کی کوشش کریں۔",
    },
  ];

  for (const block of blocks) {
    await prisma.contentBlock.create({
      data: {
        lessonId: lesson.id,
        type: block.type,
        order: block.order,
        titleEn: block.titleEn,
        titleUr: block.titleUr,
        contentEn: block.contentEn,
        contentUr: block.contentUr,
      },
    });
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 04");
  console.log(" CONTENT SEED COMPLETE");
  console.log("==========================================");
  console.log(`Lesson : ${lesson.titleEn}`);
  console.log(`Slug   : ${lesson.slug}`);
  console.log(`Blocks : ${blocks.length}`);
  console.log("");
  console.log("==========================================");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ LESSON 04 CONTENT SEED FAILED");
  console.error(error);

  await prisma.$disconnect();
  process.exit(1);
});
