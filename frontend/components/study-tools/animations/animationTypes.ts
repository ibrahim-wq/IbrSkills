export type AnimationId =
  | "number-line-movement";

export type AnimationConfig = {
  id: AnimationId;
  title: string;
};

export type AnimationProps = {
  lessonId: string;
};