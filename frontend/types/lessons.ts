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
      en: "Learn how to count numbers.",
      ur: "اعداد کی گنتی سیکھیں۔",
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
    id: "basic-addition",
    subjectId: "mathematics",
    levelId: "stage-1",
    unitId: "addition",

    title: {
      en: "Lesson 1 - Basic Addition",
      ur: "سبق 1 - بنیادی جمع",
    },

    description: {
      en: "Learn simple addition.",
      ur: "بنیادی جمع سیکھیں۔",
    },
  },
];