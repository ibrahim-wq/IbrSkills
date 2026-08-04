export type ContentBlockType =
  | "hero"
  | "objectives"
  | "theory"
  | "definition"
  | "image"
  | "example"
  | "activity"
  | "quiz"
  | "simulation"
  | "summary"
  | "homework";

export interface LessonContentBlock {
  id: string;

  lessonId: string;

  type: ContentBlockType;

  title: {
    en: string;
    ur: string;
  };

  content: {
    en: string;
    ur: string;
  };
}