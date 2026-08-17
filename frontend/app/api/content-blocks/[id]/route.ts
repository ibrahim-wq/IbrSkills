import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { Prisma } from "@/lib/generated/prisma/client";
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

  const result = String(value).trim();

  return result === "" ? null : result;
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
 * PATCH /api/content-blocks/[id]
 * =========================================================
 *
 * Updates an existing content block.
 */

export async function PATCH(
  request: Request,
  context: {
    params: Promise<{
      id: string;
    }>;
  }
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
     * Get block ID
     * -------------------------------------------------------
     */

    const { id } = await context.params;

    const blockId = id.trim();

    if (!blockId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Content block ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Check existing block
     * -------------------------------------------------------
     */

    const existingBlock =
      await prisma.contentBlock.findUnique({
        where: {
          id: blockId,
        },
      });

    if (!existingBlock) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Content block not found.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Read request body
     * -------------------------------------------------------
     */

    const body = await request.json();

    /*
     * -------------------------------------------------------
     * Prepare update data
     * -------------------------------------------------------
     *
     * tableData is a Prisma JSON field.
     * Therefore it must use Prisma's JSON input types.
     */

    const updateData: {
      type?: ContentBlockType;
      order?: number;
      titleEn?: string;
      titleUr?: string;
      contentEn?: string;
      contentUr?: string;
      imageUrl?: string | null;
      videoUrl?: string | null;
      code?: string | null;
      formula?: string | null;
      tableData?:
      | Prisma.InputJsonValue
      | Prisma.NullableJsonNullValueInput;
      isPublished?: boolean;
    } = {};

    /*
     * -------------------------------------------------------
     * Type
     * -------------------------------------------------------
     */

    if (body.type !== undefined) {
      const type = String(body.type).trim();

      if (!isValidContentBlockType(type)) {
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

      updateData.type = type;
    }

    /*
     * -------------------------------------------------------
     * Order
     * -------------------------------------------------------
     */

    if (body.order !== undefined) {
      const order = Number(body.order);

      if (
        !Number.isInteger(order) ||
        order < 1
      ) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Order must be a positive integer.",
          },
          {
            status: 400,
          }
        );
      }

      updateData.order = order;
    }

    /*
     * -------------------------------------------------------
     * English title
     * -------------------------------------------------------
     */

    if (body.titleEn !== undefined) {
      const titleEn = String(
        body.titleEn
      ).trim();

      if (!titleEn) {
        return NextResponse.json(
          {
            success: false,
            message:
              "English title cannot be empty.",
          },
          {
            status: 400,
          }
        );
      }

      updateData.titleEn = titleEn;
    }

    /*
     * -------------------------------------------------------
     * Urdu title
     * -------------------------------------------------------
     */

    if (body.titleUr !== undefined) {
      const titleUr = String(
        body.titleUr
      ).trim();

      if (!titleUr) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Urdu title cannot be empty.",
          },
          {
            status: 400,
          }
        );
      }

      updateData.titleUr = titleUr;
    }

    /*
     * -------------------------------------------------------
     * English content
     * -------------------------------------------------------
     */

    if (body.contentEn !== undefined) {
      updateData.contentEn = String(
        body.contentEn
      );
    }

    /*
     * -------------------------------------------------------
     * Urdu content
     * -------------------------------------------------------
     */

    if (body.contentUr !== undefined) {
      updateData.contentUr = String(
        body.contentUr
      );
    }

    /*
     * -------------------------------------------------------
     * Image URL
     * -------------------------------------------------------
     */

    if (body.imageUrl !== undefined) {
      updateData.imageUrl =
        parseNullableString(
          body.imageUrl
        );
    }

    /*
     * -------------------------------------------------------
     * Video URL
     * -------------------------------------------------------
     */

    if (body.videoUrl !== undefined) {
      updateData.videoUrl =
        parseNullableString(
          body.videoUrl
        );
    }

    /*
     * -------------------------------------------------------
     * Code
     * -------------------------------------------------------
     */

    if (body.code !== undefined) {
      updateData.code =
        parseNullableString(
          body.code
        );
    }

    /*
     * -------------------------------------------------------
     * Formula
     * -------------------------------------------------------
     */

    if (body.formula !== undefined) {
      updateData.formula =
        parseNullableString(
          body.formula
        );
    }

    /*
     * -------------------------------------------------------
     * Table Data
     * -------------------------------------------------------
     *
     * Prisma JSON fields cannot receive arbitrary unknown.
     *
     * null -> Prisma.JsonNull
     * JSON value -> Prisma.InputJsonValue
     */

    if (body.tableData !== undefined) {
      if (body.tableData === null) {
        updateData.tableData =
          Prisma.JsonNull;
      } else {
        updateData.tableData =
          body.tableData as Prisma.InputJsonValue;
      }
    }

    /*
     * -------------------------------------------------------
     * Published status
     * -------------------------------------------------------
     */

    if (body.isPublished !== undefined) {
      updateData.isPublished =
        parseBoolean(
          body.isPublished,
          existingBlock.isPublished
        );
    }

    /*
     * -------------------------------------------------------
     * Make sure there is something to update
     * -------------------------------------------------------
     */

    if (
      Object.keys(updateData).length === 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "No fields were provided for update.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Update block
     * -------------------------------------------------------
     */

    const contentBlock =
      await prisma.contentBlock.update({
        where: {
          id: blockId,
        },
        data: updateData,
      });

    /*
     * -------------------------------------------------------
     * Success
     * -------------------------------------------------------
     */

    return NextResponse.json({
      success: true,
      message:
        "Content block updated successfully.",
      data: contentBlock,
    });
  } catch (error) {
    console.error(
      "PATCH /api/content-blocks/[id] error:",
      error
    );

    /*
     * -------------------------------------------------------
     * Prisma unique constraint
     * -------------------------------------------------------
     *
     * @@unique([lessonId, order])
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
 * DELETE /api/content-blocks/[id]
 * =========================================================
 *
 * Deletes an existing content block.
 */

export async function DELETE(
  request: Request,
  context: {
    params: Promise<{
      id: string;
    }>;
  }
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
     * Get block ID
     * -------------------------------------------------------
     */

    const { id } = await context.params;

    const blockId = id.trim();

    if (!blockId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Content block ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Check existing block
     * -------------------------------------------------------
     */

    const existingBlock =
      await prisma.contentBlock.findUnique({
        where: {
          id: blockId,
        },
        select: {
          id: true,
          lessonId: true,
          order: true,
          titleEn: true,
        },
      });

    if (!existingBlock) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Content block not found.",
        },
        {
          status: 404,
        }
      );
    }

    /*
     * -------------------------------------------------------
     * Delete block
     * -------------------------------------------------------
     */

    await prisma.contentBlock.delete({
      where: {
        id: blockId,
      },
    });

    /*
     * -------------------------------------------------------
     * Success
     * -------------------------------------------------------
     */

    return NextResponse.json({
      success: true,
      message:
        "Content block deleted successfully.",
      data: {
        id: existingBlock.id,
      },
    });
  } catch (error) {
    console.error(
      "DELETE /api/content-blocks/[id] error:",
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