import "dotenv/config";

import { QuizQuestionType } from "../../lib/generated/prisma/client";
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

  const existingQuiz = await prisma.quiz.findFirst({
    where: {
      lessonId: lesson.id,
    },
  });

  if (existingQuiz) {
    await prisma.quizAttemptAnswer.deleteMany({
      where: {
        attempt: {
          quizId: existingQuiz.id,
        },
      },
    });

    await prisma.quizAttempt.deleteMany({
      where: {
        quizId: existingQuiz.id,
      },
    });

    await prisma.quizOption.deleteMany({
      where: {
        question: {
          quizId: existingQuiz.id,
        },
      },
    });

    await prisma.quizQuestion.deleteMany({
      where: {
        quizId: existingQuiz.id,
      },
    });

    await prisma.quiz.delete({
      where: {
        id: existingQuiz.id,
      },
    });
  }

  const quiz = await prisma.quiz.create({
    data: {
      lessonId: lesson.id,
      titleEn: "Number Words - Quiz",
      titleUr: "اعداد کے نام - کوئز",
      passingMarks: 60,
    },
  });

  const questions = [
    {
      order: 1,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "Which number word represents 5?",
      questionUr: "کون سا عددی نام 5 کو ظاہر کرتا ہے؟",
      options: [
        {
          optionEn: "three",
          optionUr: "three",
          isCorrect: false,
        },
        {
          optionEn: "four",
          optionUr: "four",
          isCorrect: false,
        },
        {
          optionEn: "five",
          optionUr: "five",
          isCorrect: true,
        },
        {
          optionEn: "six",
          optionUr: "six",
          isCorrect: false,
        },
      ],
    },

    {
      order: 2,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn:
        "Which numeral represents the number word eight?",
      questionUr:
        "عدد کا نام eight کس ہندسے کو ظاہر کرتا ہے؟",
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
      questionEn: "Which number word represents 3?",
      questionUr:
        "کون سا عددی نام 3 کو ظاہر کرتا ہے؟",
      options: [
        {
          optionEn: "two",
          optionUr: "two",
          isCorrect: false,
        },
        {
          optionEn: "three",
          optionUr: "three",
          isCorrect: true,
        },
        {
          optionEn: "four",
          optionUr: "four",
          isCorrect: false,
        },
        {
          optionEn: "five",
          optionUr: "five",
          isCorrect: false,
        },
      ],
    },

    {
      order: 4,
      type: QuizQuestionType.TRUE_FALSE,
      questionEn:
        "The number word nine represents the numeral 9.",
      questionUr:
        "عدد کا نام nine ہندسے 9 کو ظاہر کرتا ہے۔",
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
      questionEn: "Which number word represents 10?",
      questionUr:
        "کون سا عددی نام 10 کو ظاہر کرتا ہے؟",
      options: [
        {
          optionEn: "eight",
          optionUr: "eight",
          isCorrect: false,
        },
        {
          optionEn: "nine",
          optionUr: "nine",
          isCorrect: false,
        },
        {
          optionEn: "ten",
          optionUr: "ten",
          isCorrect: true,
        },
        {
          optionEn: "one",
          optionUr: "one",
          isCorrect: false,
        },
      ],
    },
  ];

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
  console.log(" IbrSkills V1 — Lesson 07 Quiz");
  console.log(" QUIZ SEED COMPLETE");
  console.log("==========================================");
  console.log(`Lesson    : ${lesson.titleEn}`);
  console.log(`Quiz      : ${quiz.titleEn}`);
  console.log(`Quiz ID   : ${quiz.id}`);
  console.log(`Questions : ${questions.length}`);
  console.log(`Passing   : 60%`);
  console.log("");
  console.log("==========================================");

  await prisma.$disconnect();
}

main().catch(async (error) => {
  console.error("");
  console.error("❌ QUIZ SEED FAILED");
  console.error(error);

  await prisma.$disconnect();

  process.exit(1);
});