import type { LessonContentBlock } from "@/types/contentBlock";
export const lessonContent: LessonContentBlock[] = [
  {
    id: "hero-1",

    lessonId: "counting",

    type: "hero",

    title: {
      en: "Counting",
      ur: "گنتی",
    },

    content: {
      en: "Welcome to your first Mathematics lesson.",
      ur: "ریاضی کے پہلے سبق میں خوش آمدید۔",
    },
  },

  {
    id: "definition-1",

    lessonId: "counting",

    type: "definition",

    title: {
      en: "Definition",
      ur: "تعریف",
    },

    content: {
      en: "Counting means determining how many objects are present.",
      ur: "گنتی سے مراد اشیاء کی تعداد معلوم کرنا ہے۔",
    },
  },

  {
    id: "example-1",

    lessonId: "counting",

    type: "example",

    title: {
      en: "Example",
      ur: "مثال",
    },

    content: {
      en: "🍎🍎🍎 = 3 Apples",
      ur: "🍎🍎🍎 = 3 سیب",
    },
  },

  {
    id: "summary-1",

    lessonId: "counting",

    type: "summary",

    title: {
      en: "Summary",
      ur: "خلاصہ",
    },

    content: {
      en: "Today you learned counting.",
      ur: "آج آپ نے گنتی سیکھی۔",
    },
  },
];