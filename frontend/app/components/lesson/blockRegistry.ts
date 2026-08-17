import ActivityBlock from "./ActivityBlock";
import CodeBlock from "./CodeBlock";
import DefinitionBlock from "./DefinitionBlock";
import ExampleBlock from "./ExampleBlock";
import FormulaBlock from "./FormulaBlock";
import HeroBlock from "./HeroBlock";
import HomeworkBlock from "./HomeworkBlock";
import ImageBlock from "./ImageBlock";
import ObjectivesBlock from "./ObjectivesBlock";
import QuizBlock from "./QuizBlock";
import SimulationBlock from "./SimulationBlock";
import SummaryBlock from "./SummaryBlock";
import TableBlock from "./TableBlock";
import TheoryBlock from "./TheoryBlock";
import VideoBlock from "./VideoBlock";

export const blockRegistry = {
  hero: HeroBlock,
  objectives: ObjectivesBlock,
  theory: TheoryBlock,
  definition: DefinitionBlock,
  image: ImageBlock,
  example: ExampleBlock,
  activity: ActivityBlock,
  quiz: QuizBlock,
  simulation: SimulationBlock,
  summary: SummaryBlock,
  homework: HomeworkBlock,
  video: VideoBlock,
  code: CodeBlock,
  formula: FormulaBlock,
  table: TableBlock,
} as const;