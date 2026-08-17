"use client";

import {
  Atom,
  BookOpen,
  Brain,
  Calculator,
} from "lucide-react";

type SubjectProgress = {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  icon: string | null;
  color: string | null;
  totalLessons: number;
  completedLessons: number;
  percentage: number;
  earnedXP: number;
};

type SubjectProgressCardProps = {
  subjects: SubjectProgress[];
};

function getSubjectIcon(
  nameEn: string,
  slug: string,
  icon?: string | null,
) {
  const value = `${nameEn} ${slug} ${icon ?? ""}`.toLowerCase();

  if (
    value.includes("math") ||
    value.includes("calculator") ||
    value.includes("ریاضی")
  ) {
    return Calculator;
  }

  if (
    value.includes("physics") ||
    value.includes("atom") ||
    value.includes("طبیعیات")
  ) {
    return Atom;
  }

  if (
    value.includes("artificial") ||
    value.includes("intelligence") ||
    value.includes("ai") ||
    value.includes("brain") ||
    value.includes("مصنوعی")
  ) {
    return Brain;
  }

  return BookOpen;
}

function getProgress(
  percentage: number,
  totalLessons: number,
) {
  if (totalLessons <= 0) {
    return 0;
  }

  return Math.min(
    100,
    Math.max(0, Math.round(percentage)),
  );
}

export default function SubjectProgressCard({
  subjects,
}: SubjectProgressCardProps) {
  return (
    <section
      className="
        rounded-2xl
        border
        border-[var(--border)]
        bg-[var(--surface)]
        p-6
        shadow-sm
        transition-colors
      "
    >
      {/* Header */}
      <div className="mb-6">
        <h2
          className="
            text-xl
            font-bold
            text-[var(--foreground)]
          "
        >
          Subject Progress
        </h2>

        <p
          className="
            mt-1
            text-sm
            text-[var(--muted)]
          "
        >
          Track your learning progress across subjects.
        </p>
      </div>

      {/* Subjects */}
      <div className="space-y-7">
        {subjects.map((subject) => {
          const hasLessons = subject.totalLessons > 0;

          const progress = getProgress(
            subject.percentage,
            subject.totalLessons,
          );

          const Icon = getSubjectIcon(
            subject.nameEn,
            subject.slug,
            subject.icon,
          );

          return (
            <div
              key={subject.id}
              className="group"
            >
              {/* Subject Header */}
              <div className="mb-3 flex items-center gap-4">
                {/* Icon */}
                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-[var(--border)]
                    bg-[var(--surface-soft)]
                    text-[var(--primary)]
                    transition-all
                    duration-200
                    group-hover:scale-105
                  "
                >
                  <Icon
                    size={24}
                    strokeWidth={2}
                  />
                </div>

                {/* Subject Information */}
                <div className="min-w-0 flex-1">
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      gap-4
                    "
                  >
                    <div className="min-w-0">
                      <h3
                        className="
                          truncate
                          text-base
                          font-semibold
                          text-[var(--foreground)]
                        "
                      >
                        {subject.nameEn}
                      </h3>

                      <p
                        dir="rtl"
                        className="
                          mt-0.5
                          text-sm
                          text-[var(--muted)]
                        "
                      >
                        {subject.nameUr}
                      </p>
                    </div>

                    {hasLessons && (
                      <span
                        className="
                          shrink-0
                          text-sm
                          font-bold
                          text-[var(--foreground)]
                        "
                      >
                        {progress}%
                      </span>
                    )}
                  </div>

                  {/* Lesson / Empty State */}
                  {hasLessons ? (
                    <div
                      className="
                        mt-2
                        flex
                        items-center
                        justify-between
                        gap-4
                      "
                    >
                      <span
                        className="
                          text-sm
                          text-[var(--muted)]
                        "
                      >
                        {subject.completedLessons} /{" "}
                        {subject.totalLessons} Lessons
                      </span>

                      <span
                        className="
                          text-xs
                          font-medium
                          text-[var(--muted)]
                        "
                      >
                        {subject.earnedXP.toLocaleString()} XP
                      </span>
                    </div>
                  ) : (
                    <p
                      className="
                        mt-2
                        text-sm
                        font-medium
                        text-[var(--muted)]
                      "
                    >
                      No lessons available yet
                    </p>
                  )}
                </div>
              </div>

              {/* Progress / Empty State */}
              {hasLessons ? (
                <div
                  className="
                    h-2.5
                    w-full
                    overflow-hidden
                    rounded-full
                    bg-[var(--border)]
                  "
                >
                  <div
                    className="
                      h-full
                      rounded-full
                      bg-[var(--primary)]
                      transition-all
                      duration-500
                      ease-out
                    "
                    style={{
                      width: `${progress}%`,
                    }}
                  />
                </div>
              ) : (
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    rounded-lg
                    border
                    border-dashed
                    border-[var(--border)]
                    bg-[var(--surface-soft)]
                    px-3
                    py-2
                  "
                >
                  <BookOpen
                    size={15}
                    className="text-[var(--muted)]"
                  />

                  <span
                    className="
                      text-xs
                      text-[var(--muted)]
                    "
                  >
                    Lessons will appear here when they are published.
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}