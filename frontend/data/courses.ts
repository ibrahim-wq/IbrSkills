import type { Course } from "@/types/course";

export const courses: Course[] = [
  {
    id: "math-level-1",

    subjectId: 1,

    level: 1,

    title: {
      en: "Mathematics Level 1",
      ur: "ریاضی لیول 1",
    },

    description: {
      en: "Build strong mathematical thinking through interactive lessons.",
      ur: "انٹرایکٹو اسباق کے ذریعے مضبوط ریاضیاتی سوچ پیدا کریں۔",
    },

    image: "/courses/math-level-1.webp",

    totalLessons: 25,

    totalUnits: 5,

    totalQuizzes: 5,

    totalSimulations: 12,

    isPublished: false,
  },
];