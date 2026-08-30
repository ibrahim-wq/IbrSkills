"use client";

import { useLanguage } from "@/app/LanguageProvider";
import { useEffect, useState } from "react";

type AttemptAnswer = {
  id: string;
  questionId: string;

  questionEn: string;
  questionUr: string;

  selectedOptionId: string | null;
  selectedOptionEn: string;
  selectedOptionUr: string;

  correctOptionEn: string;
  correctOptionUr: string;

  isCorrect: boolean;

  explanationEn: string | null;
  explanationUr: string | null;
};

type AttemptReview = {
  id: string;
  quizId: string;

  correctAnswers: number;
  totalQuestions: number;
  score: number;
  passed: boolean;

  createdAt: string;

  quiz: {
    id: string;
    titleEn: string;
    titleUr: string;
    passingMarks: number;
    lessonId: string;
  };

  answers: AttemptAnswer[];
};

type Props = {
  attemptId: string;
};

export default function QuizAttemptReview({
  attemptId,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const [attempt, setAttempt] =
    useState<AttemptReview | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadAttempt() {
      if (!attemptId) {
        if (!cancelled) {
          setError(
            isUrdu
              ? "کوشش کی شناخت دستیاب نہیں۔"
              : "Attempt ID is missing."
          );

          setLoading(false);
        }

        return;
      }

      try {
        setLoading(true);
        setError(null);

        const cleanAttemptId =
          decodeURIComponent(attemptId);

        const response = await fetch(
          `/api/quiz/attempts/${encodeURIComponent(
            cleanAttemptId
          )}`,
          {
            method: "GET",
            cache: "no-store",
            headers: {
              Accept: "application/json",
            },
          }
        );

        const data = await response.json();

        if (!response.ok || !data?.success) {
          throw new Error(
            data?.error ||
            `Failed to load attempt review. HTTP ${response.status}`
          );
        }

        if (!data?.data) {
          throw new Error(
            isUrdu
              ? "کوشش کا ڈیٹا دستیاب نہیں۔"
              : "Attempt data is missing."
          );
        }

        if (!cancelled) {
          setAttempt(data.data);
        }
      } catch (error) {
        console.error(
          "Quiz attempt review error:",
          error
        );

        if (!cancelled) {
          const message =
            error instanceof Error
              ? error.message
              : "Failed to load attempt review.";

          setError(message);
          setAttempt(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadAttempt();

    return () => {
      cancelled = true;
    };
  }, [attemptId, isUrdu]);

  /*
   * =========================================================
   * LOADING
   * =========================================================
   */

  if (loading) {
    return (
      <section
        dir={isUrdu ? "rtl" : "ltr"}
        className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <p className="text-center text-sm text-slate-500">
          {isUrdu
            ? "کوشش کا جائزہ لوڈ ہو رہا ہے..."
            : "Loading attempt review..."}
        </p>
      </section>
    );
  }

  /*
   * =========================================================
   * ERROR
   * =========================================================
   */

  if (error || !attempt) {
    return (
      <section
        dir={isUrdu ? "rtl" : "ltr"}
        className="mx-auto max-w-4xl rounded-3xl border border-red-200 bg-red-50 p-8"
      >
        <h2 className="text-xl font-bold text-red-800">
          {isUrdu
            ? "جائزہ دستیاب نہیں"
            : "Review unavailable"}
        </h2>

        <p className="mt-2 text-sm text-red-700">
          {error ||
            (isUrdu
              ? "کوشش نہیں ملی۔"
              : "Attempt not found.")}
        </p>
      </section>
    );
  }

  /*
   * =========================================================
   * DISPLAY DATA
   * =========================================================
   */

  const quizTitle = isUrdu
    ? attempt.quiz.titleUr
    : attempt.quiz.titleEn;

  const percentage = attempt.score;

  return (
    <section
      dir={isUrdu ? "rtl" : "ltr"}
      className="mx-auto max-w-4xl space-y-6"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              {isUrdu
                ? "کوئز جائزہ"
                : "Quiz Review"}
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              {quizTitle}
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              {new Date(
                attempt.createdAt
              ).toLocaleString(
                isUrdu
                  ? "ur-PK"
                  : "en-PK"
              )}
            </p>
          </div>

          <div
            className={`flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-8 ${attempt.passed
              ? "border-green-200"
              : "border-red-200"
              }`}
          >
            <span className="text-2xl font-bold text-slate-900">
              {percentage}%
            </span>

            <span
              className={`text-xs font-bold ${attempt.passed
                ? "text-green-600"
                : "text-red-600"
                }`}
            >
              {attempt.passed
                ? isUrdu
                  ? "کامیاب"
                  : "Passed"
                : isUrdu
                  ? "ناکام"
                  : "Failed"}
            </span>
          </div>
        </div>

        {/* ===================================================
            SUMMARY
        ==================================================== */}

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {/* Correct Answers */}

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">
              {isUrdu
                ? "صحیح جوابات"
                : "Correct Answers"}
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {attempt.correctAnswers}/
              {attempt.totalQuestions}
            </p>
          </div>

          {/* Score */}

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">
              {isUrdu
                ? "اسکور"
                : "Score"}
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {attempt.score}%
            </p>
          </div>

          {/* Passing Marks */}

          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">
              {isUrdu
                ? "پاسنگ مارکس"
                : "Passing Marks"}
            </p>

            <p className="mt-1 text-xl font-bold text-slate-900">
              {attempt.quiz.passingMarks}%
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          QUESTIONS
      ====================================================== */}

      <div className="space-y-5">
        {attempt.answers.map(
          (answer, index) => {
            const question = isUrdu
              ? answer.questionUr
              : answer.questionEn;

            const selectedAnswer =
              isUrdu
                ? answer.selectedOptionUr
                : answer.selectedOptionEn;

            const correctAnswer =
              isUrdu
                ? answer.correctOptionUr
                : answer.correctOptionEn;

            const explanation =
              isUrdu
                ? answer.explanationUr
                : answer.explanationEn;

            return (
              <article
                key={answer.id}
                className={`rounded-3xl border bg-white p-6 shadow-sm ${answer.isCorrect
                  ? "border-green-200"
                  : "border-red-200"
                  }`}
              >
                {/* Question heading */}

                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${answer.isCorrect
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                      }`}
                  >
                    {index + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${answer.isCorrect
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                          }`}
                      >
                        {answer.isCorrect
                          ? isUrdu
                            ? "صحیح"
                            : "Correct"
                          : isUrdu
                            ? "غلط"
                            : "Incorrect"}
                      </span>
                    </div>

                    <h2 className="mt-3 text-lg font-bold leading-7 text-slate-900">
                      {question}
                    </h2>
                  </div>
                </div>

                {/* Selected answer */}

                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    {isUrdu
                      ? "آپ کا جواب"
                      : "Your Answer"}
                  </p>

                  <div
                    className={`mt-2 rounded-2xl border p-4 ${answer.isCorrect
                      ? "border-green-200 bg-green-50"
                      : "border-red-200 bg-red-50"
                      }`}
                  >
                    <p className="text-sm font-medium text-slate-800">
                      {selectedAnswer ||
                        (isUrdu
                          ? "کوئی جواب منتخب نہیں کیا گیا۔"
                          : "No answer selected.")}
                    </p>
                  </div>
                </div>

                {/* Correct answer */}

                {!answer.isCorrect && (
                  <div className="mt-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      {isUrdu
                        ? "صحیح جواب"
                        : "Correct Answer"}
                    </p>

                    <div className="mt-2 rounded-2xl border border-green-200 bg-green-50 p-4">
                      <p className="text-sm font-medium text-green-800">
                        {correctAnswer ||
                          (isUrdu
                            ? "صحیح جواب دستیاب نہیں۔"
                            : "Correct answer unavailable.")}
                      </p>
                    </div>
                  </div>
                )}

                {/* Explanation */}

                {explanation && (
                  <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
                      {isUrdu
                        ? "وضاحت"
                        : "Explanation"}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {explanation}
                    </p>
                  </div>
                )}
              </article>
            );
          }
        )}
      </div>
    </section>
  );
}
