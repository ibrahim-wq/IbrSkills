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
  // FIND LESSON 09
  // =========================================================

  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "counting-backward",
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
      "V1 Lesson 09 'counting-backward' not found. STOP."
    );
  }

  // Safety check:
  // This must actually be Lesson 09.
  if (lesson.order !== 9) {
    throw new Error(
      `Expected Lesson 09, but found order ${lesson.order}. STOP.`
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

    console.log("Existing Lesson 09 quiz removed.");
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
      titleEn: "Counting Backward - Quiz",
      titleUr: "پیچھے کی طرف گنتی - کوئز",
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

      questionEn: "What number comes before 6?",
      questionUr: "6 سے پہلے کون سا عدد آتا ہے؟",

      options: [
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
          optionEn: "7",
          optionUr: "7",
          isCorrect: false,
        },
        {
          optionEn: "8",
          optionUr: "8",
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

      questionEn: "What number comes before 9?",
      questionUr: "9 سے پہلے کون سا عدد آتا ہے؟",

      options: [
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
          optionEn: "10",
          optionUr: "10",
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
    // QUESTION 3
    // =======================================================

    {
      order: 3,
      type: QuizQuestionType.MULTIPLE_CHOICE,

      questionEn:
        "Which sequence shows counting backward correctly?",

      questionUr:
        "کون سی ترتیب پیچھے کی طرف گنتی کو درست طور پر ظاہر کرتی ہے؟",

      options: [
        {
          optionEn: "2, 3, 4, 5",
          optionUr: "2، 3، 4، 5",
          isCorrect: false,
        },
        {
          optionEn: "8, 7, 6, 5",
          optionUr: "8، 7، 6، 5",
          isCorrect: true,
        },
        {
          optionEn: "5, 7, 6, 8",
          optionUr: "5، 7، 6، 8",
          isCorrect: false,
        },
        {
          optionEn: "10, 8, 9, 7",
          optionUr: "10، 8، 9، 7",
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
        "When counting backward, each next number is one less than the number before it.",

      questionUr:
        "پیچھے کی طرف گنتی کرتے وقت ہر اگلا عدد پچھلے عدد سے ایک کم ہوتا ہے۔",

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
        "If you start at 8 and count backward three numbers, what numbers do you say?",

      questionUr:
        "اگر آپ 8 سے شروع کرکے تین اعداد پیچھے گنیں تو کون سے اعداد بولیں گے؟",

      options: [
        {
          optionEn: "7, 6, 5",
          optionUr: "7، 6، 5",
          isCorrect: true,
        },
        {
          optionEn: "9, 10, 11",
          optionUr: "9، 10، 11",
          isCorrect: false,
        },
        {
          optionEn: "8, 7, 6",
          optionUr: "8، 7، 6",
          isCorrect: false,
        },
        {
          optionEn: "6, 5, 4",
          optionUr: "6، 5، 4",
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
  console.log(" IbrSkills V1 — Lesson 09 Quiz");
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