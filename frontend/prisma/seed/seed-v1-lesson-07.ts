import "dotenv/config";

import { ContentBlockType } from "../../lib/generated/prisma/client";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "number-words",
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
      "V1 Lesson 07 'number-words' not found. STOP."
    );
  }

  const blocks = [
    {
      type: ContentBlockType.HERO,
      order: 1,
      titleEn: "Number Words",
      titleUr: "اعداد کے نام",
      contentEn:
        "Number words are words we use to name numbers. Learning number words helps us connect written words with numerals and quantities.",
      contentUr:
        "اعداد کے نام وہ الفاظ ہیں جنہیں ہم اعداد کو نام دینے کے لیے استعمال کرتے ہیں۔ اعداد کے نام سیکھنے سے ہمیں الفاظ، ہندسوں اور مقدار کے درمیان تعلق سمجھنے میں مدد ملتی ہے۔",
    },

    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, students will be able to read and identify number words from zero to ten, connect number words with numerals, and connect number words with quantities.",
      contentUr:
        "اس سبق کے اختتام تک طلبہ صفر سے دس تک اعداد کے نام پڑھ اور پہچان سکیں گے، اعداد کے ناموں کو ہندسوں کے ساتھ ملا سکیں گے، اور اعداد کے ناموں کو متعلقہ مقدار کے ساتھ جوڑ سکیں گے۔",
    },

    {
      type: ContentBlockType.THEORY,
      order: 3,
      titleEn: "What Are Number Words?",
      titleUr: "اعداد کے نام کیا ہیں؟",
      contentEn:
        "A number word is a word that names a number. For example, the word one names the number 1, and the word five names the number 5. Number words let us describe numbers using language.",
      contentUr:
        "عدد کا نام وہ لفظ ہے جو کسی عدد کو ظاہر کرتا ہے۔ مثال کے طور پر لفظ one عدد 1 کا نام ہے اور لفظ five عدد 5 کا نام ہے۔ اعداد کے نام ہمیں زبان کے ذریعے اعداد کو بیان کرنے میں مدد دیتے ہیں۔",
    },

    {
      type: ContentBlockType.DEFINITION,
      order: 4,
      titleEn: "Number Words from 0 to 10",
      titleUr: "صفر سے دس تک اعداد کے نام",
      contentEn:
        "The number words from 0 to 10 are: 0 is zero, 1 is one, 2 is two, 3 is three, 4 is four, 5 is five, 6 is six, 7 is seven, 8 is eight, 9 is nine, and 10 is ten.",
      contentUr:
        "صفر سے دس تک اعداد کے نام یہ ہیں: 0 کو zero، 1 کو one، 2 کو two، 3 کو three، 4 کو four، 5 کو five، 6 کو six، 7 کو seven، 8 کو eight، 9 کو nine، اور 10 کو ten کہتے ہیں۔",
    },

    {
      type: ContentBlockType.EXAMPLE,
      order: 5,
      titleEn: "Numerals and Number Words",
      titleUr: "ہندسے اور اعداد کے نام",
      contentEn:
        "A numeral and a number word can represent the same number. For example, 3 and three represent the same number. Similarly, 7 and seven represent the same number. We can use objects to check the quantity represented by each number.",
      contentUr:
        "ایک ہندسہ اور عدد کا نام ایک ہی عدد کو ظاہر کر سکتے ہیں۔ مثال کے طور پر 3 اور three ایک ہی عدد کو ظاہر کرتے ہیں۔ اسی طرح 7 اور seven بھی ایک ہی عدد کو ظاہر کرتے ہیں۔ ہم اشیاء کی مدد سے ہر عدد کی مقدار کو بھی جانچ سکتے ہیں۔",
    },

    {
      type: ContentBlockType.ACTIVITY,
      order: 6,
      titleEn: "Match Number Words",
      titleUr: "اعداد کے نام ملائیں",
      contentEn:
        "Write the numerals from 0 to 10 on one side of a sheet of paper and their number words on the other side. Draw a line to match each numeral with its correct number word. Then read each pair aloud.",
      contentUr:
        "کاغذ کے ایک طرف 0 سے 10 تک ہندسے لکھیں اور دوسری طرف ان کے نام لکھیں۔ ہر ہندسے کو اس کے درست نام کے ساتھ لکیر کھینچ کر ملائیں۔ پھر ہر جوڑے کو بلند آواز سے پڑھیں۔",
    },

    {
      type: ContentBlockType.SUMMARY,
      order: 7,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "Number words are words used to name numbers. We can connect each number word with its numeral and quantity. Knowing number words from zero to ten helps us read, write, speak about, and understand numbers.",
      contentUr:
        "اعداد کے نام وہ الفاظ ہیں جو اعداد کو ظاہر کرنے کے لیے استعمال ہوتے ہیں۔ ہم ہر عدد کے نام کو اس کے ہندسے اور مقدار کے ساتھ جوڑ سکتے ہیں۔ صفر سے دس تک اعداد کے نام جاننا ہمیں اعداد کو پڑھنے، لکھنے، بولنے اور سمجھنے میں مدد دیتا ہے۔",
    },

    {
      type: ContentBlockType.HOMEWORK,
      order: 8,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Write the numerals from 0 to 10 and write the correct number word beside each one. Then read all the number words aloud twice.",
      contentUr:
        "0 سے 10 تک ہندسے لکھیں اور ہر ہندسے کے ساتھ اس کا درست نام لکھیں۔ پھر تمام اعداد کے نام دو مرتبہ بلند آواز سے پڑھیں۔",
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
  console.log(" IbrSkills V1 — Lesson 07");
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
  await prisma.$disconnect();
  process.exit(1);
});