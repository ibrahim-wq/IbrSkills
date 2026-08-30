import "dotenv/config";

import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "what-are-numbers",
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
    throw new Error("V1 Lesson 01 not found. STOP.");
  }

  const existingQuiz = await prisma.quiz.findUnique({
    where: {
      lessonId: lesson.id,
    },
  });

  if (existingQuiz) {
    throw new Error(
      `Quiz already exists for Lesson 01: ${existingQuiz.id}. STOP.`
    );
  }

  const questions = [
    {
      order: 1,
      type: "MULTIPLE_CHOICE",
      questionEn: "What can a number tell us?",
      questionUr: "عدد ہمیں کیا بتا سکتا ہے؟",
      options: [
        {
          order: 1,
          optionEn: "How many things there are",
          optionUr: "چیزیں کتنی ہیں",
          isCorrect: true,
        },
        {
          order: 2,
          optionEn: "What color something is",
          optionUr: "کسی چیز کا رنگ کیا ہے",
          isCorrect: false,
        },
        {
          order: 3,
          optionEn: "What something sounds like",
          optionUr: "کسی چیز کی آواز کیسی ہے",
          isCorrect: false,
        },
        {
          order: 4,
          optionEn: "What something smells like",
          optionUr: "کسی چیز کی خوشبو کیسی ہے",
          isCorrect: false,
        },
      ],
    },

    {
      order: 2,
      type: "MULTIPLE_CHOICE",
      questionEn: "Which symbol represents five?",
      questionUr: "پانچ کی نمائندگی کون سی علامت کرتی ہے؟",
      options: [
        {
          order: 1,
          optionEn: "3",
          optionUr: "3",
          isCorrect: false,
        },
        {
          order: 2,
          optionEn: "4",
          optionUr: "4",
          isCorrect: false,
        },
        {
          order: 3,
          optionEn: "5",
          optionUr: "5",
          isCorrect: true,
        },
        {
          order: 4,
          optionEn: "6",
          optionUr: "6",
          isCorrect: false,
        },
      ],
    },

    {
      order: 3,
      type: "MULTIPLE_CHOICE",
      questionEn: "Which situation uses numbers?",
      questionUr:
        "درج ذیل میں سے کون سی صورتِ حال اعداد استعمال کرتی ہے؟",
      options: [
        {
          order: 1,
          optionEn: "A clock showing the time",
          optionUr: "وقت بتاتی ہوئی گھڑی",
          isCorrect: true,
        },
        {
          order: 2,
          optionEn: "The smell of a flower",
          optionUr: "پھول کی خوشبو",
          isCorrect: false,
        },
        {
          order: 3,
          optionEn: "The sound of rain",
          optionUr: "بارش کی آواز",
          isCorrect: false,
        },
        {
          order: 4,
          optionEn: "The color of the sky",
          optionUr: "آسمان کا رنگ",
          isCorrect: false,
        },
      ],
    },

    {
      order: 4,
      type: "TRUE_FALSE",
      questionEn:
        "Numbers can tell us how many objects there are.",
      questionUr:
        "اعداد ہمیں بتا سکتے ہیں کہ کتنی چیزیں موجود ہیں۔",
      options: [
        {
          order: 1,
          optionEn: "True",
          optionUr: "درست",
          isCorrect: true,
        },
        {
          order: 2,
          optionEn: "False",
          optionUr: "غلط",
          isCorrect: false,
        },
      ],
    },

    {
      order: 5,
      type: "FILL_IN_THE_BLANK",
      questionEn:
        "There are ___ apples when we have five apples.",
      questionUr:
        "جب ہمارے پاس پانچ سیب ہوں تو سیبوں کی تعداد ___ ہے۔",
      options: [
        {
          order: 1,
          optionEn: "5",
          optionUr: "5",
          isCorrect: true,
        },
      ],
    },
  ];

  const quiz = await prisma.quiz.create({
    data: {
      lessonId: lesson.id,
      titleEn: "What Are Numbers? - Quiz",
      titleUr: "اعداد کیا ہیں؟ - کوئز",
      passingMarks: 60,    },
  });

  for (const questionData of questions) {
    const question = await prisma.quizQuestion.create({
      data: {
        quizId: quiz.id,
        order: questionData.order,
        type: questionData.type as any,
        questionEn: questionData.questionEn,
        questionUr: questionData.questionUr,
      },
    });

    await prisma.quizOption.createMany({
      data: questionData.options.map((option) => ({
        questionId: question.id,
        optionEn: option.optionEn,
        optionUr: option.optionUr,
        isCorrect: option.isCorrect,
      })),
    });
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 - LESSON 01 QUIZ");
  console.log("==========================================");
  console.log(`Lesson    : ${lesson.titleEn}`);
  console.log(`Quiz      : ${quiz.titleEn}`);
  console.log(`Questions : ${questions.length}`);
  console.log(`Pass marks: ${quiz.passingMarks}`);
  console.log("");
  console.log("QUIZ SEED COMPLETE.");
  console.log("");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ QUIZ SEED FAILED");
  console.error(error);

  await prisma.$disconnect();
  process.exit(1);
});



