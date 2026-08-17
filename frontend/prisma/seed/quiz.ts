import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import {
  PrismaClient,
  QuizQuestionType,
} from "../../lib/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function seedQuiz() {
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

  const lesson = await prisma.lesson.findUnique({
    where: {
      unitId_slug: {
        unitId: unit.id,
        slug: "what-are-numbers",
      },
    },
  });

  if (!lesson) {
    console.log("❌ Lesson not found");
    return;
  }

  const quiz = await prisma.quiz.upsert({
    where: {
      lessonId: lesson.id,
    },
    update: {},
    create: {
      lessonId: lesson.id,
      titleEn: "Numbers Quiz",
      titleUr: "اعداد کا کوئز",
      passingMarks: 70,
    },
  });

  const questions = [
    {
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "What are numbers used for?",
      questionUr: "اعداد کس لیے استعمال ہوتے ہیں؟",
      explanationEn:
        "Numbers are used for counting, measuring and representing quantities.",
      explanationUr:
        "اعداد گنتی، پیمائش اور مقدار ظاہر کرنے کے لیے استعمال ہوتے ہیں۔",
      order: 1,
      options: [
        {
          optionEn: "Counting objects",
          optionUr: "چیزیں گننا",
          isCorrect: true,
        },
        {
          optionEn: "Sleeping",
          optionUr: "سونا",
          isCorrect: false,
        },
        {
          optionEn: "Cooking only",
          optionUr: "صرف کھانا پکانا",
          isCorrect: false,
        },
        {
          optionEn: "Driving",
          optionUr: "گاڑی چلانا",
          isCorrect: false,
        },
      ],
    },

    {
      type: QuizQuestionType.MULTIPLE_CHOICE,
      questionEn: "Which one is a number?",
      questionUr: "ان میں سے کون سا عدد ہے؟",
      explanationEn: "5 is a mathematical number.",
      explanationUr: "5 ایک ریاضیاتی عدد ہے۔",
      order: 2,
      options: [
        {
          optionEn: "Apple",
          optionUr: "سیب",
          isCorrect: false,
        },
        {
          optionEn: "5",
          optionUr: "5",
          isCorrect: true,
        },
        {
          optionEn: "Book",
          optionUr: "کتاب",
          isCorrect: false,
        },
        {
          optionEn: "Chair",
          optionUr: "کرسی",
          isCorrect: false,
        },
      ],
    },
  ];

  for (const item of questions) {
    const question = await prisma.quizQuestion.upsert({
      where: {
        quizId_order: {
          quizId: quiz.id,
          order: item.order,
        },
      },

      update: {
        type: item.type,
        questionEn: item.questionEn,
        questionUr: item.questionUr,
        explanationEn: item.explanationEn,
        explanationUr: item.explanationUr,
      },

      create: {
        quizId: quiz.id,
        type: item.type,
        questionEn: item.questionEn,
        questionUr: item.questionUr,
        explanationEn: item.explanationEn,
        explanationUr: item.explanationUr,
        order: item.order,
      },
    });

    // Remove old options to prevent duplicates
    await prisma.quizOption.deleteMany({
      where: {
        questionId: question.id,
      },
    });

    // Create fresh options
    for (const option of item.options) {
      await prisma.quizOption.create({
        data: {
          questionId: question.id,
          optionEn: option.optionEn,
          optionUr: option.optionUr,
          isCorrect: option.isCorrect,
        },
      });
    }
  }

  console.log("✅ Quiz Seeded Successfully without duplicates");
}

seedQuiz()
  .catch((error) => {
    console.error("❌ Quiz seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });