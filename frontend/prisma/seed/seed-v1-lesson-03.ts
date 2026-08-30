import "dotenv/config";
import { prisma } from "../../lib/prisma";
import { ContentBlockType } from "../../lib/generated/prisma/client";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "counting-objects",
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
      "V1 Lesson 03 'counting-objects' not found. STOP."
    );
  }

  const blocks = [
    {
      type: ContentBlockType.HERO,
      order: 1,
      titleEn: "Counting Objects",
      titleUr: "چیزیں گننا",
      contentEn:
        "Counting helps us find out how many objects are in a group. We can count toys, books, pencils, people, fruits, and many other things.",
      contentUr:
        "گنتی ہمیں یہ معلوم کرنے میں مدد دیتی ہے کہ کسی گروپ میں کتنی چیزیں موجود ہیں۔ ہم کھلونوں، کتابوں، پنسلوں، لوگوں، پھلوں اور بہت سی دوسری چیزوں کو گن سکتے ہیں۔",
    },

    {
      type: ContentBlockType.OBJECTIVES,
      order: 2,
      titleEn: "Learning Objectives",
      titleUr: "سیکھنے کے مقاصد",
      contentEn:
        "By the end of this lesson, students will be able to count objects one by one, connect a number with the quantity it represents, and use counting to find how many objects are in a group.",
      contentUr:
        "اس سبق کے اختتام تک طلبہ ایک ایک کرکے چیزوں کو گن سکیں گے، کسی عدد کو اس مقدار سے جوڑ سکیں گے جس کی وہ نمائندگی کرتا ہے، اور گنتی کے ذریعے کسی گروپ میں موجود چیزوں کی تعداد معلوم کر سکیں گے۔",
    },

    {
      type: ContentBlockType.THEORY,
      order: 3,
      titleEn: "How Counting Works",
      titleUr: "گنتی کیسے کام کرتی ہے؟",
      contentEn:
        "When we count a group of objects, we say the counting numbers in order. We match one number with one object. The last number we say tells us how many objects are in the group. For example, if we count four pencils as 1, 2, 3, 4, there are four pencils.",
      contentUr:
        "جب ہم چیزوں کے کسی گروپ کو گنتے ہیں تو ہم گنتی کے اعداد ترتیب سے بولتے ہیں۔ ہم ہر عدد کو ایک چیز کے ساتھ ملاتے ہیں۔ آخر میں بولا جانے والا عدد ہمیں بتاتا ہے کہ گروپ میں کتنی چیزیں ہیں۔ مثال کے طور پر اگر ہم چار پنسلوں کو 1، 2، 3، 4 گنیں تو وہاں چار پنسلیں ہیں۔",
    },

    {
      type: ContentBlockType.DEFINITION,
      order: 4,
      titleEn: "What Is Counting?",
      titleUr: "گنتی کیا ہے؟",
      contentEn:
        "Counting is the process of finding the number of objects in a group by matching counting numbers with objects one at a time.",
      contentUr:
        "گنتی کسی گروپ میں موجود چیزوں کی تعداد معلوم کرنے کا عمل ہے جس میں ہر چیز کے ساتھ ایک ایک کرکے گنتی کے اعداد ملائے جاتے ہیں۔",
    },

    {
      type: ContentBlockType.EXAMPLE,
      order: 5,
      titleEn: "Counting Examples",
      titleUr: "گنتی کی مثالیں",
      contentEn:
        "Suppose there are three apples. Point to each apple once while saying 1, 2, 3. The last number is 3, so there are three apples. If there are five books, counting them as 1, 2, 3, 4, 5 tells us that there are five books.",
      contentUr:
        "فرض کریں تین سیب ہیں۔ ہر سیب کی طرف ایک مرتبہ اشارہ کرتے ہوئے 1، 2، 3 کہیں۔ آخری عدد 3 ہے، اس لیے وہاں تین سیب ہیں۔ اگر پانچ کتابیں ہوں تو 1، 2، 3، 4، 5 گننے سے معلوم ہوتا ہے کہ وہاں پانچ کتابیں ہیں۔",
    },

    {
      type: ContentBlockType.ACTIVITY,
      order: 6,
      titleEn: "Count Objects Around You",
      titleUr: "اپنے اردگرد چیزیں گنیں",
      contentEn:
        "Choose a small group of objects around you, such as pencils, books, toys, or cups. Count each object once. Write the numbers in order and then write the total number of objects you counted.",
      contentUr:
        "اپنے اردگرد موجود چیزوں کا ایک چھوٹا گروپ منتخب کریں، جیسے پنسلیں، کتابیں، کھلونے یا کپ۔ ہر چیز کو ایک مرتبہ گنیں۔ اعداد کو ترتیب سے لکھیں اور پھر ان چیزوں کی کل تعداد لکھیں جنہیں آپ نے گنا ہے۔",
    },

    {
      type: ContentBlockType.SUMMARY,
      order: 7,
      titleEn: "Lesson Summary",
      titleUr: "سبق کا خلاصہ",
      contentEn:
        "Counting helps us find how many objects are in a group. We count objects one at a time and say the counting numbers in order. The last number tells us the total number of objects.",
      contentUr:
        "گنتی ہمیں یہ معلوم کرنے میں مدد دیتی ہے کہ کسی گروپ میں کتنی چیزیں ہیں۔ ہم چیزوں کو ایک ایک کرکے گنتے ہیں اور اعداد کو ترتیب سے بولتے ہیں۔ آخری عدد چیزوں کی کل تعداد بتاتا ہے۔",
    },

    {
      type: ContentBlockType.HOMEWORK,
      order: 8,
      titleEn: "Homework",
      titleUr: "گھر کا کام",
      contentEn:
        "Find five different groups of objects at home. Count the objects in each group and write the total number for each group.",
      contentUr:
        "گھر میں چیزوں کے پانچ مختلف گروپس تلاش کریں۔ ہر گروپ میں موجود چیزوں کو گنیں اور ہر گروپ کی کل تعداد لکھیں۔",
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
  console.log(" IbrSkills V1 — Lesson 03");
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
