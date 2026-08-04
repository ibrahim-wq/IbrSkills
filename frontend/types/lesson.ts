export interface Lesson {
  id: string;

  subjectId: string;

  levelId: string;

  unitId: string;

  title: {
    en: string;
    ur: string;
  };

  description: {
    en: string;
    ur: string;
  };
}