"use client";

import { useLanguage } from "@/app/LanguageProvider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Attempt = {
  id: string;
  correctAnswers: number;
  totalQuestions: number;
  score: number;
  passed: boolean;
  createdAt: string;
};

type Props = {
  quizId: string;
  refreshKey?: number;
};

export default function QuizAttemptHistory({
  quizId,
  refreshKey = 0,
}: Props) {
  const { language } = useLanguage();
  const router = useRouter();

  const isUrdu = language === "ur";

  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadAttempts() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `/api/quiz/${quizId}/attempts`,
          {
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data?.error ||
              data?.message ||
              "Failed to load quiz attempts."
          );
        }

        if (!cancelled) {
          setAttempts(
            Array.isArray(data.data)
              ? data.data
              : []
          );
        }
      } catch (error) {
        console.error(
          "Quiz attempt history error:",
          error
        );

        if (!cancelled) {
          setError(
            isUrdu
              ? "کوششوں کی تاریخ لوڈ نہیں ہو سکی۔"
              : "Unable to load quiz attempt history."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (quizId) {
      loadAttempts();
    } else {
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [quizId, refreshKey, isUrdu]);

  function openReview(attemptId: string) {
    router.push(
      `/quiz/attempts/${attemptId}`
    );
  }

  /* =========================================================
     LOADING
  ========================================================== */

  if (loading) {
    return (
      <section
        dir={isUrdu ? "rtl" : "ltr"}
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h3 className="text-lg font-bold text-slate-900">
          {isUrdu
            ? "پچھلی کوششیں"
            : "Previous Attempts"}
        </h3>

        <p className="mt-3 text-sm text-slate-500">
          {isUrdu
            ? "لوڈ ہو رہا ہے..."
            : "Loading..."}
        </p>
      </section>
    );
  }

  /* =========================================================
     ERROR
  ========================================================== */

  if (error) {
    return (
      <section
        dir={isUrdu ? "rtl" : "ltr"}
        className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6"
      >
        <h3 className="text-lg font-bold text-red-800">
          {isUrdu
            ? "کوششوں کی تاریخ"
            : "Attempt History"}
        </h3>

        <p className="mt-2 text-sm text-red-700">
          {error}
        </p>
      </section>
    );
  }

  /* =========================================================
     EMPTY
  ========================================================== */

  if (attempts.length === 0) {
    return (
      <section
        dir={isUrdu ? "rtl" : "ltr"}
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h3 className="text-lg font-bold text-slate-900">
          {isUrdu
            ? "پچھلی کوششیں"
            : "Previous Attempts"}
        </h3>

        <p className="mt-3 text-sm text-slate-500">
          {isUrdu
            ? "ابھی تک کوئی کوشش نہیں کی گئی۔"
            : "You haven't attempted this quiz yet."}
        </p>
      </section>
    );
  }

  /* =========================================================
     HISTORY
  ========================================================== */

  return (
    <section
      dir={isUrdu ? "rtl" : "ltr"}
      className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-5">
        <h3 className="text-xl font-bold text-slate-900">
          {isUrdu
            ? "پچھلی کوششیں"
            : "Previous Attempts"}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {isUrdu
            ? "آپ کی کوئز کی سابقہ کارکردگی"
            : "Your previous quiz performance"}
        </p>
      </div>

      <div className="space-y-3">
        {attempts.map((attempt, index) => (
          <div
            key={attempt.id}
            className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            {/* =================================================
                ATTEMPT INFO
            ================================================== */}

            <div className="min-w-0">
              <p className="font-semibold text-slate-900">
                {isUrdu
                  ? `کوشش ${attempts.length - index}`
                  : `Attempt ${attempts.length - index}`}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {new Date(
                  attempt.createdAt
                ).toLocaleString(
                  isUrdu
                    ? "ur-PK"
                    : "en-PK"
                )}
              </p>
            </div>

            {/* =================================================
                RESULT + REVIEW
            ================================================== */}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div
                className={
                  isUrdu
                    ? "text-right"
                    : "text-left sm:text-right"
                }
              >
                <p className="text-lg font-bold text-slate-900">
                  {attempt.score}%
                </p>

                <p className="text-xs text-slate-500">
                  {attempt.correctAnswers}/
                  {attempt.totalQuestions}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-center text-xs font-bold ${
                  attempt.passed
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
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

              <button
                type="button"
                onClick={() =>
                  openReview(attempt.id)
                }
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 active:scale-[0.98]"
              >
                {isUrdu
                  ? "جائزہ دیکھیں"
                  : "View Review"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
