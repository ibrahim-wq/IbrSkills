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
  | "homework"
  | "video"
  | "code"
  | "formula"
  | "table";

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

  imageUrl: string | null;

  videoUrl: string | null;

  code: string | null;

  formula: string | null;

  tableData: unknown | null;
}