export interface LevelInfo {
  level: number;
  xpForCurrentLevel: number;
  xpForNextLevel: number;
  xpIntoCurrentLevel: number;
  xpNeededForNextLevel: number;
  progressToNextLevel: number;
}

const XP_SCALE_FACTOR = 25;

/**
 * Calculates user level and progression metrics based on total XP.
 */
export function calculateLevel(totalXP: number): LevelInfo {
  const safeXP = Math.max(0, totalXP);

  const level =
    Math.floor(Math.sqrt(safeXP / XP_SCALE_FACTOR)) + 1;

  const xpForCurrentLevel =
    Math.pow(level - 1, 2) * XP_SCALE_FACTOR;

  const xpForNextLevel =
    Math.pow(level, 2) * XP_SCALE_FACTOR;

  const xpIntoCurrentLevel =
    safeXP - xpForCurrentLevel;

  const xpNeededForNextLevel =
    xpForNextLevel - xpForCurrentLevel;

  const progressToNextLevel = Math.min(
    100,
    Math.round(
      (xpIntoCurrentLevel / xpNeededForNextLevel) * 100
    )
  );

  return {
    level,
    xpForCurrentLevel,
    xpForNextLevel,
    xpIntoCurrentLevel,
    xpNeededForNextLevel,
    progressToNextLevel,
  };
}