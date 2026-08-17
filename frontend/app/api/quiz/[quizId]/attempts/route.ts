import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Props = {
  params: Promise<{
    quizId: string;
  }>;
};

export async function GET(
  request: Request,
  { params }: Props
) {
  try {
    const { quizId } = await params;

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
          error: "User not found",
        },
        {
          status: 404,
        }
      );
    }

    const attempts = await prisma.quizAttempt.findMany({
      where: {
        userId: user.id,
        quizId,
      },
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        correctAnswers: true,
        totalQuestions: true,
        score: true,
        passed: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: attempts,
    });
  } catch (error) {
    console.error("Quiz attempts error:", error);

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