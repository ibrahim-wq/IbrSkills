export interface Course {
  id: string;

  subjectId: number;

  level: number;

  title: {
    en: string;
    ur: string;
  };

  description: {
    en: string;
    ur: string;
  };

  image: string;

  totalLessons: number;

  totalUnits: number;

  totalQuizzes: number;

  totalSimulations: number;

  isPublished: boolean;
}