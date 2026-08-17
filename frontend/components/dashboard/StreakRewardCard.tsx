import Card from "@/components/ui/Card";

type Props = {
  currentStreak: number;
  nextMilestone: number;
  rewardXP: number;
  progress: number;
};

export default function StreakRewardCard({
  currentStreak,
  nextMilestone,
  rewardXP,
  progress,
}: Props) {
  const safeProgress = Math.max(
    0,
    Math.min(progress, 100)
  );

  return (
    <Card>
      <section>
        <div className="flex items-start justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-[var(--foreground)]">
              🔥 Learning Streak
            </h2>

            <p className="mt-2 text-[var(--muted)]">
              {currentStreak} Day
              {currentStreak !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold text-[var(--foreground)]">
              Next Reward
            </p>

            <p className="mt-1 font-bold text-[var(--primary)]">
              {nextMilestone} Days
            </p>
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex justify-between text-sm">
            <span className="text-[var(--muted)]">
              Progress
            </span>

            <span className="font-medium text-[var(--foreground)]">
              {currentStreak} / {nextMilestone}
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-[var(--surface-soft)]">
            <div
              className="
                h-full
                rounded-full
                bg-orange-500
                transition-all
                duration-500
              "
              style={{
                width: `${safeProgress}%`,
              }}
            />
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-orange-200/50 bg-orange-50 p-4 dark:border-orange-900/40 dark:bg-orange-950/30">
          <p className="font-semibold text-orange-700 dark:text-orange-300">
            🎁 Reward
          </p>

          <p className="mt-1 text-sm text-orange-800/80 dark:text-orange-200/80">
            Reach {nextMilestone} days to earn{" "}
            <strong>{rewardXP} XP</strong>.
          </p>
        </div>
      </section>
    </Card>
  );
}