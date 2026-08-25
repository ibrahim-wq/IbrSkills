import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { canAccessLesson } from "@/lib/lesson-access";
import { completeLesson } from "@/lib/lesson-completion";
import { prisma } from "@/lib/prisma";

type SubmittedAnswer = {
  questionId: string;
  optionId?: string | null;
};

export async function POST(request: Request) {
  try {
    /* =========================================================
       1. AUTHENTICATION
       ========================================================= */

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

    /* =========================================================
       2. RESOLVE USER
       ========================================================= */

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
          error: "User not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =========================================================
       3. READ REQUEST BODY
       ========================================================= */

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

    const requestBody = body as {
      quizId?: unknown;
      answers?: unknown;
    };

    const quizId =
      typeof requestBody.quizId === "string"
        ? requestBody.quizId.trim()
        : "";

    const answers = Array.isArray(
      requestBody.answers
    )
      ? (requestBody.answers as SubmittedAnswer[])
      : null;

    if (!quizId) {
      return NextResponse.json(
        {
          success: false,
          error: "Quiz ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!answers) {
      return NextResponse.json(
        {
          success: false,
          error: "Answers must be an array.",
        },
        {
          status: 400,
        }
      );
    }

    /* =========================================================
       4. LOAD QUIZ
       ========================================================= */

    const quiz = await prisma.quiz.findUnique({
      where: {
        id: quizId,
      },

      select: {
        id: true,
        lessonId: true,
        passingMarks: true,

        questions: {
          orderBy: {
            order: "asc",
          },

          select: {
            id: true,
            type: true,
            questionEn: true,
            questionUr: true,
            explanationEn: true,
            explanationUr: true,
            order: true,

            options: {
              select: {
                id: true,
                optionEn: true,
                optionUr: true,
                isCorrect: true,
              },
            },
          },
        },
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

    /* =========================================================
       5. CHECK LESSON ACCESS
       ========================================================= */

    const hasAccess = await canAccessLesson(
      user.id,
      quiz.lessonId
    );

    if (!hasAccess) {
      return NextResponse.json(
        {
          success: false,
          error:
            "You do not have access to this lesson.",
        },
        {
          status: 403,
        }
      );
    }

    /* =========================================================
       6. VALIDATE ANSWER FORMAT
       ========================================================= */

    const seenQuestionIds =
      new Set<string>();

    for (const answer of answers) {
      if (
        !answer ||
        typeof answer.questionId !== "string"
      ) {
        return NextResponse.json(
          {
            success: false,
            error: "Invalid answer data.",
          },
          {
            status: 400,
          }
        );
      }

      if (
        seenQuestionIds.has(
          answer.questionId
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Duplicate answer for the same question.",
          },
          {
            status: 400,
          }
        );
      }

      seenQuestionIds.add(
        answer.questionId
      );
    }

    /* =========================================================
       7. VALIDATE QUESTION IDS
       ========================================================= */

    const quizQuestionIds =
      new Set(
        quiz.questions.map(
          (question) => question.id
        )
      );

    for (const answer of answers) {
      if (
        !quizQuestionIds.has(
          answer.questionId
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            error: "Invalid question ID.",
          },
          {
            status: 400,
          }
        );
      }
    }

    /* =========================================================
       8. PREPARE ANSWERS + CALCULATE SCORE
       ========================================================= */

    let correctAnswers = 0;

    const attemptAnswers =
      quiz.questions.map(
        (question) => {
          const submittedAnswer =
            answers.find(
              (answer) =>
                answer.questionId ===
                question.id
            );

          const selectedOptionId =
            typeof submittedAnswer?.optionId ===
              "string" &&
              submittedAnswer.optionId.trim()
              ? submittedAnswer.optionId.trim()
              : null;

          /* -----------------------------------------------------
             Find selected option
             ----------------------------------------------------- */

          const selectedOption =
            selectedOptionId
              ? question.options.find(
                (option) =>
                  option.id ===
                  selectedOptionId
              )
              : undefined;

          /* -----------------------------------------------------
             If option belongs to another question
             ----------------------------------------------------- */

          if (
            selectedOptionId &&
            !selectedOption
          ) {
            throw new Error(
              `Invalid option for question ${question.id}.`
            );
          }

          /* -----------------------------------------------------
             Find correct option
             ----------------------------------------------------- */

          const correctOption =
            question.options.find(
              (option) =>
                option.isCorrect
            );

          /* -----------------------------------------------------
             Calculate correctness
             ----------------------------------------------------- */

          const isCorrect = Boolean(
            selectedOption &&
            correctOption &&
            selectedOption.id ===
            correctOption.id
          );

          if (isCorrect) {
            correctAnswers++;
          }

          return {
            attemptQuestionId:
              question.id,

            questionEn:
              question.questionEn,

            questionUr:
              question.questionUr,

            selectedOptionId,

            selectedOptionEn:
              selectedOption?.optionEn ??
              "",

            selectedOptionUr:
              selectedOption?.optionUr ??
              "",

            correctOptionEn:
              correctOption?.optionEn ??
              "",

            correctOptionUr:
              correctOption?.optionUr ??
              "",

            isCorrect,

            explanationEn:
              question.explanationEn,

            explanationUr:
              question.explanationUr,
          };
        }
      );

    /* =========================================================
       9. CALCULATE RESULT
       ========================================================= */

    const totalQuestions =
      quiz.questions.length;

    const score =
      totalQuestions > 0
        ? Math.round(
          (correctAnswers /
            totalQuestions) *
          100
        )
        : 0;

    const passed =
      score >= quiz.passingMarks;

    /* =========================================================
       10. SAVE ATTEMPT + ANSWERS
       ========================================================= */

    const attempt =
      await prisma.$transaction(
        async (tx) => {
          const createdAttempt =
            await tx.quizAttempt.create({
              data: {
                userId: user.id,
                quizId: quiz.id,
                correctAnswers,
                totalQuestions,
                score,
                passed,
              },
            });

          await tx.quizAttemptAnswer.createMany(
            {
              data: attemptAnswers.map(
                (answer) => ({
                  attemptId:
                    createdAttempt.id,

                  questionId:
                    answer.attemptQuestionId,

                  selectedOptionId:
                    answer.selectedOptionId,

                  questionEn:
                    answer.questionEn,

                  questionUr:
                    answer.questionUr,

                  selectedOptionEn:
                    answer.selectedOptionEn,

                  selectedOptionUr:
                    answer.selectedOptionUr,

                  correctOptionEn:
                    answer.correctOptionEn,

                  correctOptionUr:
                    answer.correctOptionUr,

                  isCorrect:
                    answer.isCorrect,

                  explanationEn:
                    answer.explanationEn,

                  explanationUr:
                    answer.explanationUr,
                })
              ),
            }
          );

          return createdAttempt;
        }
      );

    /* =========================================================
       11. COMPLETE LESSON IF QUIZ PASSED
       ========================================================= */

    let lessonCompletion = null;

    if (passed) {
      lessonCompletion =
        await completeLesson(
          user.id,
          quiz.lessonId
        );
    }

    /* =========================================================
       12. RESPONSE
       ========================================================= */

    return NextResponse.json(
      {
        success: true,

        data: {
          /* Quiz result */
          attemptId: attempt.id,
          correctAnswers,
          totalQuestions,
          score,
          passed,
          passingMarks:
            quiz.passingMarks,

          /* Lesson completion */
          lessonCompleted:
            lessonCompletion?.firstCompletion ??
            false,

          /* XP */
          xpAwarded:
            lessonCompletion?.xpAwarded ??
            0,

          totalXP:
            lessonCompletion?.totalXP ??
            null,

          /* Level */
          currentLevel:
            lessonCompletion?.currentLevel ??
            null,

          levelUp:
            lessonCompletion?.levelUp ??
            false,

          /* Achievements */
          newlyUnlocked:
            lessonCompletion?.newlyUnlocked ??
            [],
        },
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "Quiz submit error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to submit quiz.",
      },
      {
        status: 500,
      }
    );
  }
}