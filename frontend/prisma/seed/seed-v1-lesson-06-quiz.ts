import "dotenv/config";

import { QuizQuestionType } from "../../lib/generated/prisma/client";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "writing-numbers",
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
      "V1 Lesson 06 'writing-numbers' not found. STOP."
    );
  }

  // Remove an existing quiz so this seed can be safely re-run.
  await prisma.quiz.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  const questions = [
    {
      order: 1,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn:
        "Which numeral should you write to show five objects?",
      questionUr:
        "پانچ اشیاء کو ظاہر کرنے کے لیے کون سا ہندسہ لکھنا چاہیے؟",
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
        "Which numeral represents eight?",
      questionUr:
        "آٹھ کو کون سا ہندسہ ظاہر کرتا ہے؟",
      options: [
        {
          optionEn: "6",
          optionUr: "6",
          isCorrect: false,
        },
        {
          optionEn: "7",
          optionUr: "7",
          isCorrect: false,
        },
        {
          optionEn: "8",
          optionUr: "8",
          isCorrect: true,
        },
        {
          optionEn: "9",
          optionUr: "9",
          isCorrect: false,
        },
      ],
    },

    {
      order: 3,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn:
        "Which numeral should you write if there are no objects?",
      questionUr:
        "اگر کوئی چیز موجود نہ ہو تو کون سا ہندسہ لکھنا چاہیے؟",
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
      order: 4,
      type: QuizQuestionType.TRUE_FALSE,
      questionEn:
        "We should write numerals clearly so that other people can recognize them.",
      questionUr:
        "ہمیں ہندسے واضح طور پر لکھنے چاہییں تاکہ دوسرے لوگ انہیں پہچان سکیں۔",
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
        "If there are ten books, we write the numeral ___.",
      questionUr:
        "اگر دس کتابیں ہوں تو ہم ہندسہ ___ لکھتے ہیں۔",
      options: [
        {
          optionEn: "10",
          optionUr: "10",
          isCorrect: true,
        },
      ],
    },
  ];

  const quiz = await prisma.quiz.create({
    data: {
      lessonId: lesson.id,
      titleEn: "Writing Numbers - Quiz",
      titleUr: "اعداد لکھنا - کوئز",
      passingMarks: 60,
    },
  });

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

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 06 Quiz");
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
  console.error("❌ LESSON 06 QUIZ SEED FAILED");
  console.error("");
  console.error(error);

  await prisma.$disconnect();
  process.exit(1);
});