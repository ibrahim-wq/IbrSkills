import { auth } from "@/auth";
import { QuizQuestionType } from "@/lib/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Params = Promise<{
  id: string;
}>;

// GET /api/admin/quiz/[id]/questions
export async function GET(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const session = await auth();

    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;

    const quiz = await prisma.quiz.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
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

    const questions = await prisma.quizQuestion.findMany({
      where: {
        quizId: id,
      },
      orderBy: {
        order: "asc",
      },
      include: {
        options: {
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: questions,
    });
  } catch (error) {
    console.error("GET admin quiz questions error:", error);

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

// POST /api/admin/quiz/[id]/questions
export async function POST(
  request: Request,
  { params }: { params: Params }
) {
  try {
    const session = await auth();

    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 403,
        }
      );
    }

    const { id } = await params;

    const body = await request.json();

    const quiz = await prisma.quiz.findUnique({
      where: {
        id,
      },
      select: {
        id: true,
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

    const allowedTypes: QuizQuestionType[] = [
      QuizQuestionType.MULTIPLE_CHOICE,
      QuizQuestionType.TRUE_FALSE,
      QuizQuestionType.FILL_IN_THE_BLANK,
      QuizQuestionType.SHORT_ANSWER,
      QuizQuestionType.MATCHING,
    ];

    const type: QuizQuestionType =
      typeof body.type === "string"
        ? (body.type as QuizQuestionType)
        : QuizQuestionType.MULTIPLE_CHOICE;

    if (!allowedTypes.includes(type)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid question type.",
        },
        {
          status: 400,
        }
      );
    }

    const questionEn =
      typeof body.questionEn === "string"
        ? body.questionEn.trim()
        : "";

    const questionUr =
      typeof body.questionUr === "string"
        ? body.questionUr.trim()
        : "";

    if (!questionEn || !questionUr) {
      return NextResponse.json(
        {
          success: false,
          error: "English and Urdu questions are required.",
        },
        {
          status: 400,
        }
      );
    }

    const questionOrder =
      typeof body.order === "number"
        ? body.order
        : Number(body.order) || 1;

    const options = Array.isArray(body.options)
      ? body.options
        .filter(
          (option: unknown) =>
            typeof option === "object" &&
            option !== null
        )
        .map(
          (option: {
            optionEn?: unknown;
            optionUr?: unknown;
            isCorrect?: unknown;
          }) => ({
            optionEn: String(option.optionEn ?? "").trim(),
            optionUr: String(option.optionUr ?? "").trim(),
            isCorrect: Boolean(option.isCorrect),
          })
        )
      : [];

    const question = await prisma.quizQuestion.create({
      data: {
        quizId: id,
        type,
        questionEn,
        questionUr,
        explanationEn:
          typeof body.explanationEn === "string"
            ? body.explanationEn.trim() || null
            : null,
        explanationUr:
          typeof body.explanationUr === "string"
            ? body.explanationUr.trim() || null
            : null,
        order: questionOrder,

        options: {
          create: options,
        },
      },

      include: {
        options: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: question,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("POST admin quiz question error:", error);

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