import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { checkAchievements } from "@/lib/achievement-engine";
import {
  DAILY_GOAL_TARGET_LESSONS,
  DAILY_GOAL_TARGET_XP,
} from "@/lib/daily-goal-config";
import { getPakistanStartOfDay } from "@/lib/date/pakistan";
import { calculateLevel } from "@/lib/gamification";
import { canAccessLesson } from "@/lib/lesson-access";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    /* =========================================================
       AUTHENTICATED USER
       ========================================================= */

    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    /* =========================================================
       REQUEST BODY
       ========================================================= */

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON body.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      typeof body !== "object" ||
      body === null
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request body.",
        },
        {
          status: 400,
        }
      );
    }

    const {
      lessonSlug: rawLessonSlug,
      unitSlug: rawUnitSlug,
    } = body as {
      lessonSlug?: unknown;
      unitSlug?: unknown;
    };

    const lessonSlug =
      typeof rawLessonSlug === "string"
        ? rawLessonSlug.trim().toLowerCase()
        : "";

    const unitSlug =
      typeof rawUnitSlug === "string"
        ? rawUnitSlug.trim().toLowerCase()
        : "";

    if (!lessonSlug) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson slug required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!unitSlug) {
      return NextResponse.json(
        {
          success: false,
          error: "Unit slug required.",
        },
        {
          status: 400,
        }
      );
    }

    /* =========================================================
       RESOLVE USER
       ========================================================= */

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
      select: {
        id: true,
        totalXP: true,
        currentLevel: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: "User not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =========================================================
       RESOLVE LESSON
       ========================================================= */

    const lesson = await prisma.lesson.findFirst({
      where: {
        slug: lessonSlug,
        isPublished: true,
        unit: {
          slug: unitSlug,
        },
      },
      select: {
        id: true,
        slug: true,
        unitId: true,
        xpReward: true,
      },
    });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Lesson not found or not published.",
        },
        {
          status: 404,
        }
      );
    }

    /* =========================================================
       LESSON ACCESS CONTROL
       =========================================================
       
       A student can complete:
       - the first published lesson, or
       - a lesson whose previous published lesson
         has already been completed.
       
       This check is performed on the server so that a
       locked lesson cannot be completed by directly calling
       the API.
       */

    const hasAccess = await canAccessLesson(
      user.id,
      lesson.id
    );

    if (!hasAccess) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Lesson is locked. Complete the previous lesson first.",
        },
        {
          status: 403,
        }
      );
    }

    /* =========================================================
       SAVE PROGRESS + XP + DAILY GOAL
       ========================================================= */

    const result = await prisma.$transaction(
      async (tx) => {
        /* =====================================================
           EXISTING PROGRESS
           ===================================================== */

        const existingProgress =
          await tx.userProgress.findUnique({
            where: {
              userId_lessonId: {
                userId: user.id,
                lessonId: lesson.id,
              },
            },
          });

        /*
         * XP and Daily Goal are awarded only on the
         * first completion.
         */
        const firstCompletion =
          !existingProgress?.completed;

        const now = new Date();

        /* =====================================================
           USER PROGRESS
           ===================================================== */

        const savedProgress =
          await tx.userProgress.upsert({
            where: {
              userId_lessonId: {
                userId: user.id,
                lessonId: lesson.id,
              },
            },

            create: {
              userId: user.id,
              lessonId: lesson.id,
              completed: true,
              percentage: 100,
              completedAt: now,
              lastOpenedAt: now,
            },

            update: {
              completed: true,
              percentage: 100,
              completedAt:
                existingProgress?.completedAt ??
                now,
              lastOpenedAt: now,
            },
          });

        /* =====================================================
           XP / LEVEL
           ===================================================== */

        let finalXP = user.totalXP;
        let currentLevel = user.currentLevel;
        let levelUp = false;

        let levelStats =
          calculateLevel(user.totalXP);

        if (firstCompletion) {
          finalXP =
            user.totalXP + lesson.xpReward;

          levelStats =
            calculateLevel(finalXP);

          currentLevel =
            levelStats.level;

          levelUp =
            currentLevel >
            user.currentLevel;

          await tx.user.update({
            where: {
              id: user.id,
            },

            data: {
              totalXP: {
                increment:
                  lesson.xpReward,
              },

              currentLevel,
            },
          });

          /* ===================================================
             DAILY GOAL
             Pakistan timezone
             =================================================== */

          const today =
            getPakistanStartOfDay();

          const goal =
            await tx.dailyGoal.upsert({
              where: {
                userId_date: {
                  userId: user.id,
                  date: today,
                },
              },

              update: {
                completedLessons: {
                  increment: 1,
                },

                earnedXP: {
                  increment:
                    lesson.xpReward,
                },
              },

              create: {
                userId: user.id,
                date: today,
                targetLessons:
                  DAILY_GOAL_TARGET_LESSONS,
                completedLessons: 1,
                targetXP:
                  DAILY_GOAL_TARGET_XP,
                earnedXP:
                  lesson.xpReward,
              },
            });

          /* ===================================================
             CHECK DAILY GOAL
             =================================================== */

          const refreshedGoal =
            await tx.dailyGoal.findUnique({
              where: {
                id: goal.id,
              },
            });

          if (
            refreshedGoal &&
            !refreshedGoal.completed &&
            refreshedGoal.completedLessons >=
            refreshedGoal.targetLessons &&
            refreshedGoal.earnedXP >=
            refreshedGoal.targetXP
          ) {
            await tx.dailyGoal.update({
              where: {
                id: refreshedGoal.id,
              },

              data: {
                completed: true,
              },
            });
          }
        }

        /* =====================================================
           TRANSACTION RESULT
           ===================================================== */

        return {
          progress: savedProgress,

          firstCompletion,

          xpAwarded: firstCompletion
            ? lesson.xpReward
            : 0,

          totalXP: finalXP,

          currentLevel,

          levelUp,

          levelStats,
        };
      }
    );

    /* =========================================================
       ACHIEVEMENTS
       ========================================================= */

    const newlyUnlocked =
      await checkAchievements(user.id);

    /* =========================================================
       RESPONSE
       ========================================================= */

    return NextResponse.json({
      success: true,

      data: {
        ...result,

        newlyUnlocked:
          newlyUnlocked?.newlyUnlocked ?? [],
      },
    });
  } catch (error) {
    console.error(
      "Error updating lesson progress:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error.",
      },
      {
        status: 500,
      }
    );
  }
}