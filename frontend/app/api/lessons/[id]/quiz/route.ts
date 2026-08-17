import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { canAccessLesson } from "@/lib/lesson-access";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

/*
 * =========================================================
 * GET /api/lessons/[id]/quiz
 * =========================================================
 *
 * Returns the quiz for an accessible published lesson.
 *
 * IMPORTANT:
 * `isCorrect` is intentionally NOT selected.
 * Correct answers must remain server-side.
 */
export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  try {
    /* =======================================================
       AUTHENTICATION
       ======================================================= */

    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized.",
        },
        {
          status: 401,
        }
      );
    }

    /* =======================================================
       PARAMETER
       ======================================================= */

    const { id } = await params;

    const lessonId = id?.trim();

    if (!lessonId) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    /* =======================================================
       LESSON
       ======================================================= */

    const lesson =
      await prisma.lesson.findUnique({
        where: {
          id: lessonId,
        },
        select: {
          id: true,
          isPublished: true,
        },
      });

    if (!lesson || !lesson.isPublished) {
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

    /* =======================================================
       LESSON ACCESS
       ======================================================= */

    const hasAccess =
      await canAccessLesson(
        session.user.id,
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

    /* =======================================================
       QUIZ
       ======================================================= */

    const quiz =
      await prisma.quiz.findUnique({
        where: {
          lessonId: lesson.id,
        },

        select: {
          id: true,
          lessonId: true,
          titleEn: true,
          titleUr: true,
          passingMarks: true,

          questions: {
            orderBy: {
              order: "asc",
            },

            select: {
              id: true,
              type: true,
              questionEn: true,
              questionUr: true,
              explanationEn: true,
              explanationUr: true,
              order: true,

              options: {
                orderBy: {
                  id: "asc",
                },

                select: {
                  id: true,
                  optionEn: true,
                  optionUr: true,
                },
              },
            },
          },
        },
      });

    if (!quiz) {
      return NextResponse.json(
        {
          success: false,
          error: "Quiz not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =======================================================
       RESPONSE
       ======================================================= */

    return NextResponse.json({
      success: true,
      data: quiz,
    });
  } catch (error) {
    console.error(
      "GET /api/lessons/[id]/quiz error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to load quiz.",
      },
      {
        status: 500,
      }
    );
  }
}