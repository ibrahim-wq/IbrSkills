import "dotenv/config";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "reading-numerals",
      unit: {
        slug: "number-sense-and-counting",
      },
    },
  });

  if (!lesson) {
    throw new Error("Lesson 05 'reading-numerals' not found.");
  }

  // Remove existing content blocks so the seed is safe to re-run.
  await prisma.contentBlock.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  const blocks = [
    {
      type: "HERO" as const,
      order: 1,
      titleEn: "Reading Numerals",
      titleUr: "عددی علامات پڑھنا",
      contentEn:
        "A numeral is a written symbol that represents a number. Learning to read numerals helps us understand written numbers and connect them with quantities.",
      contentUr:
        "عددی علامت ایک تحریری نشان ہے جو کسی عدد کو ظاہر کرتی ہے۔ عددی علامات پڑھنا ہمیں تحریری اعداد کو سمجھنے اور انہیں مقداروں سے جوڑنے میں مدد دیتا ہے۔",
    },

    {
      type: "OBJECTIVES" as const,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, students will be able to recognize and read numerals from 0 to 10, connect written numerals with quantities, and distinguish between different numerals.",
      contentUr:
        "اس سبق کے اختتام تک طلبہ 0 سے 10 تک عددی علامات کو پہچان اور پڑھ سکیں گے، تحریری عددی علامات کو مقداروں سے جوڑ سکیں گے، اور مختلف عددی علامات میں فرق کر سکیں گے۔",
    },

    {
      type: "THEORY" as const,
      order: 3,
      titleEn: "What Is a Numeral?",
      titleUr: "عددی علامت کیا ہے؟",
      contentEn:
        "A numeral is a written way to show a number. For example, 3 is the numeral we use to write the number three, and 7 is the numeral we use to write the number seven. Numerals allow us to see and communicate numbers in written form.",
      contentUr:
        "عددی علامت کسی عدد کو تحریری شکل میں ظاہر کرنے کا طریقہ ہے۔ مثال کے طور پر 3 وہ عددی علامت ہے جس سے تین کو لکھا جاتا ہے، جبکہ 7 سے سات کو لکھا جاتا ہے۔ عددی علامات ہمیں اعداد کو تحریری شکل میں دیکھنے اور دوسروں تک پہنچانے میں مدد دیتی ہیں۔",
    },

    {
      type: "DEFINITION" as const,
      order: 4,
      titleEn: "Reading Numerals from 0 to 10",
      titleUr: "0 سے 10 تک عددی علامات پڑھنا",
      contentEn:
        "We can read the numerals from 0 to 10 as follows: 0 is zero, 1 is one, 2 is two, 3 is three, 4 is four, 5 is five, 6 is six, 7 is seven, 8 is eight, 9 is nine, and 10 is ten.",
      contentUr:
        "ہم 0 سے 10 تک عددی علامات کو اس طرح پڑھتے ہیں: 0 صفر، 1 ایک، 2 دو، 3 تین، 4 چار، 5 پانچ، 6 چھ، 7 سات، 8 آٹھ، 9 نو، اور 10 دس ہے۔",
    },

    {
      type: "EXAMPLE" as const,
      order: 5,
      titleEn: "Numerals and Quantities",
      titleUr: "عددی علامات اور مقداریں",
      contentEn:
        "A written numeral can represent the quantity of objects in a group. If we see 4 apples, the numeral 4 represents the number of apples. If we see 8 books, the numeral 8 represents the number of books. The written numeral and the quantity describe the same number.",
      contentUr:
        "ایک تحریری عددی علامت کسی گروہ میں موجود اشیاء کی مقدار کو ظاہر کر سکتی ہے۔ اگر ہمیں 4 سیب نظر آئیں تو عددی علامت 4 سیبوں کی تعداد کو ظاہر کرتی ہے۔ اگر 8 کتابیں ہوں تو عددی علامت 8 کتابوں کی تعداد کو ظاہر کرتی ہے۔ تحریری عددی علامت اور مقدار ایک ہی عدد کو ظاہر کرتے ہیں۔",
    },

    {
      type: "ACTIVITY" as const,
      order: 6,
      titleEn: "Read Numerals Around You",
      titleUr: "اپنے اردگرد عددی علامات پڑھیں",
      contentEn:
        "Look around your home or classroom for written numerals. Find numerals such as 1, 2, 5, or 10. Say each numeral aloud and explain what number it represents. If possible, match each numeral with the same number of objects.",
      contentUr:
        "اپنے گھر یا کلاس روم میں لکھی ہوئی عددی علامات تلاش کریں۔ 1، 2، 5 یا 10 جیسی عددی علامات تلاش کریں۔ ہر عددی علامت کو بلند آواز سے پڑھیں اور بتائیں کہ وہ کون سا عدد ظاہر کرتی ہے۔ اگر ممکن ہو تو ہر عددی علامت کو اتنی ہی تعداد میں موجود اشیاء کے ساتھ ملائیں۔",
    },

    {
      type: "SUMMARY" as const,
      order: 7,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "Numerals are written symbols used to represent numbers. We can read numerals from 0 to 10 and connect each written numeral with the quantity it represents. Reading numerals helps us understand numbers when we see them in books, signs, clocks, prices, and other everyday situations.",
      contentUr:
        "عددی علامات وہ تحریری نشان ہیں جو اعداد کو ظاہر کرتی ہیں۔ ہم 0 سے 10 تک عددی علامات پڑھ سکتے ہیں اور ہر تحریری عددی علامت کو اس کی ظاہر کردہ مقدار سے جوڑ سکتے ہیں۔ عددی علامات پڑھنے کی مہارت ہمیں کتابوں، نشانات، گھڑیوں، قیمتوں اور روزمرہ کی دوسری صورتِ حال میں اعداد سمجھنے میں مدد دیتی ہے۔",
    },

    {
      type: "HOMEWORK" as const,
      order: 8,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Find at least five numerals in your home or neighborhood. Write each numeral, read it aloud, and write the number name. Then find or draw a group of objects that matches each numeral.",
      contentUr:
        "اپنے گھر یا اردگرد کم از کم پانچ عددی علامات تلاش کریں۔ ہر عددی علامت لکھیں، اسے بلند آواز سے پڑھیں اور اس کا نام لکھیں۔ پھر ہر عددی علامت کے مطابق اتنی ہی تعداد میں اشیاء تلاش کریں یا بنائیں۔",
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
  console.log(" IbrSkills V1 — Lesson 05");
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