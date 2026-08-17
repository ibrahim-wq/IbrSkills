import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Point = {
  x: number;
  y: number;
};

type AnnotationBody = {
  lessonId?: unknown;
  mode?: unknown;
  color?: unknown;
  size?: unknown;
  opacity?: unknown;
  points?: unknown;
};

const ALLOWED_MODES = [
  "pen",
  "highlighter",
] as const;

function isPoint(value: unknown): value is Point {
  if (
    typeof value !== "object" ||
    value === null
  ) {
    return false;
  }

  const point = value as Record<
    string,
    unknown
  >;

  return (
    typeof point.x === "number" &&
    Number.isFinite(point.x) &&
    typeof point.y === "number" &&
    Number.isFinite(point.y)
  );
}

function isValidPoints(
  value: unknown
): value is Point[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= 10000 &&
    value.every(isPoint)
  );
}

async function getCurrentUserId() {
  const session = await auth();

  if (!session?.user?.email) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
    select: {
      id: true,
    },
  });

  return user?.id ?? null;
}

/*
 * =========================================================
 * GET /api/annotations?lessonId=...
 *
 * Loads annotations belonging to the logged-in user
 * for the requested lesson.
 * =========================================================
 */

export async function GET(
  request: Request
) {
  try {
    const userId =
      await getCurrentUserId();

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

    const { searchParams } =
      new URL(request.url);

    const lessonId =
      searchParams.get(
        "lessonId"
      )?.trim();

    if (!lessonId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "lessonId is required",
        },
        {
          status: 400,
        }
      );
    }

    const lesson =
      await prisma.lesson.findUnique({
        where: {
          id: lessonId,
        },
        select: {
          id: true,
        },
      });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Lesson not found",
        },
        {
          status: 404,
        }
      );
    }

    const annotations =
      await prisma.annotation.findMany({
        where: {
          userId,
          lessonId,
        },
        orderBy: {
          createdAt: "asc",
        },
      });

    return NextResponse.json({
      success: true,
      annotations,
    });
  } catch (error) {
    console.error(
      "GET annotations error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to load annotations",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * =========================================================
 * POST /api/annotations
 *
 * Saves one completed stroke.
 * =========================================================
 */

export async function POST(
  request: Request
) {
  try {
    const userId =
      await getCurrentUserId();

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

    let body: AnnotationBody;

    try {
      body =
        (await request.json()) as AnnotationBody;
    } catch {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid JSON body",
        },
        {
          status: 400,
        }
      );
    }

    const lessonId =
      typeof body.lessonId ===
        "string"
        ? body.lessonId.trim()
        : "";

    const mode =
      typeof body.mode ===
        "string"
        ? body.mode.trim()
        : "";

    const color =
      typeof body.color ===
        "string"
        ? body.color.trim()
        : "";

    const size =
      typeof body.size ===
        "number"
        ? body.size
        : NaN;

    const opacity =
      typeof body.opacity ===
        "number"
        ? body.opacity
        : NaN;

    const points =
      body.points;

    /*
     * -------------------------------------------------------
     * Validate lesson
     * -------------------------------------------------------
     */

    if (!lessonId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "lessonId is required",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Validate mode
     * -------------------------------------------------------
     */

    if (
      !ALLOWED_MODES.includes(
        mode as
        (typeof ALLOWED_MODES)[number]
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid annotation mode",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Validate color
     * -------------------------------------------------------
     */

    if (
      !color ||
      color.length > 30
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid annotation color",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Validate size
     * -------------------------------------------------------
     */

    if (
      !Number.isFinite(size) ||
      size < 1 ||
      size > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid annotation size",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Validate opacity
     * -------------------------------------------------------
     */

    if (
      !Number.isFinite(opacity) ||
      opacity < 0 ||
      opacity > 1
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid annotation opacity",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Validate points
     * -------------------------------------------------------
     */

    if (!isValidPoints(points)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid annotation points",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Validate lesson exists
     * -------------------------------------------------------
     */

    const lesson =
      await prisma.lesson.findUnique({
        where: {
          id: lessonId,
        },
        select: {
          id: true,
        },
      });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Lesson not found",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Create annotation
     * -------------------------------------------------------
     */

    const annotation =
      await prisma.annotation.create({
        data: {
          userId,
          lessonId,
          mode,
          color,
          size,
          opacity,
          points,
        },
      });

    return NextResponse.json(
      {
        success: true,
        annotation,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST annotations error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to create annotation",
      },
      {
        status: 500,
      }
    );
  }
}