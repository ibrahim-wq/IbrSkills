import { NextResponse } from "next/server";

import { auth } from "@/auth";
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
      lessonId: rawLessonId,
      lessonSlug: rawLessonSlug,
      unitSlug: rawUnitSlug,
      seconds: rawSeconds,
    } = body as {
      lessonId?: unknown;
      lessonSlug?: unknown;
      unitSlug?: unknown;
      seconds?: unknown;
    };

    /* =========================================================
       SUPPORT BOTH:
       - lessonSlug
       - lessonId
       
       Existing LessonTimeTracker sends lessonId,
       but that value is currently the URL slug.
       ========================================================= */

    const lessonIdentifier =
      typeof rawLessonSlug === "string"
        ? rawLessonSlug.trim().toLowerCase()
        : typeof rawLessonId === "string"
          ? rawLessonId.trim().toLowerCase()
          : "";

    const unitSlug =
      typeof rawUnitSlug === "string"
        ? rawUnitSlug.trim().toLowerCase()
        : "";

    const seconds =
      typeof rawSeconds === "number"
        ? rawSeconds
        : Number(rawSeconds);

    /* =========================================================
       VALIDATION
       ========================================================= */

    if (!lessonIdentifier) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson identifier required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!Number.isFinite(seconds)) {
      return NextResponse.json(
        {
          success: false,
          error: "Valid seconds value required.",
        },
        {
          status: 400,
        }
      );
    }

    const safeSeconds = Math.max(
      0,
      Math.floor(seconds)
    );

    if (safeSeconds <= 0) {
      return NextResponse.json({
        success: true,
        data: {
          timeSpent: 0,
        },
      });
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
        isPublished: true,

        OR: [
          {
            slug: lessonIdentifier,
          },
          {
            id: lessonIdentifier,
          },
        ],

        ...(unitSlug
          ? {
            unit: {
              slug: unitSlug,
            },
          }
          : {}),
      },

      select: {
        id: true,
        slug: true,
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
        lessonSlug: lesson.slug,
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