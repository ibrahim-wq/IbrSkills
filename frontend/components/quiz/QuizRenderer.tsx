"use client";

import { useLanguage } from "@/app/LanguageProvider";
import QuizAttemptHistory from "@/components/quiz/QuizAttemptHistory";
import { useState } from "react";

type Option = {
  id: string;
  optionEn: string;
  optionUr: string;
};

type Question = {
  id: string;
  questionEn: string;
  questionUr: string;
  options: Option[];
};

type Quiz = {
  id: string;
  titleEn: string;
  titleUr: string;
  passingMarks: number;
  questions: Question[];
};

type QuizResult = {
  correctAnswers: number;
  totalQuestions: number;
  score: number;
  passed: boolean;

  /*
   * These fields are returned by
   * /api/quiz/submit when the quiz is passed.
   */
  lessonCompleted?: boolean;
  xpAwarded?: number;
  totalXP?: number | null;
  currentLevel?: number | null;
  levelUp?: boolean;
  newlyUnlocked?: unknown[];
};

type Props = {
  quiz: Quiz;
};

export default function QuizRenderer({
  quiz,
}: Props) {
  const { language } = useLanguage();

  const isUrdu = language === "ur";

  const [answers, setAnswers] =
    useState<Record<string, string>>({});

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<QuizResult | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  /*
   * Increment after every successful submission.
   *
   * QuizAttemptHistory uses this value to reload
   * the latest attempt.
   */
  const [
    attemptHistoryRefreshKey,
    setAttemptHistoryRefreshKey,
  ] = useState(0);

  const totalQuestions =
    quiz.questions.length;

  const currentQuestion =
    quiz.questions[currentIndex];

  const answeredCount =
    Object.keys(answers).length;

  const allAnswered =
    answeredCount === totalQuestions &&
    totalQuestions > 0;

  /*
   * ---------------------------------------------------------
   * SELECT ANSWER
   * ---------------------------------------------------------
   */

  function selectAnswer(
    questionId: string,
    optionId: string
  ) {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: optionId,
    }));
  }

  /*
   * ---------------------------------------------------------
   * NEXT QUESTION
   * ---------------------------------------------------------
   */

  function goNext() {
    if (
      currentIndex <
      totalQuestions - 1
    ) {
      setCurrentIndex(
        (previous) => previous + 1
      );
    }
  }

  /*
   * ---------------------------------------------------------
   * PREVIOUS QUESTION
   * ---------------------------------------------------------
   */

  function goPrevious() {
    if (currentIndex > 0) {
      setCurrentIndex(
        (previous) => previous - 1
      );
    }
  }

  /*
   * ---------------------------------------------------------
   * GO TO QUESTION
   * ---------------------------------------------------------
   */

  function goToQuestion(index: number) {
    if (
      index >= 0 &&
      index < totalQuestions
    ) {
      setCurrentIndex(index);
    }
  }

  /*
   * ---------------------------------------------------------
   * SUBMIT QUIZ
   *
   * IMPORTANT:
   *
   * The server already handles lesson completion.
   *
   * /api/quiz/submit
   *      ↓
   * calculates score
   *      ↓
   * checks passed
   *      ↓
   * completeLesson(user.id, quiz.lessonId)
   *
   * Therefore this component MUST NOT call
   * another lesson-completion endpoint.
   * ---------------------------------------------------------
   */

  async function submitQuiz() {
    if (
      loading ||
      !allAnswered
    ) {
      return;
    }

    setError(null);

    try {
      setLoading(true);

      const response = await fetch(
        "/api/quiz/submit",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            quizId: quiz.id,

            answers:
              Object.entries(
                answers
              ).map(
                ([
                  questionId,
                  optionId,
                ]) => ({
                  questionId,
                  optionId,
                })
              ),
          }),
        }
      );

      /*
       * Make sure the server actually returned JSON.
       */
      const contentType =
        response.headers.get(
          "content-type"
        ) || "";

      if (
        !contentType.includes(
          "application/json"
        )
      ) {
        throw new Error(
          `Server returned an invalid response (${response.status}).`
        );
      }

      const data =
        await response.json();

      /*
       * API failure
       */
      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data?.error ||
          data?.message ||
          (isUrdu
            ? "کوئز جمع نہیں ہو سکا۔"
            : "Quiz submission failed.")
        );
      }

      /*
       * Server has now:
       *
       * 1. Calculated score
       * 2. Determined pass/fail
       * 3. Saved QuizAttempt
       * 4. Saved QuizAttemptAnswer
       * 5. Completed lesson if passed
       * 6. Awarded XP if applicable
       * 7. Checked achievements
       */
      setResult(data.data);

      /*
       * Refresh attempt history.
       */
      setAttemptHistoryRefreshKey(
        (value) => value + 1
      );

      /*
       * Refresh the server-rendered lesson page
       * so CompleteLessonButton receives the latest
       * UserProgress.completed value.
       *
       * We deliberately do NOT call another
       * completion endpoint here.
       */
      if (data.data?.passed) {
        window.location.reload();
      }
    } catch (submitError) {
      console.error(
        "Quiz submission error:",
        submitError
      );

      setError(
        isUrdu
          ? "کوئز جمع نہیں ہو سکا۔ براہِ کرم دوبارہ کوشش کریں۔"
          : submitError instanceof Error
            ? submitError.message
            : "Unable to submit the quiz. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  /*
   * ---------------------------------------------------------
   * RETRY QUIZ
   * ---------------------------------------------------------
   */

  function retryQuiz() {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setError(null);
  }

  /*
   * ---------------------------------------------------------
   * NO QUESTIONS
   * ---------------------------------------------------------
   */

  if (!currentQuestion) {
    return (
      <section
        dir={
          isUrdu
            ? "rtl"
            : "ltr"
        }
        className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      >
        <h3 className="text-xl font-bold text-slate-900">
          {isUrdu
            ? "کوئز دستیاب نہیں ہے"
            : "Quiz unavailable"}
        </h3>

        <p className="mt-2 text-slate-500">
          {isUrdu
            ? "اس کوئز میں ابھی کوئی سوال موجود نہیں۔"
            : "This quiz does not contain any questions yet."}
        </p>
      </section>
    );
  }

  /*
   * ---------------------------------------------------------
   * QUIZ UI
   * ---------------------------------------------------------
   */

  return (
    <section
      dir={
        isUrdu
          ? "rtl"
          : "ltr"
      }
      className="space-y-6"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-2xl font-bold text-slate-900">
              {isUrdu
                ? quiz.titleUr
                : quiz.titleEn}
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {isUrdu
                ? `${totalQuestions} سوالات • پاس ہونے کے لیے ${quiz.passingMarks}% درکار ہیں`
                : `${totalQuestions} questions • ${quiz.passingMarks}% required to pass`}
            </p>
          </div>

          <div className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
            {isUrdu
              ? `جواب دیے گئے: ${answeredCount}/${totalQuestions}`
              : `Answered: ${answeredCount}/${totalQuestions}`}
          </div>
        </div>

        {/* Progress */}

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{
              width:
                totalQuestions > 0
                  ? `${(answeredCount / totalQuestions) * 100}%`
                  : "0%",
            }}
          />
        </div>
      </div>

      {/* =====================================================
          QUESTION NAVIGATOR
      ====================================================== */}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="mb-3 text-sm font-semibold text-slate-700">
          {isUrdu
            ? "سوال منتخب کریں"
            : "Question Navigator"}
        </p>

        <div className="flex flex-wrap gap-2">
          {quiz.questions.map(
            (question, index) => {
              const answered =
                Boolean(
                  answers[
                  question.id
                  ]
                );

              const active =
                index ===
                currentIndex;

              return (
                <button
                  key={
                    question.id
                  }
                  type="button"
                  onClick={() =>
                    goToQuestion(
                      index
                    )
                  }
                  className={`h-10 w-10 rounded-lg border text-sm font-semibold transition ${active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : answered
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  aria-label={
                    isUrdu
                      ? `سوال ${index + 1}`
                      : `Question ${index + 1}`
                  }
                >
                  {index + 1}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* =====================================================
          CURRENT QUESTION
      ====================================================== */}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            {isUrdu
              ? `سوال ${currentIndex + 1} از ${totalQuestions}`
              : `Question ${currentIndex + 1} of ${totalQuestions}`}
          </p>

          <h4 className="mt-3 text-xl font-semibold leading-8 text-slate-900">
            {isUrdu
              ? currentQuestion.questionUr
              : currentQuestion.questionEn}
          </h4>
        </div>

        {/* Options */}

        <div className="mt-6 space-y-3">
          {currentQuestion.options.map(
            (option) => {
              const selected =
                answers[
                currentQuestion.id
                ] === option.id;

              return (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${selected
                    ? "border-blue-500 bg-blue-50"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                >
                  <input
                    type="radio"
                    name={
                      currentQuestion.id
                    }
                    value={option.id}
                    checked={
                      selected
                    }
                    onChange={() =>
                      selectAnswer(
                        currentQuestion.id,
                        option.id
                      )
                    }
                    className="mt-1"
                  />

                  <span className="leading-7 text-slate-700">
                    {isUrdu
                      ? option.optionUr
                      : option.optionEn}
                  </span>
                </label>
              );
            }
          )}
        </div>
      </div>

      {/* =====================================================
          NAVIGATION
      ====================================================== */}

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={
            goPrevious
          }
          disabled={
            currentIndex === 0 ||
            loading
          }
          className="rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isUrdu
            ? "← پچھلا سوال"
            : "← Previous"}
        </button>

        {currentIndex <
          totalQuestions - 1 ? (
          <button
            type="button"
            onClick={
              goNext
            }
            disabled={
              loading
            }
            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isUrdu
              ? "اگلا سوال →"
              : "Next →"}
          </button>
        ) : (
          <button
            type="button"
            onClick={
              submitQuiz
            }
            disabled={
              loading ||
              !allAnswered
            }
            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {loading
              ? isUrdu
                ? "چیک کیا جا رہا ہے..."
                : "Checking..."
              : isUrdu
                ? "کوئز جمع کریں"
                : "Submit Quiz"}
          </button>
        )}
      </div>

      {/* =====================================================
          SUBMIT REMINDER
      ====================================================== */}

      {!allAnswered && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          {isUrdu
            ? `کوئز جمع کرنے سے پہلے تمام سوالات کے جواب دیں۔ باقی: ${totalQuestions - answeredCount}`
            : `Please answer all questions before submitting. Remaining: ${totalQuestions - answeredCount}`}
        </div>
      )}

      {/* =====================================================
          ERROR
      ====================================================== */}

      {error && (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
        >
          {error}
        </div>
      )}

      {/* =====================================================
          RESULT
      ====================================================== */}

      {result && (
        <div
          className={`rounded-2xl border p-6 ${result.passed
            ? "border-emerald-200 bg-emerald-50"
            : "border-red-200 bg-red-50"
            }`}
        >
          <h3 className="text-2xl font-bold text-slate-900">
            {isUrdu
              ? "کوئز کا نتیجہ"
              : "Quiz Result"}
          </h3>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {/* Correct Answers */}

            <div className="rounded-xl bg-white/70 p-4">
              <p className="text-sm text-slate-500">
                {isUrdu
                  ? "درست جوابات"
                  : "Correct Answers"}
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {result.correctAnswers}/
                {result.totalQuestions}
              </p>
            </div>

            {/* Score */}

            <div className="rounded-xl bg-white/70 p-4">
              <p className="text-sm text-slate-500">
                {isUrdu
                  ? "اسکور"
                  : "Score"}
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {result.score}%
              </p>
            </div>

            {/* Status */}

            <div className="rounded-xl bg-white/70 p-4">
              <p className="text-sm text-slate-500">
                {isUrdu
                  ? "حیثیت"
                  : "Status"}
              </p>

              <p
                className={`mt-1 text-xl font-bold ${result.passed
                  ? "text-emerald-700"
                  : "text-red-700"
                  }`}
              >
                {result.passed
                  ? isUrdu
                    ? "✓ کامیاب"
                    : "✓ Passed"
                  : isUrdu
                    ? "✗ ناکام"
                    : "✗ Failed"}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm text-slate-600">
            {isUrdu
              ? `پاس ہونے کے لیے ${quiz.passingMarks}% درکار ہیں۔`
              : `You need ${quiz.passingMarks}% to pass.`}
          </p>

          {result.passed && (
            <p className="mt-3 font-semibold text-emerald-700">
              {isUrdu
                ? "✓ سبق بھی مکمل ہو گیا ہے۔ اگلا سبق اب کھل سکتا ہے۔"
                : "✓ Lesson completed. The next lesson can now be unlocked."}
            </p>
          )}

          {!result.passed && (
            <p className="mt-3 font-semibold text-red-700">
              {isUrdu
                ? "کوئز پاس نہیں ہوا۔ اگلا سبق کھولنے کے لیے دوبارہ کوشش کریں۔"
                : "Quiz not passed. Retry the quiz to unlock the next lesson."}
            </p>
          )}

          <button
            type="button"
            onClick={
              retryQuiz
            }
            className="mt-5 rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {isUrdu
              ? "دوبارہ کوشش کریں"
              : "Retry Quiz"}
          </button>
        </div>
      )}

      {/* =====================================================
          ATTEMPT HISTORY
      ====================================================== */}

      <QuizAttemptHistory
        quizId={quiz.id}
        refreshKey={
          attemptHistoryRefreshKey
        }
      />
    </section>
  );
}