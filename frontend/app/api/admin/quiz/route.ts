import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { Session } from "next-auth";
import { NextResponse } from "next/server";

type SessionUser = {
  role?: string;
};

function getRole(session: Session | null): string | undefined {
  const user = session?.user as SessionUser | undefined;

  return user?.role;
}

/**
 * GET /api/admin/quiz
 *
 * Returns all quizzes for the admin panel.
 */
export async function GET() {
  try {
    const session = await auth();

    if (!session?.user) {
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

    if (getRole(session) !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          error: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const quizzes = await prisma.quiz.findMany({
      orderBy: {
        createdAt: "desc",
      },

      include: {
        lesson: {
          select: {
            id: true,
            titleEn: true,
            titleUr: true,
            slug: true,
          },
        },

        _count: {
          select: {
            questions: true,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: quizzes,
    });
  } catch (error) {
    console.error(
      "GET /api/admin/quiz error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to load quizzes.",
      },
      {
        status: 500,
      }
    );
  }
}

/**
 * POST /api/admin/quiz
 *
 * Creates a new quiz.
 */
export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user) {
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

    if (getRole(session) !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          error: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const body = await request.json();

    const lessonId =
      typeof body.lessonId === "string"
        ? body.lessonId.trim()
        : "";

    const titleEn =
      typeof body.titleEn === "string"
        ? body.titleEn.trim()
        : "";

    const titleUr =
      typeof body.titleUr === "string"
        ? body.titleUr.trim()
        : "";

    const passingMarks =
      body.passingMarks === undefined ||
        body.passingMarks === null ||
        body.passingMarks === ""
        ? 70
        : Number(body.passingMarks);

    /*
     * Validate required fields.
     */
    if (!lessonId || !titleEn || !titleUr) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Lesson, English title and Urdu title are required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Validate passing marks.
     */
    if (
      !Number.isInteger(passingMarks) ||
      passingMarks < 0 ||
      passingMarks > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Passing marks must be an integer between 0 and 100.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Verify that the lesson exists.
     */
    const lesson = await prisma.lesson.findUnique({
      where: {
        id: lessonId,
      },

      select: {
        id: true,
        titleEn: true,
        titleUr: true,
        slug: true,
      },
    });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson not found.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * One lesson can have only one quiz.
     *
     * Quiz.lessonId is @unique in Prisma schema.
     */
    const existingQuiz =
      await prisma.quiz.findUnique({
        where: {
          lessonId,
        },

        select: {
          id: true,
        },
      });

    if (existingQuiz) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This lesson already has a quiz.",
        },
        {
          status: 409,
        }
      );
    }

    /*
     * Create quiz.
     */
    const quiz = await prisma.quiz.create({
      data: {
        lessonId,
        titleEn,
        titleUr,
        passingMarks,
      },

      include: {
        lesson: {
          select: {
            id: true,
            titleEn: true,
            titleUr: true,
            slug: true,
          },
        },

        _count: {
          select: {
            questions: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: quiz,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST /api/admin/quiz error:",
      error
    );

    /*
     * Prisma unique constraint.
     */
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This lesson already has a quiz.",
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create quiz.",
      },
      {
        status: 500,
      }
    );
  }
}