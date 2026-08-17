export type StreakReward = {
  currentStreak: number;
  nextMilestone: number;
  rewardXP: number;
  progress: number;
};

export function getStreakReward(
  currentStreak: number
): StreakReward {
  const milestones = [
    { days: 3, xp: 25 },
    { days: 7, xp: 50 },
    { days: 15, xp: 100 },
    { days: 30, xp: 250 },
    { days: 60, xp: 500 },
    { days: 100, xp: 1000 },
  ];

  const next =
    milestones.find(
      (m) => currentStreak < m.days
    ) ?? {
      days: currentStreak,
      xp: 1000,
    };

  const progress =
    Math.min(
      (currentStreak / next.days) * 100,
      100
    );

  return {
    currentStreak,
    nextMilestone: next.days,
    rewardXP: next.xp,
    progress: Math.round(progress),
  };
}