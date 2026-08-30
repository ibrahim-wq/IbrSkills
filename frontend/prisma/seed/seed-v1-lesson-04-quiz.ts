import "dotenv/config";

import { prisma } from "../../lib/prisma";
import { QuizQuestionType } from "../../lib/generated/prisma/client";

type QuizOptionData = {
  optionEn: string;
  optionUr: string;
  isCorrect: boolean;
};

type QuizQuestionData = {
  order: number;
  type: QuizQuestionType;
  questionEn: string;
  questionUr: string;
  options: QuizOptionData[];
};

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "numbers-0-10",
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
    throw new Error("Lesson 04 'numbers-0-10' not found.");
  }

  // Remove an existing quiz so the seed is safe to re-run.
  await prisma.quiz.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  const quiz = await prisma.quiz.create({
    data: {
      lessonId: lesson.id,
      titleEn: "Numbers 0–10 - Quiz",
      titleUr: "اعداد 0 سے 10 تک - کوئز",
      passingMarks: 60,
    },
  });

  const questions: QuizQuestionData[] = [
    {
      order: 1,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "Which number means that there are no objects?",
      questionUr: "کون سا عدد بتاتا ہے کہ کوئی چیز موجود نہیں؟",
      options: [
        {
          optionEn: "0",
          optionUr: "0",
          isCorrect: true,
        },
        {
          optionEn: "1",
          optionUr: "1",
          isCorrect: false,
        },
        {
          optionEn: "5",
          optionUr: "5",
          isCorrect: false,
        },
        {
          optionEn: "10",
          optionUr: "10",
          isCorrect: false,
        },
      ],
    },

    {
      order: 2,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "Which list shows the numbers from 0 to 10 in order?",
      questionUr: "کون سی فہرست 0 سے 10 تک کے اعداد کو درست ترتیب میں دکھاتی ہے؟",
      options: [
        {
          optionEn: "0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10",
          optionUr: "0، 1، 2، 3، 4، 5، 6، 7، 8، 9، 10",
          isCorrect: true,
        },
        {
          optionEn: "1, 2, 3, 5, 4, 6, 7, 8, 9, 10",
          optionUr: "1، 2، 3، 5، 4، 6، 7، 8، 9، 10",
          isCorrect: false,
        },
        {
          optionEn: "10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0",
          optionUr: "10، 9، 8، 7، 6، 5، 4، 3، 2، 1، 0",
          isCorrect: false,
        },
        {
          optionEn: "0, 2, 4, 6, 8, 10",
          optionUr: "0، 2، 4، 6، 8، 10",
          isCorrect: false,
        },
      ],
    },

    {
      order: 3,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn:
        "There are 6 books on a table. Which number represents the quantity of books?",
      questionUr:
        "ایک میز پر 6 کتابیں ہیں۔ کون سا عدد کتابوں کی مقدار کو ظاہر کرتا ہے؟",
      options: [
        {
          optionEn: "4",
          optionUr: "4",
          isCorrect: false,
        },
        {
          optionEn: "5",
          optionUr: "5",
          isCorrect: false,
        },
        {
          optionEn: "6",
          optionUr: "6",
          isCorrect: true,
        },
        {
          optionEn: "7",
          optionUr: "7",
          isCorrect: false,
        },
      ],
    },

    {
      order: 4,
      type: QuizQuestionType.TRUE_FALSE,
      questionEn: "The number 10 represents ten objects.",
      questionUr: "عدد 10 دس چیزوں کی نمائندگی کرتا ہے۔",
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
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "Which number represents five objects?",
      questionUr: "کون سا عدد پانچ چیزوں کی نمائندگی کرتا ہے؟",
      options: [
        {
          optionEn: "3",
          optionUr: "3",
          isCorrect: false,
        },
        {
          optionEn: "4",
          optionUr: "4",
          isCorrect: false,
        },
        {
          optionEn: "5",
          optionUr: "5",
          isCorrect: true,
        },
        {
          optionEn: "6",
          optionUr: "6",
          isCorrect: false,
        },
      ],
    },
  ];

  for (const question of questions) {
    await prisma.quizQuestion.create({
      data: {
        quizId: quiz.id,
        order: question.order,
        type: question.type,
        questionEn: question.questionEn,
        questionUr: question.questionUr,
        options: {
          create: question.options,
        },
      },
    });
  }

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 04 Quiz");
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
  console.error("");
  console.error("❌ LESSON 04 QUIZ SEED FAILED");
  console.error(error);

  await prisma.$disconnect();
  process.exit(1);
});
