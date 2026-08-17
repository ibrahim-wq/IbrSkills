import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import {
  ContentBlockType,
  PrismaClient,
} from "../../lib/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

const lessonsContent = [
  {
    slug: "what-are-numbers",
    blocks: [
      {
        type: ContentBlockType.HERO,
        order: 1,
        titleEn: "What are Numbers?",
        titleUr: "اعداد کیا ہیں؟",
        contentEn:
          "Numbers are mathematical symbols used for counting, measuring, and representing quantities.",
        contentUr:
          "اعداد ریاضیاتی علامات ہیں جن کا استعمال گنتی، پیمائش اور مقدار ظاہر کرنے کے لیے کیا جاتا ہے۔",
      },
      {
        type: ContentBlockType.OBJECTIVES,
        order: 2,
        titleEn: "Learning Objectives",
        titleUr: "سیکھنے کے مقاصد",
        contentEn:
          "Students will learn the basic concept of numbers and understand their importance in mathematics.",
        contentUr:
          "طلبہ اعداد کے بنیادی تصور اور ریاضی میں ان کی اہمیت کو سمجھیں گے۔",
      },
      {
        type: ContentBlockType.THEORY,
        order: 3,
        titleEn: "Introduction to Numbers",
        titleUr: "اعداد کا تعارف",
        contentEn:
          "Numbers help us count objects, measure things, compare values, and solve mathematical problems.",
        contentUr:
          "اعداد ہمیں چیزیں گننے، پیمائش کرنے، مقداروں کا موازنہ کرنے اور ریاضی کے مسائل حل کرنے میں مدد دیتے ہیں۔",
      },
      {
        type: ContentBlockType.EXAMPLE,
        order: 4,
        titleEn: "Real Life Examples",
        titleUr: "حقیقی زندگی کی مثالیں",
        contentEn:
          "We use numbers when counting money, checking time, measuring distance, and calculating quantities.",
        contentUr:
          "ہم پیسے گننے، وقت دیکھنے، فاصلہ ناپنے اور مقدار معلوم کرنے میں اعداد استعمال کرتے ہیں۔",
      },
      {
        type: ContentBlockType.ACTIVITY,
        order: 5,
        titleEn: "Practice Activity",
        titleUr: "مشق",
        contentEn:
          "Find ten examples of numbers used around you and write them down.",
        contentUr:
          "اپنے اردگرد اعداد کے دس استعمال تلاش کریں اور لکھیں۔",
      },
      {
        type: ContentBlockType.SUMMARY,
        order: 6,
        titleEn: "Lesson Summary",
        titleUr: "سبق کا خلاصہ",
        contentEn:
          "Numbers are the foundation of mathematics and are used in almost every field of life.",
        contentUr:
          "اعداد ریاضی کی بنیاد ہیں اور زندگی کے تقریباً ہر شعبے میں استعمال ہوتے ہیں۔",
      },
      {
        type: ContentBlockType.HOMEWORK,
        order: 7,
        titleEn: "Homework",
        titleUr: "گھر کا کام",
        contentEn:
          "Write five daily life situations where numbers are required.",
        contentUr:
          "روزمرہ زندگی کی پانچ ایسی صورتحال لکھیں جہاں اعداد کی ضرورت ہوتی ہے۔",
      },
    ],
  },

  {
    slug: "types-of-numbers",
    blocks: [
      {
        type: ContentBlockType.HERO,
        order: 1,
        titleEn: "Types of Numbers",
        titleUr: "اعداد کی اقسام",
        contentEn:
          "Numbers can be classified into different types according to their properties and uses.",
        contentUr:
          "اعداد کو ان کی خصوصیات اور استعمال کے مطابق مختلف اقسام میں تقسیم کیا جا سکتا ہے۔",
      },
      {
        type: ContentBlockType.OBJECTIVES,
        order: 2,
        titleEn: "Learning Objectives",
        titleUr: "سیکھنے کے مقاصد",
        contentEn:
          "Students will learn about natural numbers, whole numbers, integers, and other common number types.",
        contentUr:
          "طلبہ قدرتی اعداد، صحیح اعداد اور دیگر عام اقسام کے اعداد کے بارے میں سیکھیں گے۔",
      },
      {
        type: ContentBlockType.THEORY,
        order: 3,
        titleEn: "Common Types of Numbers",
        titleUr: "اعداد کی عام اقسام",
        contentEn:
          "Natural numbers are 1, 2, 3, and so on. Whole numbers include 0 along with the natural numbers. Integers include positive numbers, negative numbers, and zero.",
        contentUr:
          "قدرتی اعداد 1، 2، 3 وغیرہ ہیں۔ صحیح غیر منفی اعداد میں 0 بھی شامل ہوتا ہے۔ صحیح اعداد میں مثبت اعداد، منفی اعداد اور صفر شامل ہوتے ہیں۔",
      },
      {
        type: ContentBlockType.EXAMPLE,
        order: 4,
        titleEn: "Examples",
        titleUr: "مثالیں",
        contentEn:
          "Examples of natural numbers are 1, 5, and 20. Examples of whole numbers are 0, 4, and 10. Examples of integers are -3, 0, and 7.",
        contentUr:
          "قدرتی اعداد کی مثالیں 1، 5 اور 20 ہیں۔ صحیح غیر منفی اعداد کی مثالیں 0، 4 اور 10 ہیں۔ صحیح اعداد کی مثالیں -3، 0 اور 7 ہیں۔",
      },
      {
        type: ContentBlockType.ACTIVITY,
        order: 5,
        titleEn: "Practice Activity",
        titleUr: "مشق",
        contentEn:
          "Classify these numbers as natural numbers, whole numbers, or integers: 0, 3, -5, 8.",
        contentUr:
          "ان اعداد کو قدرتی اعداد، صحیح غیر منفی اعداد یا صحیح اعداد میں تقسیم کریں: 0، 3، -5، 8۔",
      },
      {
        type: ContentBlockType.SUMMARY,
        order: 6,
        titleEn: "Lesson Summary",
        titleUr: "سبق کا خلاصہ",
        contentEn:
          "Different types of numbers help us describe different mathematical situations.",
        contentUr:
          "اعداد کی مختلف اقسام مختلف ریاضیاتی صورتحال کو بیان کرنے میں ہماری مدد کرتی ہیں۔",
      },
      {
        type: ContentBlockType.HOMEWORK,
        order: 7,
        titleEn: "Homework",
        titleUr: "گھر کا کام",
        contentEn:
          "Write five examples of natural numbers, five whole numbers, and five integers.",
        contentUr:
          "قدرتی اعداد کی پانچ، صحیح غیر منفی اعداد کی پانچ اور صحیح اعداد کی پانچ مثالیں لکھیں۔",
      },
    ],
  },

  {
    slug: "even-and-odd-numbers",
    blocks: [
      {
        type: ContentBlockType.HERO,
        order: 1,
        titleEn: "Even and Odd Numbers",
        titleUr: "جفت اور طاق اعداد",
        contentEn:
          "Numbers can be classified as even or odd based on whether they can be divided by 2 without a remainder.",
        contentUr:
          "اعداد کو جفت یا طاق اس بنیاد پر تقسیم کیا جاتا ہے کہ آیا وہ 2 سے بغیر باقی کے تقسیم ہوتے ہیں یا نہیں۔",
      },
      {
        type: ContentBlockType.OBJECTIVES,
        order: 2,
        titleEn: "Learning Objectives",
        titleUr: "سیکھنے کے مقاصد",
        contentEn:
          "Students will learn how to identify even and odd numbers and understand their basic properties.",
        contentUr:
          "طلبہ جفت اور طاق اعداد کو پہچاننا اور ان کی بنیادی خصوصیات سمجھنا سیکھیں گے۔",
      },
      {
        type: ContentBlockType.THEORY,
        order: 3,
        titleEn: "Even Numbers",
        titleUr: "جفت اعداد",
        contentEn:
          "An even number can be divided by 2 exactly. Examples include 2, 4, 6, 8, and 10.",
        contentUr:
          "جفت عدد 2 سے مکمل طور پر تقسیم ہو جاتا ہے۔ مثالیں 2، 4، 6، 8 اور 10 ہیں۔",
      },
      {
        type: ContentBlockType.EXAMPLE,
        order: 4,
        titleEn: "Odd Numbers",
        titleUr: "طاق اعداد",
        contentEn:
          "An odd number cannot be divided by 2 exactly. Examples include 1, 3, 5, 7, and 9.",
        contentUr:
          "طاق عدد 2 سے مکمل طور پر تقسیم نہیں ہوتا۔ مثالیں 1، 3، 5، 7 اور 9 ہیں۔",
      },
      {
        type: ContentBlockType.ACTIVITY,
        order: 5,
        titleEn: "Practice Activity",
        titleUr: "مشق",
        contentEn:
          "Identify which of these numbers are even and which are odd: 12, 15, 18, 21, 24, 27.",
        contentUr:
          "بتائیں کہ ان میں سے کون سے اعداد جفت اور کون سے طاق ہیں: 12، 15، 18، 21، 24، 27۔",
      },
      {
        type: ContentBlockType.SUMMARY,
        order: 6,
        titleEn: "Lesson Summary",
        titleUr: "سبق کا خلاصہ",
        contentEn:
          "Even numbers are divisible by 2, while odd numbers leave a remainder of 1 when divided by 2.",
        contentUr:
          "جفت اعداد 2 سے تقسیم ہو جاتے ہیں جبکہ طاق اعداد کو 2 سے تقسیم کرنے پر باقی 1 رہتا ہے۔",
      },
      {
        type: ContentBlockType.HOMEWORK,
        order: 7,
        titleEn: "Homework",
        titleUr: "گھر کا کام",
        contentEn:
          "Write ten even numbers and ten odd numbers.",
        contentUr:
          "دس جفت اعداد اور دس طاق اعداد لکھیں۔",
      },
    ],
  },

  {
    slug: "prime-numbers",
    blocks: [
      {
        type: ContentBlockType.HERO,
        order: 1,
        titleEn: "Prime Numbers",
        titleUr: "اولی اعداد",
        contentEn:
          "A prime number is a whole number greater than 1 that has exactly two positive factors: 1 and itself.",
        contentUr:
          "اولی عدد 1 سے بڑا ایسا صحیح عدد ہے جس کے صرف دو مثبت عوامل ہوتے ہیں: 1 اور خود وہ عدد۔",
      },
      {
        type: ContentBlockType.OBJECTIVES,
        order: 2,
        titleEn: "Learning Objectives",
        titleUr: "سیکھنے کے مقاصد",
        contentEn:
          "Students will learn the definition of prime numbers and identify simple prime numbers.",
        contentUr:
          "طلبہ اولی اعداد کی تعریف سیکھیں گے اور آسان اولی اعداد کو پہچانیں گے۔",
      },
      {
        type: ContentBlockType.THEORY,
        order: 3,
        titleEn: "Understanding Prime Numbers",
        titleUr: "اولی اعداد کو سمجھنا",
        contentEn:
          "The number 2 is prime because its only positive factors are 1 and 2. The number 3 is also prime because its only positive factors are 1 and 3.",
        contentUr:
          "عدد 2 اولی ہے کیونکہ اس کے صرف مثبت عوامل 1 اور 2 ہیں۔ عدد 3 بھی اولی ہے کیونکہ اس کے صرف مثبت عوامل 1 اور 3 ہیں۔",
      },
      {
        type: ContentBlockType.EXAMPLE,
        order: 4,
        titleEn: "Examples of Prime Numbers",
        titleUr: "اولی اعداد کی مثالیں",
        contentEn:
          "Some prime numbers are 2, 3, 5, 7, 11, 13, 17, and 19.",
        contentUr:
          "کچھ اولی اعداد 2، 3، 5، 7، 11، 13، 17 اور 19 ہیں۔",
      },
      {
        type: ContentBlockType.ACTIVITY,
        order: 5,
        titleEn: "Practice Activity",
        titleUr: "مشق",
        contentEn:
          "Identify the prime numbers from this list: 2, 4, 5, 8, 11, 12, 13, 15.",
        contentUr:
          "اس فہرست میں سے اولی اعداد تلاش کریں: 2، 4، 5، 8، 11، 12، 13، 15۔",
      },
      {
        type: ContentBlockType.SUMMARY,
        order: 6,
        titleEn: "Lesson Summary",
        titleUr: "سبق کا خلاصہ",
        contentEn:
          "Prime numbers have exactly two positive factors: 1 and the number itself.",
        contentUr:
          "اولی اعداد کے صرف دو مثبت عوامل ہوتے ہیں: 1 اور خود وہ عدد۔",
      },
      {
        type: ContentBlockType.HOMEWORK,
        order: 7,
        titleEn: "Homework",
        titleUr: "گھر کا کام",
        contentEn:
          "Write the first ten prime numbers.",
        contentUr:
          "پہلے دس اولی اعداد لکھیں۔",
      },
    ],
  },

  {
    slug: "roman-numbers",
    blocks: [
      {
        type: ContentBlockType.HERO,
        order: 1,
        titleEn: "Roman Numbers",
        titleUr: "رومن اعداد",
        contentEn:
          "Roman numerals are a system of numbers that uses letters from the Latin alphabet to represent values.",
        contentUr:
          "رومن اعداد ایک ایسا عددی نظام ہے جس میں لاطینی حروف کو مختلف مقداروں کی نمائندگی کے لیے استعمال کیا جاتا ہے۔",
      },
      {
        type: ContentBlockType.OBJECTIVES,
        order: 2,
        titleEn: "Learning Objectives",
        titleUr: "سیکھنے کے مقاصد",
        contentEn:
          "Students will learn the basic Roman numeral symbols and understand how simple Roman numerals are formed.",
        contentUr:
          "طلبہ رومن اعداد کی بنیادی علامات سیکھیں گے اور سمجھیں گے کہ سادہ رومن اعداد کیسے بنائے جاتے ہیں۔",
      },
      {
        type: ContentBlockType.THEORY,
        order: 3,
        titleEn: "Basic Roman Numerals",
        titleUr: "بنیادی رومن اعداد",
        contentEn:
          "The main symbols are I for 1, V for 5, X for 10, L for 50, C for 100, D for 500, and M for 1000.",
        contentUr:
          "بنیادی علامات یہ ہیں: I = 1، V = 5، X = 10، L = 50، C = 100، D = 500، اور M = 1000۔",
      },
      {
        type: ContentBlockType.EXAMPLE,
        order: 4,
        titleEn: "Examples",
        titleUr: "مثالیں",
        contentEn:
          "I represents 1, V represents 5, X represents 10, and XV represents 15.",
        contentUr:
          "I کی نمائندگی 1، V کی 5، X کی 10 اور XV کی 15 ہوتی ہے۔",
      },
      {
        type: ContentBlockType.ACTIVITY,
        order: 5,
        titleEn: "Practice Activity",
        titleUr: "مشق",
        contentEn:
          "Write the Roman numerals for 1, 5, 10, and 20.",
        contentUr:
          "1، 5، 10 اور 20 کے رومن اعداد لکھیں۔",
      },
      {
        type: ContentBlockType.SUMMARY,
        order: 6,
        titleEn: "Lesson Summary",
        titleUr: "سبق کا خلاصہ",
        contentEn:
          "Roman numerals use symbols such as I, V, X, L, C, D, and M to represent numbers.",
        contentUr:
          "رومن اعداد میں I، V، X، L، C، D اور M جیسی علامات استعمال ہوتی ہیں۔",
      },
      {
        type: ContentBlockType.HOMEWORK,
        order: 7,
        titleEn: "Homework",
        titleUr: "گھر کا کام",
        contentEn:
          "Write the Roman numerals from 1 to 10.",
        contentUr:
          "1 سے 10 تک کے رومن اعداد لکھیں۔",
      },
    ],
  },
];

async function seedLessonContent() {
  const subject = await prisma.subject.findUnique({
    where: {
      slug: "mathematics",
    },
  });

  if (!subject) {
    console.log("❌ Mathematics subject not found");
    return;
  }

  const level = await prisma.level.findUnique({
    where: {
      subjectId_slug: {
        subjectId: subject.id,
        slug: "beginner",
      },
    },
  });

  if (!level) {
    console.log("❌ Beginner level not found");
    return;
  }

  const unit = await prisma.unit.findUnique({
    where: {
      levelId_slug: {
        levelId: level.id,
        slug: "numbers",
      },
    },
  });

  if (!unit) {
    console.log("❌ Numbers unit not found");
    return;
  }

  for (const lessonData of lessonsContent) {
    const lesson = await prisma.lesson.findUnique({
      where: {
        unitId_slug: {
          unitId: unit.id,
          slug: lessonData.slug,
        },
      },
    });

    if (!lesson) {
      console.log(`❌ Lesson not found: ${lessonData.slug}`);
      continue;
    }

    // Remove old blocks first so rerunning the seed
    // never leaves duplicate or outdated blocks.
    await prisma.contentBlock.deleteMany({
      where: {
        lessonId: lesson.id,
      },
    });

    for (const block of lessonData.blocks) {
      await prisma.contentBlock.create({
        data: {
          lessonId: lesson.id,
          ...block,
        },
      });
    }

    console.log(`✅ Content seeded: ${lessonData.slug}`);
  }

  console.log("🎉 All Numbers lesson content seeded successfully");
}

seedLessonContent()
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });