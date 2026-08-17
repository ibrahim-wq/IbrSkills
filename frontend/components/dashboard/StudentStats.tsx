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
    <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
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
        value={totalXP.toLocaleString()}
        icon={icons.xp}
      />

      <StatsCard
        title="Learning Streak"
        value={`${streak} ${streak === 1 ? "Day" : "Days"}`}
        icon={icons.streak}
      />
    </section>
  );
}
