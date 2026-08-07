import { ReactNode } from "react";

import StatsCard from "./StatsCard";

type Props = {
  subjectCount: number;
  lessonCount: number;
  totalXP: number;
  streak: number;
  icons: {
    subject: ReactNode;
    lesson: ReactNode;
    xp: ReactNode;
    streak: ReactNode;
  };
};

export default function StudentStats({
  subjectCount,
  lessonCount,
  totalXP,
  streak,
  icons,
}: Props) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <StatsCard
        title="Subjects"
        value={subjectCount}
        icon={icons.subject}
      />

      <StatsCard
        title="Lessons"
        value={lessonCount}
        icon={icons.lesson}
      />

      <StatsCard
        title="XP Points"
        value={totalXP}
        icon={icons.xp}
      />

      <StatsCard
        title="Learning Streak"
        value={`${streak} Day${streak === 1 ? "" : "s"}`}
        icon={icons.streak}
      />
    </section>
  );
}