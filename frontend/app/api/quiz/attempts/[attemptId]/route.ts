import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    attemptId: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext
) {
  try {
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

    const { attemptId } = await params;

    if (!attemptId?.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "Attempt ID is required.",
        },
        {
          status: 400,
        }
      );
    }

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

    const attempt = await prisma.quizAttempt.findFirst({
      where: {
        id: attemptId,
        userId: user.id,
      },

      select: {
        id: true,
        quizId: true,
        correctAnswers: true,
        totalQuestions: true,
        score: true,
        passed: true,
        createdAt: true,

        quiz: {
          select: {
            id: true,
            titleEn: true,
            titleUr: true,
            passingMarks: true,
            lessonId: true,
          },
        },

        answers: {
          orderBy: {
            question: {
              order: "asc",
            },
          },

          select: {
            id: true,
            questionId: true,

            questionEn: true,
            questionUr: true,

            selectedOptionId: true,
            selectedOptionEn: true,
            selectedOptionUr: true,

            correctOptionEn: true,
            correctOptionUr: true,

            isCorrect: true,

            explanationEn: true,
            explanationUr: true,
          },
        },
      },
    });

    if (!attempt) {
      return NextResponse.json(
        {
          success: false,
          error: "Attempt not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: attempt,
    });
  } catch (error) {
    console.error(
      "Quiz attempt review error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to load quiz attempt.",
      },
      {
        status: 500,
      }
    );
  }
}
