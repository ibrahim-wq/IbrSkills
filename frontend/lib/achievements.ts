export interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  completed: boolean;
}

export function getAchievements(
  completedLessons: number
): Achievement[] {
  return [
    {
      id: "first-lesson",
      title: "First Lesson",
      description: "Complete your first lesson.",
      progress: Math.min(
        100,
        completedLessons * 100
      ),
      completed: completedLessons >= 1,
    },
    {
      id: "ten-lessons",
      title: "Learning Explorer",
      description: "Complete 10 lessons.",
      progress: Math.min(
        100,
        Math.round((completedLessons / 10) * 100)
      ),
      completed: completedLessons >= 10,
    },
    {
      id: "fifty-lessons",
      title: "Knowledge Master",
      description: "Complete 50 lessons.",
      progress: Math.min(
        100,
        Math.round((completedLessons / 50) * 100)
      ),
      completed: completedLessons >= 50,
    },
  ];
}