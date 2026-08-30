import "dotenv/config";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "numbers-around-us",
      unit: {
        slug: "number-sense-and-counting",
      },
    },
  });

  if (!lesson) {
    throw new Error("Lesson 02 'numbers-around-us' not found.");
  }

  // Remove existing quiz for this lesson if it exists
  await prisma.quiz.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  // Create quiz
  const quiz = await prisma.quiz.create({
    data: {
      lessonId: lesson.id,
      titleEn: "Numbers Around Us - Quiz",
      titleUr: "ہمارے اردگرد اعداد - کوئز",
      passingMarks: 60,
    },
  });

  const questions = [
    {
      order: 1,
      questionEn: "Where can we use numbers in everyday life?",
      questionUr: "ہم روزمرہ زندگی میں اعداد کہاں استعمال کر سکتے ہیں؟",
      type: "MULTIPLE_CHOICE" as const,
      options: [
        {
          optionEn: "To count things",
          optionUr: "چیزیں گننے کے لیے",
          isCorrect: true,
        },
        {
          optionEn: "Only to draw pictures",
          optionUr: "صرف تصویریں بنانے کے لیے",
          isCorrect: false,
        },
        {
          optionEn: "Only to make sounds",
          optionUr: "صرف آوازیں بنانے کے لیے",
          isCorrect: false,
        },
        {
          optionEn: "Only to choose colors",
          optionUr: "صرف رنگ منتخب کرنے کے لیے",
          isCorrect: false,
        },
      ],
    },

    {
      order: 2,
      questionEn: "What can a clock use numbers to show?",
      questionUr: "گھڑی وقت دکھانے کے لیے اعداد کو کیسے استعمال کرتی ہے؟",
      type: "MULTIPLE_CHOICE" as const,
      options: [
        {
          optionEn: "Time",
          optionUr: "وقت",
          isCorrect: true,
        },
        {
          optionEn: "Color",
          optionUr: "رنگ",
          isCorrect: false,
        },
        {
          optionEn: "Sound",
          optionUr: "آواز",
          isCorrect: false,
        },
        {
          optionEn: "Shape",
          optionUr: "شکل",
          isCorrect: false,
        },
      ],
    },

    {
      order: 3,
      questionEn:
        "A shop shows a price of 100 rupees. What does the number 100 tell us?",
      questionUr:
        "ایک دکان پر قیمت 100 روپے لکھی ہے۔ عدد 100 ہمیں کیا بتاتا ہے؟",
      type: "MULTIPLE_CHOICE" as const,
      options: [
        {
          optionEn: "How much the item costs",
          optionUr: "چیز کی قیمت کتنی ہے",
          isCorrect: true,
        },
        {
          optionEn: "What color the item is",
          optionUr: "چیز کا رنگ کیا ہے",
          isCorrect: false,
        },
        {
          optionEn: "What the item sounds like",
          optionUr: "چیز کی آواز کیسی ہے",
          isCorrect: false,
        },
        {
          optionEn: "What the item smells like",
          optionUr: "چیز کی خوشبو کیسی ہے",
          isCorrect: false,
        },
      ],
    },

    {
      order: 4,
      questionEn: "Numbers can tell us how many objects there are.",
      questionUr: "اعداد ہمیں بتا سکتے ہیں کہ کتنی چیزیں موجود ہیں۔",
      type: "TRUE_FALSE" as const,
      options: [
        {
          optionEn: "True",
          optionUr: "درست",
          isCorrect: true,
        },
        {
          optionEn: "False",
          optionUr: "غلط",
          isCorrect: false,
        },
      ],
    },

    {
      order: 5,
      questionEn: "Which of these is an example of a number used around us?",
      questionUr:
        "درج ذیل میں سے ہمارے اردگرد استعمال ہونے والے عدد کی مثال کون سی ہے؟",
      type: "MULTIPLE_CHOICE" as const,
      options: [
        {
          optionEn: "House number 25",
          optionUr: "گھر کا نمبر 25",
          isCorrect: true,
        },
        {
          optionEn: "The color blue",
          optionUr: "نیلا رنگ",
          isCorrect: false,
        },
        {
          optionEn: "The sound of a bell",
          optionUr: "گھنٹی کی آواز",
          isCorrect: false,
        },
        {
          optionEn: "The smell of a flower",
          optionUr: "پھول کی خوشبو",
          isCorrect: false,
        },
      ],
    },
  ];

  // Create all questions with their options
  for (const question of questions) {
    await prisma.quizQuestion.create({
      data: {
        quizId: quiz.id,
        questionEn: question.questionEn,
        questionUr: question.questionUr,
        type: question.type,
        order: question.order,
        options: {
          create: question.options,
        },
      },
    });
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 02 Quiz");
  console.log(" QUIZ SEED COMPLETE");
  console.log("==========================================");
  console.log(`Lesson    : ${lesson.titleEn}`);
  console.log(`Quiz      : ${quiz.titleEn}`);
  console.log(`Quiz ID   : ${quiz.id}`);
  console.log(`Questions : ${questions.length}`);
  console.log(`Passing   : ${quiz.passingMarks}%`);
  console.log("");
  console.log("==========================================");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});