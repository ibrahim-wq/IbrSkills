import { getTodayGoal } from "@/lib/dailyGoals";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, lessonId } = body;

    if (!userId || !lessonId) {
      return NextResponse.json(
        {
          success: false,
          error: "userId and lessonId are required",
        },
        {
          status: 400,
        }
      );
    }

    // Step 2: Check if lesson exists to get xpReward
    const lesson = await prisma.lesson.findUnique({
      where: {
        id: lessonId,
      },
    });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson not found",
        },
        {
          status: 404,
        }
      );
    }

    // Check if lesson was already completed (to prevent XP/Goal exploit)
    const existingProgress = await prisma.userProgress.findUnique({
      where: {
        userId_lessonId: {
          userId,
          lessonId,
        },
      },
    });

    const isFirstCompletion = !existingProgress?.completed;

    // Update or create user progress
    const progress = await prisma.userProgress.upsert({
      where: {
        userId_lessonId: {
          userId,
          lessonId,
        },
      },
      update: {
        completed: true,
        percentage: 100,
        completedAt: new Date(),
        lastOpenedAt: new Date(),
      },
      create: {
        userId,
        lessonId,
        completed: true,
        percentage: 100,
        completedAt: new Date(),
        lastOpenedAt: new Date(),
      },
    });

    // Only reward XP and update Daily Goal if completing for the FIRST time
    if (isFirstCompletion) {
      // Step 3: Increment User's Total XP
      await prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          totalXP: {
            increment: lesson.xpReward,
          },
        },
      });

      // Step 4: Fetch Today's Daily Goal
      const goal = await getTodayGoal(userId);

      // Step 5: Update Daily Goal Progress
      const updatedGoal = await prisma.dailyGoal.update({
        where: {
          id: goal.id,
        },
        data: {
          completedLessons: {
            increment: 1,
          },
          earnedXP: {
            increment: lesson.xpReward,
          },
        },
      });

      // Check if goal conditions are now met
      if (
        !updatedGoal.completed &&
        updatedGoal.completedLessons >= updatedGoal.targetLessons &&
        updatedGoal.earnedXP >= updatedGoal.targetXP
      ) {
        await prisma.dailyGoal.update({
          where: {
            id: goal.id,
          },
          data: {
            completed: true,
          },
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: "Lesson completed successfully",
      data: progress,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: String(error),
      },
      {
        status: 500,
      }
    );
  }
}