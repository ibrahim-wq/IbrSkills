import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

const ALLOWED_COLORS = [
  "yellow",
  "blue",
  "green",
  "pink",
  "purple",
] as const;

type NoteColor = (typeof ALLOWED_COLORS)[number];

async function getCurrentUserId() {
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  return session.user.id;
}

/*
 * =========================================================
 * PATCH /api/notes/[id]
 * =========================================================
 *
 * Updates only a note belonging to the authenticated user.
 */
export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  try {
    const userId = await getCurrentUserId();

    if (!userId) {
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

    const { id } = await params;

    const noteId = id?.trim();

    if (!noteId) {
      return NextResponse.json(
        {
          success: false,
          error: "Note ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Verify ownership before allowing any modification.
     */
    const existingNote =
      await prisma.note.findFirst({
        where: {
          id: noteId,
          userId,
        },
        select: {
          id: true,
        },
      });

    if (!existingNote) {
      return NextResponse.json(
        {
          success: false,
          error: "Note not found.",
        },
        {
          status: 404,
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
      content,
      color,
    } = body as {
      content?: unknown;
      color?: unknown;
    };

    /*
     * Normalize content.
     */
    const normalizedContent =
      typeof content === "string"
        ? content.trim()
        : undefined;

    /*
     * Normalize color.
     */
    const normalizedColor =
      typeof color === "string"
        ? color.trim().toLowerCase()
        : undefined;

    /*
     * At least one field must be supplied.
     */
    if (
      normalizedContent === undefined &&
      normalizedColor === undefined
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Nothing to update.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Content validation.
     */
    if (
      normalizedContent !== undefined &&
      !normalizedContent
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Note content cannot be empty.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      normalizedContent !== undefined &&
      normalizedContent.length > 10000
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Note content cannot exceed 10,000 characters.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Color validation.
     */
    if (
      normalizedColor !== undefined &&
      !ALLOWED_COLORS.includes(
        normalizedColor as NoteColor
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid note color.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Update only fields that were provided.
     */
    const note = await prisma.note.update({
      where: {
        id: noteId,
      },
      data: {
        ...(normalizedContent !== undefined
          ? {
            content: normalizedContent,
          }
          : {}),

        ...(normalizedColor !== undefined
          ? {
            color: normalizedColor,
          }
          : {}),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Note updated successfully.",
      data: note,
    });
  } catch (error) {
    console.error(
      "PATCH /api/notes/[id] error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update note.",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * =========================================================
 * DELETE /api/notes/[id]
 * =========================================================
 *
 * Deletes only a note belonging to the authenticated user.
 */
export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
  try {
    const userId = await getCurrentUserId();

    if (!userId) {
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

    const { id } = await params;

    const noteId = id?.trim();

    if (!noteId) {
      return NextResponse.json(
        {
          success: false,
          error: "Note ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * Verify ownership.
     */
    const existingNote =
      await prisma.note.findFirst({
        where: {
          id: noteId,
          userId,
        },
        select: {
          id: true,
        },
      });

    if (!existingNote) {
      return NextResponse.json(
        {
          success: false,
          error: "Note not found.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * Delete only after ownership has been verified.
     */
    await prisma.note.delete({
      where: {
        id: noteId,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Note deleted successfully.",
    });
  } catch (error) {
    console.error(
      "DELETE /api/notes/[id] error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete note.",
      },
      {
        status: 500,
      }
    );
  }
}