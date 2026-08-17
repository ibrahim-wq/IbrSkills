import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

type Params = {
  params: Promise<{
    lessonId: string;
  }>;
};

export async function GET(
  request: Request,
  { params }: Params
) {
  try {
    const { lessonId } = await params;

    if (!lessonId) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson ID is required",
        },
        { status: 400 }
      );
    }

    const quiz = await prisma.quiz.findUnique({
      where: {
        lessonId,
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
            order: true,

            options: {
              orderBy: {
                createdAt: "asc",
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
          error: "Quiz not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      quiz,
    });
  } catch (error) {
    console.error("Error fetching quiz:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}