import HeroBlock from "./HeroBlock";
import ObjectivesBlock from "./ObjectivesBlock";
import TheoryBlock from "./TheoryBlock";
import DefinitionBlock from "./DefinitionBlock";
import ImageBlock from "./ImageBlock";
import ExampleBlock from "./ExampleBlock";
import ActivityBlock from "./ActivityBlock";
import QuizBlock from "./QuizBlock";
import SimulationBlock from "./SimulationBlock";
import SummaryBlock from "./SummaryBlock";
import HomeworkBlock from "./HomeworkBlock";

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
} as const;