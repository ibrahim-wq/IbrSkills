export interface LessonProgress {
  lessonId: string;

  completed: boolean;

  score: number;

  completedAt?: string;
}