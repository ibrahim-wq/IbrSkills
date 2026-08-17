import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

/*
 * =========================================================
 * GET /api/notes?lessonId=...
 * =========================================================
 *
 * Fetch all notes belonging to the authenticated user
 * for a specific lesson.
 */
export async function GET(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const { searchParams } = new URL(request.url);

    const lessonId = searchParams.get("lessonId")?.trim();

    if (!lessonId) {
      return NextResponse.json(
        {
          success: false,
          message: "Lesson ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Verify that the lesson exists and is published.
     */
    const lesson = await prisma.lesson.findFirst({
      where: {
        id: lessonId,
        isPublished: true,
      },
      select: {
        id: true,
      },
    });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          message: "Lesson not found or not published.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * Only return notes belonging to the authenticated user.
     */
    const notes = await prisma.note.findMany({
      where: {
        userId: session.user.id,
        lessonId: lesson.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      data: notes,
    });
  } catch (error) {
    console.error("GET /api/notes error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * =========================================================
 * POST /api/notes
 * =========================================================
 *
 * Create a note for the authenticated user and lesson.
 */
export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Parse request body safely.
     */
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON body.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Validate body shape.
     */
    if (
      typeof body !== "object" ||
      body === null
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request body.",
        },
        {
          status: 400,
        }
      );
    }

    const {
      lessonId,
      content,
      color,
    } = body as {
      lessonId?: unknown;
      content?: unknown;
      color?: unknown;
    };

    /*
     * Validate lesson ID.
     */
    if (
      typeof lessonId !== "string" ||
      !lessonId.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Lesson ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Validate note content.
     */
    if (
      typeof content !== "string" ||
      !content.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Note content is required.",
        },
        {
          status: 400,
        }
      );
    }

    const normalizedLessonId =
      lessonId.trim();

    const normalizedContent =
      content.trim();

    /*
     * Prevent accidentally huge notes.
     */
    if (normalizedContent.length > 10000) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Note content cannot exceed 10,000 characters.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Only allow known note colors.
     *
     * The database can still store a string,
     * but the API should not accept arbitrary values.
     */
    const allowedColors = [
      "yellow",
      "blue",
      "green",
      "pink",
      "purple",
    ] as const;

    type NoteColor =
      (typeof allowedColors)[number];

    const normalizedColor: NoteColor =
      typeof color === "string" &&
        allowedColors.includes(
          color.trim().toLowerCase() as NoteColor
        )
        ? (color.trim().toLowerCase() as NoteColor)
        : "yellow";

    /*
     * Verify that the lesson exists and is published.
     */
    const lesson =
      await prisma.lesson.findFirst({
        where: {
          id: normalizedLessonId,
          isPublished: true,
        },
        select: {
          id: true,
        },
      });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Lesson not found or not published.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * Create note.
     *
     * userId always comes from the authenticated
     * session, never from the request body.
     */
    const note = await prisma.note.create({
      data: {
        userId: session.user.id,
        lessonId: lesson.id,
        content: normalizedContent,
        color: normalizedColor,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Note created successfully.",
        data: note,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST /api/notes error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error.",
      },
      {
        status: 500,
      }
    );
  }
}