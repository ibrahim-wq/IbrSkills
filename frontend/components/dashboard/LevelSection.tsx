"use client";

import { Crown } from "lucide-react";

import { useLanguage } from "@/app/LanguageProvider";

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
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  return (
    <section dir={isUrdu ? "rtl" : "ltr"} className="mb-6">
      <div className="mb-3 flex items-center gap-2 px-1">
        <Crown
          size={19}
          className="text-lime-600 dark:text-lime-400"
        />

        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {isUrdu ? "آپ کی سطح" : "Your Level"}
        </h2>
      </div>

      <LevelCard
        level={level}
        totalXP={totalXP}
        xpIntoCurrentLevel={xpIntoCurrentLevel}
        xpNeededForNextLevel={xpNeededForNextLevel}
        progressToNextLevel={progressToNextLevel}
      />
    </section>
  );
}