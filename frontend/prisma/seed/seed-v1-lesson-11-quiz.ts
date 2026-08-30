import "dotenv/config";

import { QuizQuestionType } from "../../lib/generated/prisma/client";
import { prisma } from "../../lib/prisma";

type QuestionData = {
  order: number;
  type: QuizQuestionType;
  questionEn: string;
  questionUr: string;
  options: {
    optionEn: string;
    optionUr: string;
    isCorrect: boolean;
  }[];
};

async function main() {
  // =========================================================
  // FIND LESSON 11
  // =========================================================

  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "ordering-numbers",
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
      "V1 Lesson 11 'ordering-numbers' not found. STOP."
    );
  }

  // Safety check: this must actually be Lesson 11.
  if (lesson.order !== 11) {
    throw new Error(
      `Expected Lesson 11, but found order ${lesson.order}. STOP.`
    );
  }

  // =========================================================
  // REMOVE EXISTING QUIZ
  // Safe to re-run
  // =========================================================

  const existingQuiz = await prisma.quiz.findUnique({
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

  // =========================================================
  // CREATE QUIZ
  // Passing = 60%
  //
  // With 5 questions:
  // 3/5 = 60%
  // =========================================================

  const quiz = await prisma.quiz.create({
    data: {
      lessonId: lesson.id,
      titleEn: "Ordering Numbers - Quiz",
      titleUr: "اعداد کی ترتیب - کوئز",
      passingMarks: 60,
    },
  });

  // =========================================================
  // QUESTIONS
  // =========================================================

  const questions: QuestionData[] = [
    // -------------------------------------------------------
    // QUESTION 1
    // -------------------------------------------------------

    {
      order: 1,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "Which number is smaller: 3 or 7?",
      questionUr: "کون سا عدد چھوٹا ہے: 3 یا 7؟",
      options: [
        {
          optionEn: "3",
          optionUr: "3",
          isCorrect: true,
        },
        {
          optionEn: "7",
          optionUr: "7",
          isCorrect: false,
        },
        {
          optionEn: "Both are equal",
          optionUr: "دونوں برابر ہیں",
          isCorrect: false,
        },
        {
          optionEn: "10",
          optionUr: "10",
          isCorrect: false,
        },
      ],
    },

    // -------------------------------------------------------
    // QUESTION 2
    // -------------------------------------------------------

    {
      order: 2,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "Which number is greatest: 2, 5, or 8?",
      questionUr: "2، 5 یا 8 میں سب سے بڑا عدد کون سا ہے؟",
      options: [
        {
          optionEn: "2",
          optionUr: "2",
          isCorrect: false,
        },
        {
          optionEn: "5",
          optionUr: "5",
          isCorrect: false,
        },
        {
          optionEn: "8",
          optionUr: "8",
          isCorrect: true,
        },
        {
          optionEn: "6",
          optionUr: "6",
          isCorrect: false,
        },
      ],
    },

    // -------------------------------------------------------
    // QUESTION 3
    // -------------------------------------------------------

    {
      order: 3,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn:
        "Which sequence is arranged from smallest to greatest?",
      questionUr:
        "کون سی ترتیب چھوٹے سے بڑے عدد کی ترتیب میں ہے؟",
      options: [
        {
          optionEn: "7, 5, 3, 1",
          optionUr: "7، 5، 3، 1",
          isCorrect: false,
        },
        {
          optionEn: "2, 4, 6, 8",
          optionUr: "2، 4، 6، 8",
          isCorrect: true,
        },
        {
          optionEn: "9, 6, 4, 2",
          optionUr: "9، 6، 4، 2",
          isCorrect: false,
        },
        {
          optionEn: "8, 3, 5, 1",
          optionUr: "8، 3، 5، 1",
          isCorrect: false,
        },
      ],
    },

    // -------------------------------------------------------
    // QUESTION 4
    // -------------------------------------------------------

    {
      order: 4,
      type: QuizQuestionType.TRUE_FALSE,
      questionEn:
        "When ordering numbers from smallest to greatest, the smallest number comes first.",
      questionUr:
        "اعداد کو چھوٹے سے بڑے کی ترتیب میں رکھتے وقت سب سے چھوٹا عدد پہلے آتا ہے۔",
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

    // -------------------------------------------------------
    // QUESTION 5
    // -------------------------------------------------------

    {
      order: 5,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn:
        "Put these numbers in order from smallest to greatest: 6, 2, 4.",
      questionUr:
        "ان اعداد کو چھوٹے سے بڑے کی ترتیب میں رکھیں: 6، 2، 4۔",
      options: [
        {
          optionEn: "6, 4, 2",
          optionUr: "6، 4، 2",
          isCorrect: false,
        },
        {
          optionEn: "2, 4, 6",
          optionUr: "2، 4، 6",
          isCorrect: true,
        },
        {
          optionEn: "4, 6, 2",
          optionUr: "4، 6، 2",
          isCorrect: false,
        },
        {
          optionEn: "2, 6, 4",
          optionUr: "2، 6، 4",
          isCorrect: false,
        },
      ],
    },
  ];

  // =========================================================
  // SAFETY CHECK
  // =========================================================

  if (questions.length !== 5) {
    throw new Error(
      `Expected exactly 5 questions, but found ${questions.length}. STOP.`
    );
  }

  // =========================================================
  // CREATE QUESTIONS + OPTIONS
  // =========================================================

  for (const questionData of questions) {
    const question = await prisma.quizQuestion.create({
      data: {
        quizId: quiz.id,
        order: questionData.order,
        type: questionData.type,
        questionEn: questionData.questionEn,
        questionUr: questionData.questionUr,
        options: {
          create: questionData.options,
        },
      },
    });

    console.log(
      `Question ${questionData.order} created: ${question.id}`
    );
  }

  // =========================================================
  // SUCCESS OUTPUT
  // =========================================================

  console.log("");
  console.log("==========================================");
  console.log(" IbrSkills V1 — Lesson 11 Quiz");
  console.log(" QUIZ SEED COMPLETE");
  console.log("==========================================");
  console.log(`Lesson    : ${lesson.titleEn}`);
  console.log(`Slug      : ${lesson.slug}`);
  console.log(`Order     : ${lesson.order}`);
  console.log(`Quiz      : ${quiz.titleEn}`);
  console.log(`Quiz ID   : ${quiz.id}`);
  console.log(`Questions : ${questions.length}`);
  console.log(`Passing   : 60%`);
  console.log("");
  console.log("==========================================");

  await prisma.$disconnect();
}

// ===========================================================
// ERROR HANDLING
// ===========================================================

main().catch(async (error) => {
  console.error("");
  console.error("❌ QUIZ SEED FAILED");
  console.error("==========================================");
  console.error(error);

  await prisma.$disconnect();

  process.exit(1);
});