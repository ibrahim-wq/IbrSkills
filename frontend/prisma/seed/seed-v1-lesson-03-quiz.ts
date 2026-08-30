import "dotenv/config";
import { prisma } from "../../lib/prisma";

async function main() {
  const lesson = await prisma.lesson.findFirst({
    where: {
      slug: "counting-objects",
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
    throw new Error("Lesson 03 'counting-objects' not found.");
  }

  // Remove existing quiz for this lesson if it exists
  await prisma.quiz.deleteMany({
    where: {
      lessonId: lesson.id,
    },
  });

  const quiz = await prisma.quiz.create({
    data: {
      lessonId: lesson.id,
      titleEn: "Counting Objects - Quiz",
      titleUr: "چیزیں گننا - کوئز",
      passingMarks: 60,
    },
  });

  const questions = [
    {
      order: 1,
      questionEn: "What does counting help us find?",
      questionUr: "گنتی ہمیں کیا معلوم کرنے میں مدد دیتی ہے؟",
      type: "MULTIPLE_CHOICE" as const,
      options: [
        {
          optionEn: "How many objects there are",
          optionUr: "کتنی چیزیں موجود ہیں",
          isCorrect: true,
        },
        {
          optionEn: "What color the objects are",
          optionUr: "چیزوں کا رنگ کیا ہے",
          isCorrect: false,
        },
        {
          optionEn: "What the objects sound like",
          optionUr: "چیزوں کی آواز کیسی ہے",
          isCorrect: false,
        },
        {
          optionEn: "What the objects smell like",
          optionUr: "چیزوں کی خوشبو کیسی ہے",
          isCorrect: false,
        },
      ],
    },

    {
      order: 2,
      questionEn: "How should we count a group of objects?",
      questionUr: "ہم چیزوں کے ایک گروپ کو کیسے گنیں؟",
      type: "MULTIPLE_CHOICE" as const,
      options: [
        {
          optionEn: "Count each object one time",
          optionUr: "ہر چیز کو ایک مرتبہ گنیں",
          isCorrect: true,
        },
        {
          optionEn: "Skip some objects",
          optionUr: "کچھ چیزیں چھوڑ دیں",
          isCorrect: false,
        },
        {
          optionEn: "Count the same object many times",
          optionUr: "ایک ہی چیز کو کئی مرتبہ گنیں",
          isCorrect: false,
        },
        {
          optionEn: "Guess the total",
          optionUr: "کل تعداد کا اندازہ لگائیں",
          isCorrect: false,
        },
      ],
    },

    {
      order: 3,
      questionEn: "If we count four pencils as 1, 2, 3, 4, how many pencils are there?",
      questionUr:
        "اگر ہم چار پنسلوں کو 1، 2، 3، 4 گنیں تو وہاں کتنی پنسلیں ہیں؟",
      type: "MULTIPLE_CHOICE" as const,
      options: [
        {
          optionEn: "2",
          optionUr: "2",
          isCorrect: false,
        },
        {
          optionEn: "3",
          optionUr: "3",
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
      ],
    },

    {
      order: 4,
      questionEn: "When counting objects, each object should be counted once.",
      questionUr: "چیزیں گنتے وقت ہر چیز کو ایک مرتبہ گننا چاہیے۔",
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
      questionEn: "What does the last counting number tell us?",
      questionUr: "گنتی کا آخری عدد ہمیں کیا بتاتا ہے؟",
      type: "MULTIPLE_CHOICE" as const,
      options: [
        {
          optionEn: "The total number of objects",
          optionUr: "چیزوں کی کل تعداد",
          isCorrect: true,
        },
        {
          optionEn: "The color of the objects",
          optionUr: "چیزوں کا رنگ",
          isCorrect: false,
        },
        {
          optionEn: "The size of the objects",
          optionUr: "چیزوں کا سائز",
          isCorrect: false,
        },
        {
          optionEn: "The shape of the objects",
          optionUr: "چیزوں کی شکل",
          isCorrect: false,
        },
      ],
    },
  ];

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
  console.log(" IbrSkills V1 — Lesson 03 Quiz");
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
