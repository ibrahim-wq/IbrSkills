import "dotenv/config";

import { QuizQuestionType } from "../../lib/generated/prisma/client";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "reading-numerals",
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
      "V1 Lesson 05 'reading-numerals' not found. STOP."
    );
  }

  /*
   * ------------------------------------------------------------
   * REMOVE EXISTING QUIZ
   * ------------------------------------------------------------
   *
   * Quiz.lessonId is unique, so we remove the existing quiz
   * before creating a fresh one.
   *
   * Related questions/options are removed through the
   * database cascade relation.
   * ------------------------------------------------------------
   */

  await prisma.quiz.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  /*
   * ------------------------------------------------------------
   * QUIZ QUESTIONS
   * ------------------------------------------------------------
   */

  const questions = [
    {
      order: 1,
      type: QuizQuestionType.MULTIPLE_CHOICE,

      questionEn:
        "Which numeral represents the number five?",

      questionUr:
        "عدد پانچ کو کون سا ہندسہ ظاہر کرتا ہے؟",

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

    {
      order: 2,
      type: QuizQuestionType.MULTIPLE_CHOICE,

      questionEn:
        "Which numeral represents seven objects?",

      questionUr:
        "سات اشیاء کو کون سا ہندسہ ظاہر کرتا ہے؟",

      options: [
        {
          optionEn: "5",
          optionUr: "5",
          isCorrect: false,
        },
        {
          optionEn: "6",
          optionUr: "6",
          isCorrect: false,
        },
        {
          optionEn: "7",
          optionUr: "7",
          isCorrect: true,
        },
        {
          optionEn: "8",
          optionUr: "8",
          isCorrect: false,
        },
      ],
    },

    {
      order: 3,
      type: QuizQuestionType.MULTIPLE_CHOICE,

      questionEn:
        "If there are 3 apples, which numeral tells us how many apples there are?",

      questionUr:
        "اگر 3 سیب ہوں تو کون سا ہندسہ بتاتا ہے کہ سیب کتنے ہیں؟",

      options: [
        {
          optionEn: "2",
          optionUr: "2",
          isCorrect: false,
        },
        {
          optionEn: "3",
          optionUr: "3",
          isCorrect: true,
        },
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
      ],
    },

    {
      order: 4,
      type: QuizQuestionType.TRUE_FALSE,

      questionEn:
        "The numeral 9 represents nine objects.",

      questionUr:
        "ہندسہ 9 نو اشیاء کو ظاہر کرتا ہے۔",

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
      type: QuizQuestionType.FILL_IN_THE_BLANK,

      questionEn:
        "The numeral that represents ten objects is ___.",

      questionUr:
        "دس اشیاء کو ظاہر کرنے والا ہندسہ ___ ہے۔",

      options: [
        {
          optionEn: "10",
          optionUr: "10",
          isCorrect: true,
        },
      ],
    },
  ];

  /*
   * ------------------------------------------------------------
   * CREATE QUIZ
   * ------------------------------------------------------------
   */

  const quiz = await prisma.quiz.create({
    data: {
      lessonId: lesson.id,

      titleEn: "Reading Numerals - Quiz",

      titleUr: "ہندسوں کو پڑھنا - کوئز",

      passingMarks: 60,
    },
  });

  /*
   * ------------------------------------------------------------
   * CREATE QUESTIONS + OPTIONS
   * ------------------------------------------------------------
   */

  for (const questionData of questions) {
    const question = await prisma.quizQuestion.create({
      data: {
        quizId: quiz.id,

        order: questionData.order,

        type: questionData.type,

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

  /*
   * ------------------------------------------------------------
   * SUCCESS OUTPUT
   * ------------------------------------------------------------
   */

  console.log("");

  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 05 Quiz");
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

/*
 * ------------------------------------------------------------
 * ERROR HANDLING
 * ------------------------------------------------------------
 */

main().catch(async (error) => {
  console.error("");
  console.error("❌ LESSON 05 QUIZ SEED FAILED");
  console.error("");
  console.error(error);

  await prisma.$disconnect();

  process.exit(1);
});