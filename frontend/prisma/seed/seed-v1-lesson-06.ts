import "dotenv/config";
import { ContentBlockType } from "../../lib/generated/prisma/client";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "writing-numbers",
      unit: {
        slug: "number-sense-and-counting",
      },
    },
  });

  if (!lesson) {
    throw new Error(
      "Lesson 06 'writing-numbers' not found."
    );
  }

  // Remove existing content blocks so the seed is safe to re-run.
  await prisma.contentBlock.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  const blocks = [
    {
      type: ContentBlockType.HERO,
      order: 1,
      titleEn: "Writing Numbers",
      titleUr: "اعداد لکھنا",
      contentEn:
        "Writing numbers means using written numerals to show quantities. Learning to write numbers clearly helps us record, communicate, and use numbers in everyday situations.",
      contentUr:
        "اعداد لکھنے کا مطلب مقدار کو ظاہر کرنے کے لیے تحریری ہندسوں کا استعمال کرنا ہے۔ اعداد کو واضح طور پر لکھنا سیکھنے سے ہمیں مقدار کو لکھنے، بیان کرنے اور روزمرہ کے حالات میں اعداد استعمال کرنے میں مدد ملتی ہے۔",
    },

    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, students will be able to recognize and write the numerals from 0 to 10, form each numeral clearly, and connect written numerals with the quantities they represent.",
      contentUr:
        "اس سبق کے اختتام تک طلبہ 0 سے 10 تک کے ہندسوں کو پہچان اور لکھ سکیں گے، ہر ہندسے کو واضح طور پر بنا سکیں گے، اور لکھے ہوئے ہندسوں کو ان کی ظاہر کردہ مقدار سے جوڑ سکیں گے۔",
    },

    {
      type: ContentBlockType.THEORY,
      order: 3,
      titleEn: "How to Write Numbers",
      titleUr: "اعداد کیسے لکھتے ہیں؟",
      contentEn:
        "Numbers can be written using numerals. The numerals from 0 to 10 are 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, and 10. Each numeral has its own written form. We should write each numeral carefully so that it can be recognized easily.",
      contentUr:
        "اعداد کو ہندسوں کی مدد سے لکھا جا سکتا ہے۔ 0 سے 10 تک کے ہندسے یہ ہیں: 0، 1، 2، 3، 4، 5، 6، 7، 8، 9، اور 10۔ ہر ہندسے کی اپنی تحریری شکل ہوتی ہے۔ ہمیں ہر ہندسہ احتیاط سے لکھنا چاہیے تاکہ اسے آسانی سے پہچانا جا سکے۔",
    },

    {
      type: ContentBlockType.DEFINITION,
      order: 4,
      titleEn: "Numeral Formation",
      titleUr: "ہندسوں کی تشکیل",
      contentEn:
        "Numeral formation means making the written shape of a numeral correctly. For example, the numeral 3 must have the correct curved shape, while the numeral 7 must have its correct straight-line form. Writing carefully helps keep numerals clear and readable.",
      contentUr:
        "ہندسے کی تشکیل سے مراد کسی ہندسے کی تحریری شکل کو درست طریقے سے بنانا ہے۔ مثال کے طور پر ہندسہ 3 درست خم دار شکل میں لکھا جاتا ہے، جبکہ ہندسہ 7 اپنی درست سیدھی لکیروں کی شکل میں لکھا جاتا ہے۔ احتیاط سے لکھنے سے ہندسے واضح اور پڑھنے کے قابل رہتے ہیں۔",
    },

    {
      type: ContentBlockType.EXAMPLE,
      order: 5,
      titleEn: "Writing Numbers 0 to 10",
      titleUr: "0 سے 10 تک اعداد لکھنا",
      contentEn:
        "We can practice writing the numbers in order: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, and 10. For example, if there are five pencils, we can write the numeral 5 to record their quantity. If there are ten books, we can write 10.",
      contentUr:
        "ہم اعداد کو ترتیب سے لکھنے کی مشق کر سکتے ہیں: 0، 1، 2، 3، 4، 5، 6، 7، 8، 9، اور 10۔ مثال کے طور پر اگر پانچ پنسلیں ہوں تو ان کی مقدار لکھنے کے لیے ہم ہندسہ 5 لکھ سکتے ہیں۔ اگر دس کتابیں ہوں تو ہم 10 لکھ سکتے ہیں۔",
    },

    {
      type: ContentBlockType.ACTIVITY,
      order: 6,
      titleEn: "Practice Writing Numbers",
      titleUr: "اعداد لکھنے کی مشق",
      contentEn:
        "Take a sheet of paper and write each numeral from 0 to 10 several times. Start with 0 and continue in order to 10. After writing each numeral, say its number name aloud and think about the quantity it represents. Check that every numeral is clear and easy to read.",
      contentUr:
        "کاغذ کی ایک شیٹ لیں اور 0 سے 10 تک ہر ہندسے کو کئی مرتبہ لکھیں۔ 0 سے شروع کریں اور ترتیب سے 10 تک جائیں۔ ہر ہندسہ لکھنے کے بعد اس کا نام بلند آواز سے بولیں اور سوچیں کہ یہ کتنی مقدار کو ظاہر کرتا ہے۔ دیکھیں کہ ہر ہندسہ واضح اور آسانی سے پڑھنے کے قابل ہو۔",
    },

    {
      type: ContentBlockType.SUMMARY,
      order: 7,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "Writing numbers means representing numbers with written numerals. We can write the numerals from 0 to 10 and use them to record quantities. Clear and careful writing helps other people recognize the numbers we write.",
      contentUr:
        "اعداد لکھنے کا مطلب اعداد کو تحریری ہندسوں کے ذریعے ظاہر کرنا ہے۔ ہم 0 سے 10 تک کے ہندسے لکھ سکتے ہیں اور انہیں مقدار درج کرنے کے لیے استعمال کر سکتے ہیں۔ واضح اور احتیاط سے لکھنے سے دوسرے لوگ ہمارے لکھے ہوئے اعداد کو آسانی سے پہچان سکتے ہیں۔",
    },

    {
      type: ContentBlockType.HOMEWORK,
      order: 8,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Write the numerals from 0 to 10 three times each. Then choose five groups of objects around your home, count the objects in each group, and write the numeral that represents each quantity.",
      contentUr:
        "0 سے 10 تک ہر ہندسے کو تین مرتبہ لکھیں۔ پھر گھر میں موجود اشیاء کے پانچ مختلف گروہ منتخب کریں، ہر گروہ میں موجود اشیاء کو گنیں، اور ہر مقدار کو ظاہر کرنے والا ہندسہ لکھیں۔",
    },
  ] satisfies Array<{
    type: ContentBlockType;
    order: number;
    titleEn: string;
    titleUr: string;
    contentEn: string;
    contentUr: string;
  }>;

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
  console.log(" IbrSkills V1 — Lesson 06");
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
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});