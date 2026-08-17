export type SimulationId =
  | "number-line";

export type SimulationConfig = {
  id: SimulationId;
  title: string;
  description: string;
};

export type SimulationProps = {
  lessonId: string;
};