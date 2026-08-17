import Card from "@/components/ui/Card";

type AchievementCardProps = {
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  icon: string;
  progress: number;
  completed: boolean;
};

export default function AchievementCard({
  titleEn,
  titleUr,
  descriptionEn,
  descriptionUr,
  icon,
  progress,
  completed,
}: AchievementCardProps) {
  const safeProgress = Math.max(
    0,
    Math.min(progress, 100)
  );

  return (
    <Card className="h-full">
      <div className="flex h-full flex-col gap-4">

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">

            {/* Achievement Icon */}
            <div
              className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-accent-soft
                text-2xl
              "
            >
              {icon}
            </div>

            {/* Title */}
            <div className="min-w-0">
              <h3 className="truncate text-lg font-bold text-foreground">
                {titleEn}
              </h3>

              <p className="mt-1 text-sm text-muted">
                {titleUr}
              </p>
            </div>
          </div>

          {/* Status */}
          {completed ? (
            <span
              className="
                shrink-0
                rounded-full
                bg-success-soft
                px-3
                py-1
                text-xs
                font-semibold
                text-success
              "
            >
              Completed
            </span>
          ) : (
            <span
              className="
                shrink-0
                rounded-full
                bg-surface-soft
                px-3
                py-1
                text-xs
                font-semibold
                text-muted
              "
            >
              In Progress
            </span>
          )}
        </div>

        {/* Description */}
        <div>
          <p className="text-sm leading-6 text-muted">
            {descriptionEn}
          </p>

          <p
            dir="rtl"
            className="mt-1 text-sm leading-6 text-muted"
          >
            {descriptionUr}
          </p>
        </div>

        {/* Progress */}
        <div className="mt-auto pt-2">

          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted">
              Progress
            </span>

            <span className="font-semibold text-foreground">
              {safeProgress}%
            </span>
          </div>

          {/* Progress Track */}
          <div className="h-3 w-full overflow-hidden rounded-full bg-surface-soft">

            {/* Progress Value */}
            <div
              className="
                h-full
                rounded-full
                bg-warning
                transition-all
                duration-500
                ease-out
              "
              style={{
                width: `${safeProgress}%`,
              }}
            />
          </div>

          <p className="mt-2 text-xs font-medium text-muted">
            {safeProgress}% Complete
          </p>
        </div>
      </div>
    </Card>
  );
}