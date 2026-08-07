import LevelCard from "./LevelCard";

type Props = {
  level: number;
  totalXP: number;
  xpIntoCurrentLevel: number;
  xpNeededForNextLevel: number;
  progressToNextLevel: number;
};

export default function LevelSection({
  level,
  totalXP,
  xpIntoCurrentLevel,
  xpNeededForNextLevel,
  progressToNextLevel,
}: Props) {
  return (
    <LevelCard
      level={level}
      totalXP={totalXP}
      xpIntoCurrentLevel={xpIntoCurrentLevel}
      xpNeededForNextLevel={xpNeededForNextLevel}
      progressToNextLevel={progressToNextLevel}
    />
  );
}