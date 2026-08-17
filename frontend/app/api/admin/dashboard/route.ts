import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    if (session.user.role !== "ADMIN") {
      return NextResponse.json(
        {
          message: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    const [
      subjects,
      levels,
      units,
      lessons,
      contentBlocks,
      quizzes,
      users,
    ] = await Promise.all([
      prisma.subject.count(),
      prisma.level.count(),
      prisma.unit.count(),
      prisma.lesson.count(),
      prisma.contentBlock.count(),
      prisma.quiz.count(),
      prisma.user.count(),
    ]);

    return NextResponse.json({
      subjects,
      levels,
      units,
      lessons,
      contentBlocks,
      quizzes,
      users,
    });
  } catch (error) {
    console.error("Admin dashboard API error:", error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}