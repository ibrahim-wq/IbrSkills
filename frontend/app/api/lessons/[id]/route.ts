import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  try {
    const { id } = await context.params;

    const lesson = await prisma.lesson.findUnique({
      where: {
        id,
      },

      include: {
        contentBlocks: {
          orderBy: {
            order: "asc",
          },
        },

        quiz: {
          include: {
            questions: {
              orderBy: {
                order: "asc",
              },

              include: {
                options: true,
              },
            },
          },
        },
      },
    });


    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          error: "Lesson not found",
        },
        {
          status: 404,
        }
      );
    }


    return NextResponse.json({
      success: true,
      data: lesson,
    });


  } catch (error) {

    console.error(error);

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