import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    /* =========================================================
       AUTHENTICATION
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

    const body = await request.json();

    const lessonId =
      typeof body?.lessonId === "string"
        ? body.lessonId.trim()
        : "";

    const seconds =
      typeof body?.seconds === "number"
        ? Math.floor(body.seconds)
        : 0;

    if (!lessonId) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson ID required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!Number.isFinite(seconds) || seconds <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Valid time in seconds is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Prevent unreasonable client values.
     *
     * The tracker will normally send small intervals,
     * but the server should never blindly trust client input.
     */
    const safeSeconds = Math.min(seconds, 3600);

    /* =========================================================
       RESOLVE USER
       ========================================================= */

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },

      select: {
        id: true,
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
       VERIFY LESSON
       ========================================================= */

    const lesson = await prisma.lesson.findFirst({
      where: {
        id: lessonId,
        isPublished: true,
      },

      select: {
        id: true,
      },
    });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson not found or not published.",
        },
        {
          status: 404,
        }
      );
    }

    /* =========================================================
       SAVE TIME
       ========================================================= */

    const progress =
      await prisma.userProgress.upsert({
        where: {
          userId_lessonId: {
            userId: user.id,
            lessonId: lesson.id,
          },
        },

        create: {
          userId: user.id,
          lessonId: lesson.id,
          timeSpent: safeSeconds,
          lastOpenedAt: new Date(),
        },

        update: {
          timeSpent: {
            increment: safeSeconds,
          },

          lastOpenedAt: new Date(),
        },

        select: {
          id: true,
          lessonId: true,
          timeSpent: true,
          completed: true,
        },
      });

    /* =========================================================
       RESPONSE
       ========================================================= */

    return NextResponse.json({
      success: true,

      data: {
        lessonId: progress.lessonId,
        timeSpent: progress.timeSpent,
        completed: progress.completed,
      },
    });
  } catch (error) {
    console.error(
      "Error updating lesson time:",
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