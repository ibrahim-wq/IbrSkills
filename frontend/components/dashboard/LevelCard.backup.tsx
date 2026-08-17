"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";

import { useLanguage } from "@/app/LanguageProvider";

interface LevelCardProps {
  level: number;
  totalXP: number;
  xpIntoCurrentLevel: number;
  xpNeededForNextLevel: number;
  progressToNextLevel: number;
}

export default function LevelCard({
  level,
  totalXP,
  xpIntoCurrentLevel,
  xpNeededForNextLevel,
  progressToNextLevel,
}: LevelCardProps) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const safeProgress = Math.min(
    100,
    Math.max(0, progressToNextLevel)
  );

  const remainingXP = Math.max(
    0,
    xpNeededForNextLevel - xpIntoCurrentLevel
  );

  return (
    <section
      dir={isUrdu ? "rtl" : "ltr"}
      className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 p-6 text-white shadow-lg transition-all duration-300 hover:shadow-xl sm:p-8"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative">
        {/* Top row */}
        <div className="flex items-start justify-between gap-6">
          {/* Level information */}
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 shadow-[0_0_30px_rgba(163,230,53,0.08)]">
              <span className="text-3xl font-black text-lime-400">
                {level}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <Sparkles
                  size={16}
                  className="text-lime-400"
                />

                <p className="text-sm font-medium uppercase tracking-wider text-slate-400">
                  {isUrdu
                    ? "موجودہ لیول"
                    : "Current Level"}
                </p>
              </div>

              <h2 className="mt-1 text-2xl font-bold text-white">
                {isUrdu
                  ? `لیول ${level}`
                  : `Level ${level}`}
              </h2>
            </div>
          </div>

          {/* Total XP */}
          <div
            className={
              isUrdu
                ? "text-left"
                : "text-right"
            }
          >
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {isUrdu ? "کل XP" : "Total XP"}
            </p>

            <p className="mt-1 text-2xl font-bold text-lime-400">
              {totalXP.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Progress section */}
        <div className="mt-8">
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="font-medium text-slate-300">
              {isUrdu
                ? "اگلے لیول کی پیش رفت"
                : "Progress to Next Level"}
            </span>

            <span className="font-bold text-lime-400">
              {safeProgress}%
            </span>
          </div>

          {/* Progress bar */}
          <div className="mt-3 h-4 overflow-hidden rounded-full border border-white/5 bg-slate-800">
            <div
              className="relative h-full rounded-full bg-lime-400 transition-all duration-700 ease-out"
              style={{
                width: `${safeProgress}%`,
              }}
            >
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/25 to-transparent" />
            </div>
          </div>

          {/* XP details */}
          <div className="mt-3 flex items-center justify-between gap-4 text-sm">
            <span className="text-slate-400">
              {xpIntoCurrentLevel.toLocaleString()} /{" "}
              {xpNeededForNextLevel.toLocaleString()} XP
            </span>

            <span className="text-slate-500">
              {isUrdu
                ? `${remainingXP.toLocaleString()} XP باقی`
                : `${remainingXP.toLocaleString()} XP remaining`}
            </span>
          </div>
        </div>

        {/* Next milestone */}
        <div className="mt-7 flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.035] p-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
              {isUrdu
                ? "اگلا سنگِ میل"
                : "Next Milestone"}
            </p>

            <p className="mt-1 font-semibold text-white">
              {isUrdu
                ? `لیول ${level + 1}`
                : `Level ${level + 1}`}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </section>
  );
}