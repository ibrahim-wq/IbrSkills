import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

type SessionUser = {
  role?: string;
};

type AuthSession = {
  user?: SessionUser;
} | null;

function getRole(session: AuthSession) {
  return session?.user?.role;
}

const VALID_CONTENT_BLOCK_TYPES = [
  "HERO",
  "OBJECTIVES",
  "THEORY",
  "DEFINITION",
  "IMAGE",
  "EXAMPLE",
  "ACTIVITY",
  "QUIZ",
  "SIMULATION",
  "SUMMARY",
  "HOMEWORK",
  "VIDEO",
  "CODE",
  "FORMULA",
  "TABLE",
] as const;

type ContentBlockType =
  (typeof VALID_CONTENT_BLOCK_TYPES)[number];

function isValidContentBlockType(
  value: string
): value is ContentBlockType {
  return VALID_CONTENT_BLOCK_TYPES.includes(
    value as ContentBlockType
  );
}

function parseNullableString(
  value: unknown
): string | null {
  if (
    value === undefined ||
    value === null ||
    value === ""
  ) {
    return null;
  }

  return String(value).trim();
}

function parseBoolean(
  value: unknown,
  defaultValue: boolean
): boolean {
  if (
    value === undefined ||
    value === null
  ) {
    return defaultValue;
  }

  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "string") {
    const normalized = value
      .trim()
      .toLowerCase();

    if (normalized === "true") {
      return true;
    }

    if (normalized === "false") {
      return false;
    }
  }

  return defaultValue;
}

/*
 * =========================================================
 * GET /api/content-blocks?lessonId=...
 * =========================================================
 *
 * Returns all content blocks belonging to a lesson.
 */
export async function GET(
  request: Request
) {
  try {
    const url = new URL(request.url);

    const lessonId = url.searchParams
      .get("lessonId")
      ?.trim();

    if (!lessonId) {
      return NextResponse.json(
        {
          success: false,
          message: "lessonId is required.",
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
          titleEn: true,
          titleUr: true,
          slug: true,
        },
      });

    if (!lesson) {
      return NextResponse.json(
        {
          success: false,
          message: "Lesson not found.",
        },
        {
          status: 404,
        }
      );
    }

    const contentBlocks =
      await prisma.contentBlock.findMany({
        where: {
          lessonId,
        },
        orderBy: {
          order: "asc",
        },
      });

    return NextResponse.json({
      success: true,
      lesson,
      data: contentBlocks,
    });
  } catch (error) {
    console.error(
      "GET /api/content-blocks error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}

/*
 * =========================================================
 * POST /api/content-blocks
 * =========================================================
 *
 * Creates a new content block.
 */
export async function POST(
  request: Request
) {
  try {
    /*
     * -------------------------------------------------------
     * Authentication
     * -------------------------------------------------------
     */
    const session = await auth();

    if (!session?.user) {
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
     * -------------------------------------------------------
     * Admin authorization
     * -------------------------------------------------------
     */
    const role = getRole(session);

    if (role !== "ADMIN") {
      return NextResponse.json(
        {
          success: false,
          message: "Forbidden",
        },
        {
          status: 403,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Parse request body
     * -------------------------------------------------------
     */
    const body = await request.json();

    const lessonId = String(
      body.lessonId ?? ""
    ).trim();

    const type = String(
      body.type ?? ""
    ).trim();

    const titleEn = String(
      body.titleEn ?? ""
    ).trim();

    const titleUr = String(
      body.titleUr ?? ""
    ).trim();

    const contentEn = String(
      body.contentEn ?? ""
    );

    const contentUr = String(
      body.contentUr ?? ""
    );

    const order = Number(
      body.order
    );

    /*
     * -------------------------------------------------------
     * Basic validation
     * -------------------------------------------------------
     */
    if (
      !lessonId ||
      !type ||
      !titleEn ||
      !titleUr ||
      !Number.isInteger(order) ||
      order < 1
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Lesson, type, English title, Urdu title and a valid order are required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Validate content block type
     * -------------------------------------------------------
     */
    if (
      !isValidContentBlockType(type)
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid content block type.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Check lesson exists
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
          message: "Lesson not found.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Create content block
     * -------------------------------------------------------
     */
    const contentBlock =
      await prisma.contentBlock.create({
        data: {
          lessonId,

          type,

          order,

          titleEn,
          titleUr,

          contentEn,
          contentUr,

          imageUrl:
            parseNullableString(
              body.imageUrl
            ),

          videoUrl:
            parseNullableString(
              body.videoUrl
            ),

          code:
            body.code === undefined ||
              body.code === null ||
              body.code === ""
              ? null
              : String(body.code),

          formula:
            parseNullableString(
              body.formula
            ),

          tableData:
            body.tableData === undefined ||
              body.tableData === null
              ? null
              : body.tableData,

          isPublished:
            parseBoolean(
              body.isPublished,
              true
            ),
        },
      });

    /*
     * -------------------------------------------------------
     * Success
     * -------------------------------------------------------
     */
    return NextResponse.json(
      {
        success: true,
        data: contentBlock,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "POST /api/content-blocks error:",
      error
    );

    /*
     * -------------------------------------------------------
     * Prisma unique constraint
     *
     * @@unique([lessonId, order])
     * -------------------------------------------------------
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
          message:
            "A content block with this order already exists in this lesson.",
        },
        {
          status: 409,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Generic server error
     * -------------------------------------------------------
     */
    return NextResponse.json(
      {
        success: false,
        message:
          "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}