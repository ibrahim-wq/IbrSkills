import { auth } from "@/auth";
import { calculateLevel } from "@/lib/gamification";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 🎯 Extract lessonId directly from Request Body
    const body = await request.json();
    const lessonId = body?.lessonId;

    if (!lessonId) {
      return NextResponse.json(
        { error: "Lesson ID required" },
        { status: 400 }
      );
    }

    // 🚀 Parallel database fetching for speed optimization
    const [user, lesson] = await Promise.all([
      prisma.user.findUnique({
        where: {
          email: session.user.email,
        },
      }),
      prisma.lesson.findUnique({
        where: {
          id: lessonId,
        },
        select: {
          id: true,
          xpReward: true,
        },
      }),
    ]);

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    if (!lesson) {
      return NextResponse.json(
        { error: "Lesson not found" },
        { status: 404 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      // 1. Check existing progress status
      const existingProgress = await tx.userProgress.findUnique({
        where: {
          userId_lessonId: {
            userId: user.id,
            lessonId,
          },
        },
      });

      const firstCompletion = !existingProgress?.completed;
      const now = new Date();

      // 2. Upsert progress with a single unified timestamp reference
      const savedProgress = await tx.userProgress.upsert({
        where: {
          userId_lessonId: {
            userId: user.id,
            lessonId,
          },
        },
        create: {
          userId: user.id,
          lessonId,
          completed: true,
          percentage: 100,
          completedAt: now,
          lastOpenedAt: now,
        },
        update: {
          completed: true,
          percentage: 100,
          lastOpenedAt: now,
        },
      });

      let finalXP = user.totalXP;
      let currentLevel = user.currentLevel;
      let levelUp = false;
      let levelStats = calculateLevel(user.totalXP);

      // 3. Award XP, recalculate level, and update Daily Goal only on first completion
      if (firstCompletion) {
        finalXP = user.totalXP + lesson.xpReward;
        levelStats = calculateLevel(finalXP);
        currentLevel = levelStats.level;
        levelUp = currentLevel > user.currentLevel;

        await tx.user.update({
          where: {
            id: user.id,
          },
          data: {
            totalXP: {
              increment: lesson.xpReward,
            },
            currentLevel,
          },
        });

        // 4. Update Today's Daily Goal
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const goal = await tx.dailyGoal.upsert({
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
              increment: lesson.xpReward,
            },
          },
          create: {
            userId: user.id,
            date: today,
            targetLessons: 1,
            completedLessons: 1,
            targetXP: 100,
            earnedXP: lesson.xpReward,
          },
        });

        // 5. Refresh goal state from DB to read exact incremented values
        const refreshedGoal = await tx.dailyGoal.findUnique({
          where: {
            id: goal.id,
          },
        });

        if (
          refreshedGoal &&
          !refreshedGoal.completed &&
          refreshedGoal.completedLessons >= refreshedGoal.targetLessons &&
          refreshedGoal.earnedXP >= refreshedGoal.targetXP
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

      return {
        progress: savedProgress,
        firstCompletion,
        xpAwarded: firstCompletion ? lesson.xpReward : 0,
        totalXP: finalXP,
        currentLevel,
        levelUp,
        levelStats,
      };
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Error updating lesson progress:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}