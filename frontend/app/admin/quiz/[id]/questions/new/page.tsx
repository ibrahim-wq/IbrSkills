"use client";

import { FormEvent, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";

type QuestionType =
  | "MULTIPLE_CHOICE"
  | "TRUE_FALSE"
  | "FILL_IN_THE_BLANK"
  | "SHORT_ANSWER"
  | "MATCHING";

type OptionForm = {
  optionEn: string;
  optionUr: string;
  isCorrect: boolean;
};

type QuizData = {
  id: string;
  titleEn?: string;
  titleUr?: string;
  passingMarks?: number;
};

const DEFAULT_OPTIONS: OptionForm[] = [
  {
    optionEn: "",
    optionUr: "",
    isCorrect: true,
  },
  {
    optionEn: "",
    optionUr: "",
    isCorrect: false,
  },
  {
    optionEn: "",
    optionUr: "",
    isCorrect: false,
  },
  {
    optionEn: "",
    optionUr: "",
    isCorrect: false,
  },
];

export default function AdminAddQuizQuestionPage() {
  const params = useParams();
  const router = useRouter();

  const quizId =
    typeof params?.id === "string"
      ? params.id
      : "";

  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [loadingQuiz, setLoadingQuiz] = useState(true);

  const [type, setType] =
    useState<QuestionType>("MULTIPLE_CHOICE");

  const [questionEn, setQuestionEn] = useState("");
  const [questionUr, setQuestionUr] = useState("");

  const [explanationEn, setExplanationEn] = useState("");
  const [explanationUr, setExplanationUr] = useState("");

  const [options, setOptions] =
    useState<OptionForm[]>(DEFAULT_OPTIONS);

  const [nextOrder, setNextOrder] = useState(1);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  /**
   * Load quiz information and determine
   * the next available question order.
   */
  useEffect(() => {
    if (!quizId) {
      setError("Invalid quiz ID.");
      setLoadingQuiz(false);
      return;
    }

    let cancelled = false;

    async function loadData() {
      try {
        setLoadingQuiz(true);
        setError("");

        const [quizResponse, questionsResponse] =
          await Promise.all([
            fetch(`/api/admin/quiz/${quizId}`, {
              cache: "no-store",
            }),

            fetch(
              `/api/admin/quiz/${quizId}/questions`,
              {
                cache: "no-store",
              }
            ),
          ]);

        const quizResult = await quizResponse.json();
        const questionsResult =
          await questionsResponse.json();

        if (!quizResponse.ok || !quizResult.success) {
          throw new Error(
            quizResult.error ||
              "Failed to load quiz."
          );
        }

        if (
          !questionsResponse.ok ||
          !questionsResult.success
        ) {
          throw new Error(
            questionsResult.error ||
              "Failed to load questions."
          );
        }

        if (cancelled) return;

        setQuiz(quizResult.data);

        const questions = Array.isArray(
          questionsResult.data
        )
          ? questionsResult.data
          : [];

        const highestOrder = questions.reduce(
          (
            highest: number,
            question: { order?: number }
          ) =>
            Math.max(
              highest,
              Number(question.order) || 0
            ),
          0
        );

        setNextOrder(highestOrder + 1);
      } catch (err) {
        if (cancelled) return;

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load quiz."
        );
      } finally {
        if (!cancelled) {
          setLoadingQuiz(false);
        }
      }
    }

    loadData();

    return () => {
      cancelled = true;
    };
  }, [quizId]);

  /**
   * Update an option.
   */
  function updateOption(
    index: number,
    field: keyof OptionForm,
    value: string | boolean
  ) {
    setOptions((current) =>
      current.map((option, optionIndex) =>
        optionIndex === index
          ? {
              ...option,
              [field]: value,
            }
          : option
      )
    );
  }

  /**
   * Select one correct answer.
   */
  function selectCorrectOption(index: number) {
    setOptions((current) =>
      current.map((option, optionIndex) => ({
        ...option,
        isCorrect: optionIndex === index,
      }))
    );
  }

  /**
   * Add another option.
   */
  function addOption() {
    setOptions((current) => [
      ...current,
      {
        optionEn: "",
        optionUr: "",
        isCorrect: false,
      },
    ]);
  }

  /**
   * Remove an option.
   */
  function removeOption(index: number) {
    if (options.length <= 2) {
      return;
    }

    setOptions((current) =>
      current.filter(
        (_, optionIndex) =>
          optionIndex !== index
      )
    );
  }

  /**
   * Change question type.
   */
  function handleTypeChange(
    value: QuestionType
  ) {
    setType(value);

    if (value === "TRUE_FALSE") {
      setOptions([
        {
          optionEn: "True",
          optionUr: "درست",
          isCorrect: true,
        },
        {
          optionEn: "False",
          optionUr: "غلط",
          isCorrect: false,
        },
      ]);

      return;
    }

    if (value === "MULTIPLE_CHOICE") {
      setOptions(DEFAULT_OPTIONS);
      return;
    }

    setOptions([]);
  }

  /**
   * Submit question.
   */
  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");

    if (!quizId) {
      setError("Invalid quiz ID.");
      return;
    }

    if (!questionEn.trim()) {
      setError(
        "English question is required."
      );
      return;
    }

    if (!questionUr.trim()) {
      setError(
        "Urdu question is required."
      );
      return;
    }

    if (
      type === "MULTIPLE_CHOICE" ||
      type === "TRUE_FALSE"
    ) {
      const validOptions = options.filter(
        (option) =>
          option.optionEn.trim() &&
          option.optionUr.trim()
      );

      if (validOptions.length < 2) {
        setError(
          "At least 2 complete answer options are required."
        );
        return;
      }

      const correctCount = options.filter(
        (option) => option.isCorrect
      ).length;

      if (correctCount !== 1) {
        setError(
          "Please select exactly one correct answer."
        );
        return;
      }
    }

    try {
      setSaving(true);

      const response = await fetch(
        `/api/admin/quiz/${quizId}/questions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            type,
            questionEn: questionEn.trim(),
            questionUr: questionUr.trim(),
            explanationEn:
              explanationEn.trim(),
            explanationUr:
              explanationUr.trim(),
            order: nextOrder,
            options:
              type === "MULTIPLE_CHOICE" ||
              type === "TRUE_FALSE"
                ? options
                    .filter(
                      (option) =>
                        option.optionEn.trim() &&
                        option.optionUr.trim()
                    )
                    .map((option) => ({
                      optionEn:
                        option.optionEn.trim(),
                      optionUr:
                        option.optionUr.trim(),
                      isCorrect:
                        option.isCorrect,
                    }))
                : [],
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error ||
            "Failed to create question."
        );
      }

      router.push(
        `/admin/quiz/${quizId}/questions`
      );

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to create question."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loadingQuiz) {
    return (
      <main className="min-h-screen bg-slate-950 text-white p-8">
        <div className="mx-auto flex max-w-5xl items-center justify-center py-32">
          <div className="flex items-center gap-3 text-slate-400">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading quiz...
          </div>
        </div>
      </main>
    );
  }

  if (error && !quiz) {
    return (
      <main className="min-h-screen bg-slate-950 text-white p-8">
        <div className="mx-auto max-w-5xl">
          <button
            type="button"
            onClick={() =>
              router.push(
                `/admin/quiz/${quizId}/questions`
              )
            }
            className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Questions
          </button>

          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6">
            <h1 className="text-lg font-semibold text-red-300">
              Something went wrong
            </h1>

            <p className="mt-2 text-sm text-red-400">
              {error}
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Back */}
        <button
          type="button"
          onClick={() =>
            router.push(
              `/admin/quiz/${quizId}/questions`
            )
          }
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Questions
        </button>

        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              <Plus className="h-5 w-5" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight">
              Add Question
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Create a new question and answer options.
            </p>
          </div>
        </div>

        {/* Quiz information */}
        {quiz && (
          <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Quiz
            </p>

            <h2 className="mt-2 text-lg font-semibold text-white">
              {quiz.titleEn || "Quiz"}
            </h2>

            {quiz.titleUr && (
              <p className="mt-1 text-sm text-slate-400">
                {quiz.titleUr}
              </p>
            )}

            <p className="mt-3 text-xs text-slate-500">
              Question Order: {nextOrder}
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4">
            <p className="text-sm font-medium text-red-300">
              {error}
            </p>
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Basic question */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">
                Question
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Enter the question in both languages.
              </p>
            </div>

            <div className="space-y-5">
              {/* Type */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Question Type
                </label>

                <select
                  value={type}
                  onChange={(event) =>
                    handleTypeChange(
                      event.target
                        .value as QuestionType
                    )
                  }
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500"
                >
                  <option value="MULTIPLE_CHOICE">
                    Multiple Choice
                  </option>

                  <option value="TRUE_FALSE">
                    True / False
                  </option>

                  <option value="FILL_IN_THE_BLANK">
                    Fill in the Blank
                  </option>

                  <option value="SHORT_ANSWER">
                    Short Answer
                  </option>

                  <option value="MATCHING">
                    Matching
                  </option>
                </select>
              </div>

              {/* English */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Question (English)
                </label>

                <textarea
                  value={questionEn}
                  onChange={(event) =>
                    setQuestionEn(
                      event.target.value
                    )
                  }
                  rows={4}
                  placeholder="Example: What are numbers used for?"
                  className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500"
                />
              </div>

              {/* Urdu */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Question (Urdu)
                </label>

                <textarea
                  value={questionUr}
                  onChange={(event) =>
                    setQuestionUr(
                      event.target.value
                    )
                  }
                  rows={4}
                  dir="rtl"
                  placeholder="مثال: اعداد کس لیے استعمال ہوتے ہیں؟"
                  className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500"
                />
              </div>
            </div>
          </section>

          {/* Options */}
          {(type === "MULTIPLE_CHOICE" ||
            type === "TRUE_FALSE") && (
            <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Answer Options
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Select exactly one correct answer.
                  </p>
                </div>

                {type === "MULTIPLE_CHOICE" && (
                  <button
                    type="button"
                    onClick={addOption}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400"
                  >
                    <Plus className="h-4 w-4" />
                    Add Option
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {options.map(
                  (option, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-sm font-semibold text-slate-300">
                            {String.fromCharCode(
                              65 + index
                            )}
                          </span>

                          <span className="text-sm font-medium text-slate-300">
                            Option {index + 1}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              selectCorrectOption(
                                index
                              )
                            }
                            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${
                              option.isCorrect
                                ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                                : "border border-slate-700 text-slate-500 hover:text-slate-300"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />

                            {option.isCorrect
                              ? "Correct Answer"
                              : "Mark Correct"}
                          </button>

                          {type ===
                            "MULTIPLE_CHOICE" &&
                            options.length > 2 && (
                              <button
                                type="button"
                                onClick={() =>
                                  removeOption(
                                    index
                                  )
                                }
                                className="rounded-lg border border-slate-800 p-2 text-slate-500 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
                                title="Remove option"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-xs font-medium text-slate-500">
                            English
                          </label>

                          <input
                            value={option.optionEn}
                            onChange={(event) =>
                              updateOption(
                                index,
                                "optionEn",
                                event.target.value
                              )
                            }
                            disabled={
                              type ===
                              "TRUE_FALSE"
                            }
                            placeholder={`Option ${index + 1}`}
                            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-medium text-slate-500">
                            Urdu
                          </label>

                          <input
                            value={option.optionUr}
                            onChange={(event) =>
                              updateOption(
                                index,
                                "optionUr",
                                event.target.value
                              )
                            }
                            disabled={
                              type ===
                              "TRUE_FALSE"
                            }
                            dir="rtl"
                            placeholder={`آپشن ${index + 1}`}
                            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
                          />
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {/* Explanation */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-white">
                Explanation
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Optional explanation shown after answering.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Explanation (English)
                </label>

                <textarea
                  value={explanationEn}
                  onChange={(event) =>
                    setExplanationEn(
                      event.target.value
                    )
                  }
                  rows={5}
                  placeholder="Explain why this answer is correct..."
                  className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Explanation (Urdu)
                </label>

                <textarea
                  value={explanationUr}
                  onChange={(event) =>
                    setExplanationUr(
                      event.target.value
                    )
                  }
                  rows={5}
                  dir="rtl"
                  placeholder="وضاحت لکھیں..."
                  className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500"
                />
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-800 pt-6 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() =>
                router.push(
                  `/admin/quiz/${quizId}/questions`
                )
              }
              disabled={saving}
              className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="h-4 w-4" />
                  Save Question
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
