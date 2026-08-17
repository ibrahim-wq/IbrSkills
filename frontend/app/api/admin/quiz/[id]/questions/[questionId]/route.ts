import { auth } from "@/auth";
import { QuizQuestionType } from "@/lib/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Params = Promise<{
  id: string;
  questionId: string;
}>;

type RawOption = {
  optionEn?: unknown;
  optionUr?: unknown;
  isCorrect?: unknown;
};

type QuizOptionInput = {
  optionEn: string;
  optionUr: string;
  isCorrect: boolean;
};

const allowedTypes: QuizQuestionType[] = [
  QuizQuestionType.MULTIPLE_CHOICE,
  QuizQuestionType.TRUE_FALSE,
  QuizQuestionType.FILL_IN_THE_BLANK,
  QuizQuestionType.SHORT_ANSWER,
  QuizQuestionType.MATCHING,
];

/**
 * GET
 * /api/admin/quiz/[id]/questions/[questionId]
 *
 * Get one quiz question with all answer options.
 */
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

    const { id, questionId } = await params;

    const question = await prisma.quizQuestion.findFirst({
      where: {
        id: questionId,
        quizId: id,
      },
      include: {
        options: {
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    if (!question) {
      return NextResponse.json(
        {
          success: false,
          error: "Question not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      data: question,
    });
  } catch (error) {
    console.error("GET admin question error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      {
        status: 500,
      }
    );
  }
}

/**
 * PUT
 * /api/admin/quiz/[id]/questions/[questionId]
 *
 * Update question and its answer options.
 */
export async function PUT(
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

    const { id, questionId } = await params;

    const body = await request.json();

    /**
     * Find the existing question.
     *
     * quizId is included so an admin cannot update
     * a question belonging to another quiz.
     */
    const existing = await prisma.quizQuestion.findFirst({
      where: {
        id: questionId,
        quizId: id,
      },
      include: {
        options: true,
      },
    });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          error: "Question not found.",
        },
        {
          status: 404,
        }
      );
    }

    /**
     * Question type
     */
    const type: QuizQuestionType =
      typeof body.type === "string"
        ? (body.type as QuizQuestionType)
        : existing.type;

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

    /**
     * Question English
     */
    const questionEn =
      typeof body.questionEn === "string"
        ? body.questionEn.trim()
        : existing.questionEn;

    /**
     * Question Urdu
     */
    const questionUr =
      typeof body.questionUr === "string"
        ? body.questionUr.trim()
        : existing.questionUr;

    if (!questionEn || !questionUr) {
      return NextResponse.json(
        {
          success: false,
          error:
            "English and Urdu questions are required.",
        },
        {
          status: 400,
        }
      );
    }

    /**
     * Question order
     */
    const order =
      typeof body.order === "number"
        ? body.order
        : Number(body.order) || existing.order;

    /**
     * Explanation English
     */
    const explanationEn =
      typeof body.explanationEn === "string"
        ? body.explanationEn.trim() || null
        : existing.explanationEn;

    /**
     * Explanation Urdu
     */
    const explanationUr =
      typeof body.explanationUr === "string"
        ? body.explanationUr.trim() || null
        : existing.explanationUr;

    /**
     * Parse options safely.
     */
    const options: QuizOptionInput[] = Array.isArray(
      body.options
    )
      ? body.options
        .filter(
          (option: unknown): option is RawOption =>
            typeof option === "object" &&
            option !== null
        )
        .map(
          (option: RawOption): QuizOptionInput => ({
            optionEn: String(
              option.optionEn ?? ""
            ).trim(),

            optionUr: String(
              option.optionUr ?? ""
            ).trim(),

            isCorrect: Boolean(
              option.isCorrect
            ),
          })
        )
        .filter(
          (option: QuizOptionInput) =>
            option.optionEn.length > 0 &&
            option.optionUr.length > 0
        )
      : [];

    /**
     * Validate options for question types
     * that require answer choices.
     */
    const requiresOptions =
      type === QuizQuestionType.MULTIPLE_CHOICE ||
      type === QuizQuestionType.TRUE_FALSE;

    if (requiresOptions) {
      /**
       * At least two options are required.
       */
      if (options.length < 2) {
        return NextResponse.json(
          {
            success: false,
            error:
              "At least 2 complete answer options are required.",
          },
          {
            status: 400,
          }
        );
      }

      /**
       * Exactly one option must be correct.
       */
      const correctCount = options.filter(
        (option: QuizOptionInput) =>
          option.isCorrect
      ).length;

      if (correctCount !== 1) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Please select exactly one correct answer.",
          },
          {
            status: 400,
          }
        );
      }
    }

    /**
     * Update question + options inside
     * one database transaction.
     *
     * If anything fails, the whole operation
     * is rolled back.
     */
    const updatedQuestion =
      await prisma.$transaction(async (tx) => {
        /**
         * Update the main question.
         */
        const question =
          await tx.quizQuestion.update({
            where: {
              id: questionId,
            },

            data: {
              type,
              questionEn,
              questionUr,
              explanationEn,
              explanationUr,
              order,
            },
          });

        /**
         * Remove existing options first.
         *
         * They will be recreated from the
         * current form data below.
         */
        await tx.quizOption.deleteMany({
          where: {
            questionId,
          },
        });

        /**
         * Recreate options only for question
         * types that support answer choices.
         */
        if (requiresOptions && options.length > 0) {
          await tx.quizOption.createMany({
            data: options.map(
              (option: QuizOptionInput) => ({
                questionId,

                optionEn: option.optionEn,

                optionUr: option.optionUr,

                isCorrect: option.isCorrect,
              })
            ),
          });
        }

        /**
         * Return the fully updated question
         * including its newly created options.
         */
        return tx.quizQuestion.findUnique({
          where: {
            id: question.id,
          },

          include: {
            options: {
              orderBy: {
                createdAt: "asc",
              },
            },
          },
        });
      });

    return NextResponse.json({
      success: true,
      data: updatedQuestion,
    });
  } catch (error) {
    console.error(
      "PUT admin question error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      {
        status: 500,
      }
    );
  }
}

/**
 * DELETE
 * /api/admin/quiz/[id]/questions/[questionId]
 *
 * Delete one quiz question.
 */
export async function DELETE(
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

    const { id, questionId } = await params;

    /**
     * Verify that the question belongs
     * to the requested quiz.
     */
    const existing =
      await prisma.quizQuestion.findFirst({
        where: {
          id: questionId,
          quizId: id,
        },
      });

    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          error: "Question not found.",
        },
        {
          status: 404,
        }
      );
    }

    /**
     * Delete the question.
     *
     * Related options should be deleted
     * automatically if the Prisma relation
     * uses Cascade.
     */
    await prisma.quizQuestion.delete({
      where: {
        id: questionId,
      },
    });

    return NextResponse.json({
      success: true,
      message:
        "Question deleted successfully.",
    });
  } catch (error) {
    console.error(
      "DELETE admin question error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      {
        status: 500,
      }
    );
  }
}