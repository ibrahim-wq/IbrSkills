"use client";

import { useLanguage } from "@/app/LanguageProvider";

type LevelCardProps = {
  level: number;
  totalXP: number;
  xpIntoCurrentLevel: number;
  xpNeededForNextLevel: number;
  progressToNextLevel: number;
};

export default function LevelCard({
  level,
  totalXP,
  xpIntoCurrentLevel,
  xpNeededForNextLevel,
  progressToNextLevel,
}: LevelCardProps) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const safeProgress = Math.max(
    0,
    Math.min(progressToNextLevel, 100)
  );

  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-5
        shadow-sm
        dark:border-slate-800
        dark:bg-slate-900
      "
    >
      {/* LEVEL HEADER */}

      <div
        className="
          flex
          items-center
          justify-between
          gap-4
        "
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            {isUrdu ? "موجودہ سطح" : "Current Level"}
          </p>

          <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-white">
            {isUrdu
              ? `سطح ${level}`
              : `Level ${level}`}
          </p>
        </div>

        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-xl
            bg-lime-100
            text-lg
            font-bold
            text-lime-700
            dark:bg-lime-400/10
            dark:text-lime-400
          "
        >
          {level}
        </div>
      </div>

      {/* TOTAL XP */}

      <div className="mt-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-500 dark:text-slate-400">
            {isUrdu ? "کل XP" : "Total XP"}
          </span>

          <span className="font-semibold text-slate-900 dark:text-white">
            {totalXP} XP
          </span>
        </div>
      </div>

      {/* NEXT LEVEL PROGRESS */}

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-slate-500 dark:text-slate-400">
            {isUrdu
              ? "اگلی سطح کی پیش رفت"
              : "Progress to Next Level"}
          </span>

          <span className="font-semibold text-slate-900 dark:text-white">
            {safeProgress}%
          </span>
        </div>

        <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="
              h-full
              rounded-full
              bg-lime-500
              transition-all
              duration-500
              ease-out
            "
            style={{
              width: `${safeProgress}%`,
            }}
          />
        </div>
      </div>

      {/* XP DETAILS */}

      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400">
          {xpIntoCurrentLevel} XP
        </span>

        <span className="text-slate-500 dark:text-slate-400">
          {xpNeededForNextLevel} XP
        </span>
      </div>

      <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
        {isUrdu
          ? "اگلی سطح تک پہنچنے کے لیے سیکھتے رہیں۔"
          : "Keep learning to reach the next level."}
      </p>
    </div>
  );
}