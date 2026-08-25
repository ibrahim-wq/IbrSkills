import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { completeLesson } from "@/lib/lesson-completion";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    /* =========================================================
       1. AUTHENTICATION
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
       2. REQUEST BODY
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
       3. RESOLVE USER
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
       4. RESOLVE LESSON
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
       5. COMPLETE LESSON
       ========================================================= */

    const result = await completeLesson(
      user.id,
      lesson.id
    );

    /* =========================================================
       6. RESPONSE
       ========================================================= */

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(
      "Error updating lesson progress:",
      error
    );

    const message =
      error instanceof Error
        ? error.message
        : "Internal server error.";

    if (
      message ===
      "Lesson is locked. Complete the previous lesson first."
    ) {
      return NextResponse.json(
        {
          success: false,
          error: message,
        },
        {
          status: 403,
        }
      );
    }

    if (
      message ===
      "Lesson not found or not published." ||
      message === "User not found."
    ) {
      return NextResponse.json(
        {
          success: false,
          error: message,
        },
        {
          status: 404,
        }
      );
    }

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