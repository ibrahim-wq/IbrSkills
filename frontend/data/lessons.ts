import type { Lesson } from "@/types/lesson";

export const lessons: Lesson[] = [
  {
    id: "counting",
    subjectId: "mathematics",
    levelId: "stage-1",
    unitId: "numbers",

    title: {
      en: "Lesson 1 - Counting",
      ur: "سبق 1 - گنتی",
    },

    description: {
      en: "Learn counting from 1 to 10.",
      ur: "1 سے 10 تک گنتی سیکھیں۔",
    },
  },

  {
    id: "number-names",
    subjectId: "mathematics",
    levelId: "stage-1",
    unitId: "numbers",

    title: {
      en: "Lesson 2 - Number Names",
      ur: "سبق 2 - اعداد کے نام",
    },

    description: {
      en: "Learn number names.",
      ur: "اعداد کے نام سیکھیں۔",
    },
  },

  {
    id: "addition-basics",
    subjectId: "mathematics",
    levelId: "stage-1",
    unitId: "addition",

    title: {
      en: "Lesson 1 - Basic Addition",
      ur: "سبق 1 - بنیادی جمع",
    },

    description: {
      en: "Learn simple addition.",
      ur: "سادہ جمع سیکھیں۔",
    },
  },

  {
    id: "sound-introduction",
    subjectId: "physics",
    levelId: "stage-1",
    unitId: "sound",

    title: {
      en: "Lesson 1 - What is Sound?",
      ur: "سبق 1 - آواز کیا ہے؟",
    },

    description: {
      en: "Introduction to sound.",
      ur: "آواز کا تعارف۔",
    },
  },
];