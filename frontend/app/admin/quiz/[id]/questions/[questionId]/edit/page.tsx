"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type QuestionType =
  | "MULTIPLE_CHOICE"
  | "TRUE_FALSE"
  | "FILL_IN_THE_BLANK"
  | "SHORT_ANSWER"
  | "MATCHING";

type Option = {
  id?: string;
  optionEn: string;
  optionUr: string;
  isCorrect: boolean;
};

type Question = {
  id: string;
  quizId: string;
  type: QuestionType;
  questionEn: string;
  questionUr: string;
  explanationEn: string | null;
  explanationUr: string | null;
  order: number;
  options: Option[];
};

const questionTypes: {
  value: QuestionType;
  label: string;
}[] = [
    {
      value: "MULTIPLE_CHOICE",
      label: "Multiple Choice",
    },
    {
      value: "TRUE_FALSE",
      label: "True / False",
    },
    {
      value: "FILL_IN_THE_BLANK",
      label: "Fill in the Blank",
    },
    {
      value: "SHORT_ANSWER",
      label: "Short Answer",
    },
    {
      value: "MATCHING",
      label: "Matching",
    },
  ];

function createEmptyOption(index: number): Option {
  return {
    optionEn: `Option ${index + 1}`,
    optionUr: `آپشن ${index + 1}`,
    isCorrect: index === 0,
  };
}

export default function EditQuestionPage() {
  const params = useParams<{
    id: string;
    questionId: string;
  }>();

  const router = useRouter();

  const quizId = params.id;
  const questionId = params.questionId;

  const [question, setQuestion] =
    useState<Question | null>(null);

  const [type, setType] =
    useState<QuestionType>("MULTIPLE_CHOICE");

  const [questionEn, setQuestionEn] =
    useState("");

  const [questionUr, setQuestionUr] =
    useState("");

  const [options, setOptions] =
    useState<Option[]>([]);

  const [explanationEn, setExplanationEn] =
    useState("");

  const [explanationUr, setExplanationUr] =
    useState("");

  const [order, setOrder] =
    useState(1);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const requiresOptions =
    type === "MULTIPLE_CHOICE" ||
    type === "TRUE_FALSE";

  useEffect(() => {
    async function loadQuestion() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/admin/quiz/${quizId}/questions/${questionId}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.error ||
            "Failed to load question."
          );
        }

        const data: Question = result.data;

        setQuestion(data);
        setType(data.type);
        setQuestionEn(data.questionEn);
        setQuestionUr(data.questionUr);
        setExplanationEn(
          data.explanationEn || ""
        );
        setExplanationUr(
          data.explanationUr || ""
        );
        setOrder(data.order);

        setOptions(
          data.options.map((option) => ({
            id: option.id,
            optionEn: option.optionEn,
            optionUr: option.optionUr,
            isCorrect: option.isCorrect,
          }))
        );
      } catch (err) {
        console.error(
          "Load question error:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load question."
        );
      } finally {
        setLoading(false);
      }
    }

    if (quizId && questionId) {
      loadQuestion();
    }
  }, [quizId, questionId]);

  function handleTypeChange(
    newType: QuestionType
  ) {
    setType(newType);

    if (
      newType === "MULTIPLE_CHOICE" ||
      newType === "TRUE_FALSE"
    ) {
      if (options.length < 2) {
        setOptions([
          createEmptyOption(0),
          createEmptyOption(1),
        ]);
      }
    } else {
      setOptions([]);
    }
  }

  function updateOption(
    index: number,
    field: "optionEn" | "optionUr",
    value: string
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

  function markCorrect(index: number) {
    setOptions((current) =>
      current.map((option, optionIndex) => ({
        ...option,
        isCorrect:
          optionIndex === index,
      }))
    );
  }

  function addOption() {
    setOptions((current) => [
      ...current,
      createEmptyOption(current.length),
    ]);
  }

  function removeOption(index: number) {
    if (options.length <= 2) {
      return;
    }

    const removedWasCorrect =
      options[index]?.isCorrect;

    const nextOptions = options.filter(
      (_, optionIndex) =>
        optionIndex !== index
    );

    if (
      removedWasCorrect &&
      nextOptions.length > 0
    ) {
      nextOptions[0].isCorrect = true;
    }

    setOptions(nextOptions);
  }

  async function handleSave() {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (!questionEn.trim()) {
        throw new Error(
          "English question is required."
        );
      }

      if (!questionUr.trim()) {
        throw new Error(
          "Urdu question is required."
        );
      }

      if (requiresOptions) {
        if (options.length < 2) {
          throw new Error(
            "At least 2 answer options are required."
          );
        }

        const incompleteOption =
          options.some(
            (option) =>
              !option.optionEn.trim() ||
              !option.optionUr.trim()
          );

        if (incompleteOption) {
          throw new Error(
            "All answer options must have English and Urdu text."
          );
        }

        const correctCount =
          options.filter(
            (option) =>
              option.isCorrect
          ).length;

        if (correctCount !== 1) {
          throw new Error(
            "Please select exactly one correct answer."
          );
        }
      }

      const response = await fetch(
        `/api/admin/quiz/${quizId}/questions/${questionId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            type,
            questionEn:
              questionEn.trim(),
            questionUr:
              questionUr.trim(),
            explanationEn:
              explanationEn.trim(),
            explanationUr:
              explanationUr.trim(),
            order,
            options: requiresOptions
              ? options.map((option) => ({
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
          "Failed to update question."
        );
      }

      setSuccess(
        "Question updated successfully."
      );

      setTimeout(() => {
        router.push(
          `/admin/quiz/${quizId}/questions`
        );
      }, 700);
    } catch (err) {
      console.error(
        "Save question error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to save question."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#020617] text-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-10 text-center">
            <p className="text-slate-400">
              Loading question...
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (error && !question) {
    return (
      <main className="min-h-screen bg-[#020617] text-white">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <button
            type="button"
            onClick={() =>
              router.push(
                `/admin/quiz/${quizId}/questions`
              )
            }
            className="mb-6 text-sm text-slate-400 hover:text-white"
          >
            ← Back to Questions
          </button>

          <div className="rounded-2xl border border-red-900/60 bg-red-950/30 p-6">
            <h2 className="text-lg font-semibold text-red-300">
              Something went wrong
            </h2>

            <p className="mt-2 text-sm text-red-400">
              {error}
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <div className="mx-auto max-w-4xl px-6 py-10">
        {/* Back */}
        <button
          type="button"
          onClick={() =>
            router.push(
              `/admin/quiz/${quizId}/questions`
            )
          }
          className="mb-8 text-sm text-slate-400 transition hover:text-white"
        >
          ← Back to Questions
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xl text-emerald-400">
            ✎
          </div>

          <h1 className="text-3xl font-bold">
            Edit Question
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Update the question and answer
            options.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-900/60 bg-red-950/30 p-4">
            <p className="text-sm text-red-300">
              {error}
            </p>
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="mb-6 rounded-xl border border-emerald-900/60 bg-emerald-950/30 p-4">
            <p className="text-sm text-emerald-300">
              {success}
            </p>
          </div>
        )}

        {/* Question */}
        <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-semibold">
            Question
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Edit the question in both languages.
          </p>

          {/* Type + Order */}
          <div className="mt-6 grid gap-5 md:grid-cols-[1fr_160px]">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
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
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
              >
                {questionTypes.map(
                  (item) => (
                    <option
                      key={item.value}
                      value={item.value}
                    >
                      {item.label}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Order
              </label>

              <input
                type="number"
                min={1}
                value={order}
                onChange={(event) =>
                  setOrder(
                    Number(
                      event.target.value
                    ) || 1
                  )
                }
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* English */}
          <div className="mt-6">
            <label className="mb-2 block text-sm text-slate-300">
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
              className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500"
            />
          </div>

          {/* Urdu */}
          <div className="mt-5">
            <label className="mb-2 block text-sm text-slate-300">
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
              className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500"
            />
          </div>
        </section>

        {/* Options */}
        {requiresOptions && (
          <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">
                  Answer Options
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Select exactly one correct
                  answer.
                </p>
              </div>

              <button
                type="button"
                onClick={addOption}
                className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-emerald-500 hover:text-emerald-400"
              >
                + Add Option
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {options.map(
                (option, index) => (
                  <div
                    key={
                      option.id ??
                      `option-${index}`
                    }
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-5"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-sm font-semibold">
                          {String.fromCharCode(
                            65 + index
                          )}
                        </span>

                        <span className="text-sm font-medium">
                          Option {index + 1}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            markCorrect(
                              index
                            )
                          }
                          className={
                            option.isCorrect
                              ? "rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-400"
                              : "rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-400 hover:border-emerald-500 hover:text-emerald-400"
                          }
                        >
                          {option.isCorrect
                            ? "✓ Correct Answer"
                            : "Mark Correct"}
                        </button>

                        {options.length >
                          2 && (
                            <button
                              type="button"
                              onClick={() =>
                                removeOption(
                                  index
                                )
                              }
                              className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-400 hover:border-red-500 hover:text-red-400"
                            >
                              Delete
                            </button>
                          )}
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      {/* English */}
                      <div>
                        <label className="mb-2 block text-xs text-slate-500">
                          English
                        </label>

                        <input
                          type="text"
                          value={
                            option.optionEn
                          }
                          onChange={(
                            event
                          ) =>
                            updateOption(
                              index,
                              "optionEn",
                              event.target
                                .value
                            )
                          }
                          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
                        />
                      </div>

                      {/* Urdu */}
                      <div>
                        <label className="mb-2 block text-xs text-slate-500">
                          Urdu
                        </label>

                        <input
                          type="text"
                          dir="rtl"
                          value={
                            option.optionUr
                          }
                          onChange={(
                            event
                          ) =>
                            updateOption(
                              index,
                              "optionUr",
                              event.target
                                .value
                            )
                          }
                          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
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
        <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-xl font-semibold">
            Explanation
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Optional explanation shown after
            answering.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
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
                className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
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
                className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500"
              />
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-6">
          <button
            type="button"
            onClick={() =>
              router.push(
                `/admin/quiz/${quizId}/questions`
              )
            }
            disabled={saving}
            className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : "✓ Save Changes"}
          </button>
        </div>
      </div>
    </main>
  );
}