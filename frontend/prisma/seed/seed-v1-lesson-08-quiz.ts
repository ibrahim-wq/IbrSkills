import "dotenv/config";

import {
  QuizQuestionType,
} from "../../lib/generated/prisma/client";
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
  // FIND LESSON 08
  // =========================================================

  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "counting-forward",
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
      "V1 Lesson 08 'counting-forward' not found. STOP."
    );
  }

  // Safety check:
  // This must actually be Lesson 08.
  if (lesson.order !== 8) {
    throw new Error(
      `Expected Lesson 08, but found order ${lesson.order}. STOP.`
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
    // Remove previous attempt answers
    await prisma.quizAttemptAnswer.deleteMany({
      where: {
        attempt: {
          quizId: existingQuiz.id,
        },
      },
    });

    // Remove previous attempts
    await prisma.quizAttempt.deleteMany({
      where: {
        quizId: existingQuiz.id,
      },
    });

    // Remove previous options
    await prisma.quizOption.deleteMany({
      where: {
        question: {
          quizId: existingQuiz.id,
        },
      },
    });

    // Remove previous questions
    await prisma.quizQuestion.deleteMany({
      where: {
        quizId: existingQuiz.id,
      },
    });

    // Remove previous quiz
    await prisma.quiz.delete({
      where: {
        id: existingQuiz.id,
      },
    });

    console.log("Existing Lesson 08 quiz removed.");
  }

  // =========================================================
  // CREATE QUIZ
  //
  // 5 questions
  // Passing = 60%
  //
  // 3/5 = 60%
  // =========================================================

  const quiz = await prisma.quiz.create({
    data: {
      lessonId: lesson.id,
      titleEn: "Counting Forward - Quiz",
      titleUr: "آگے کی طرف گنتی - کوئز",
      passingMarks: 60,
    },
  });

  // =========================================================
  // QUESTIONS
  // =========================================================

  const questions: QuestionData[] = [
    // =======================================================
    // QUESTION 1
    // =======================================================

    {
      order: 1,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "What number comes after 3?",
      questionUr: "3 کے بعد کون سا عدد آتا ہے؟",

      options: [
        {
          optionEn: "2",
          optionUr: "2",
          isCorrect: false,
        },
        {
          optionEn: "4",
          optionUr: "4",
          isCorrect: true,
        },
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
      ],
    },

    // =======================================================
    // QUESTION 2
    // =======================================================

    {
      order: 2,
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "What number comes after 7?",
      questionUr: "7 کے بعد کون سا عدد آتا ہے؟",

      options: [
        {
          optionEn: "6",
          optionUr: "6",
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
        {
          optionEn: "10",
          optionUr: "10",
          isCorrect: false,
        },
      ],
    },

    // =======================================================
    // QUESTION 3
    // =======================================================

    {
      order: 3,
      type: QuizQuestionType.MULTIPLE_CHOICE,

      questionEn:
        "Which sequence shows counting forward correctly?",

      questionUr:
        "کون سی ترتیب آگے کی طرف گنتی کو درست طور پر ظاہر کرتی ہے؟",

      options: [
        {
          optionEn: "5, 4, 3, 2",
          optionUr: "5، 4، 3، 2",
          isCorrect: false,
        },
        {
          optionEn: "2, 3, 4, 5",
          optionUr: "2، 3، 4، 5",
          isCorrect: true,
        },
        {
          optionEn: "8, 6, 7, 5",
          optionUr: "8، 6، 7، 5",
          isCorrect: false,
        },
        {
          optionEn: "10, 9, 8, 7",
          optionUr: "10، 9، 8، 7",
          isCorrect: false,
        },
      ],
    },

    // =======================================================
    // QUESTION 4
    // =======================================================

    {
      order: 4,
      type: QuizQuestionType.TRUE_FALSE,

      questionEn:
        "When counting forward, each next number is one greater than the number before it.",

      questionUr:
        "آگے کی طرف گنتی کرتے وقت ہر اگلا عدد پچھلے عدد سے ایک زیادہ ہوتا ہے۔",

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

    // =======================================================
    // QUESTION 5
    // =======================================================

    {
      order: 5,
      type: QuizQuestionType.MULTIPLE_CHOICE,

      questionEn:
        "If you start at 5 and count forward three numbers, what numbers do you say?",

      questionUr:
        "اگر آپ 5 سے شروع کرکے تین اعداد آگے گنیں تو کون سے اعداد بولیں گے؟",

      options: [
        {
          optionEn: "6, 7, 8",
          optionUr: "6، 7، 8",
          isCorrect: true,
        },
        {
          optionEn: "4, 3, 2",
          optionUr: "4، 3، 2",
          isCorrect: false,
        },
        {
          optionEn: "5, 4, 3",
          optionUr: "5، 4، 3",
          isCorrect: false,
        },
        {
          optionEn: "7, 9, 10",
          optionUr: "7، 9، 10",
          isCorrect: false,
        },
      ],
    },
  ];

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
  console.log(" IbrSkills V1 — Lesson 08 Quiz");
  console.log(" QUIZ SEED COMPLETE");
  console.log("==========================================");

  console.log(`Lesson    : ${lesson.titleEn}`);
  console.log(`Slug      : ${lesson.slug}`);
  console.log(`Order     : ${lesson.order}`);
  console.log(`Quiz      : ${quiz.titleEn}`);
  console.log(`Quiz ID   : ${quiz.id}`);
  console.log(`Questions : ${questions.length}`);
  console.log(`Passing   : ${quiz.passingMarks}%`);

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