"use client";

import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Lesson = {
  id: string;
  titleEn: string;
  titleUr: string;
  slug?: string;
};

type Quiz = {
  id: string;
  lessonId: string;
  titleEn: string;
  titleUr: string;
  passingMarks: number;
  createdAt?: string;
  updatedAt?: string;
  lesson?: {
    id: string;
    titleEn: string;
    titleUr: string;
    slug?: string;
  } | null;
  _count?: {
    questions: number;
  };
};

type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

type CreateQuizForm = {
  lessonId: string;
  titleEn: string;
  titleUr: string;
  passingMarks: string;
};

const EMPTY_FORM: CreateQuizForm = {
  lessonId: "",
  titleEn: "",
  titleUr: "",
  passingMarks: "70",
};

export default function AdminQuizPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lessonsLoading, setLessonsLoading] = useState(false);

  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [showCreateModal, setShowCreateModal] =
    useState(false);

  const [createForm, setCreateForm] =
    useState<CreateQuizForm>(EMPTY_FORM);

  const [createError, setCreateError] = useState("");
  const [creating, setCreating] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  /*
   * ============================================================
   * INITIAL QUIZ LOAD
   * ============================================================
   *
   * Important:
   * State is updated only after the fetch has awaited.
   * This avoids the React set-state-in-effect warning.
   */
  useEffect(() => {
    let cancelled = false;

    async function loadQuizzes() {
      try {
        const response = await fetch(
          "/api/admin/quiz",
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result: ApiResponse<Quiz[]> =
          await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.error ||
            "Failed to load quizzes."
          );
        }

        if (cancelled) {
          return;
        }

        setQuizzes(
          Array.isArray(result.data)
            ? result.data
            : []
        );

        setError("");
        setLoading(false);
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Admin quiz load error:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load quizzes."
        );

        setLoading(false);
      }
    }

    void loadQuizzes();

    return () => {
      cancelled = true;
    };
  }, []);

  /*
   * ============================================================
   * REFRESH QUIZZES
   * ============================================================
   */
  async function refreshQuizzes() {
    if (refreshing) {
      return;
    }

    setRefreshing(true);
    setError("");

    try {
      const response = await fetch(
        "/api/admin/quiz",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const result: ApiResponse<Quiz[]> =
        await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error ||
          "Failed to refresh quizzes."
        );
      }

      setQuizzes(
        Array.isArray(result.data)
          ? result.data
          : []
      );
    } catch (err) {
      console.error(
        "Admin quiz refresh error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to refresh quizzes."
      );
    } finally {
      setRefreshing(false);
    }
  }

  /*
   * ============================================================
   * LOAD LESSONS
   * ============================================================
   */
  async function loadLessons() {
    if (lessonsLoading) {
      return;
    }

    setLessonsLoading(true);
    setCreateError("");

    try {
      const response = await fetch(
        "/api/admin/lessons",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result?.error ||
          result?.message ||
          "Failed to load lessons."
        );
      }

      /*
       * Support the possible response shapes used
       * by the existing admin lessons API.
       */
      let lessonData: Lesson[] = [];

      if (Array.isArray(result)) {
        lessonData = result;
      } else if (
        Array.isArray(result?.data)
      ) {
        lessonData = result.data;
      } else if (
        Array.isArray(result?.lessons)
      ) {
        lessonData = result.lessons;
      }

      setLessons(lessonData);
    } catch (err) {
      console.error(
        "Admin lessons load error:",
        err
      );

      setCreateError(
        err instanceof Error
          ? err.message
          : "Failed to load lessons."
      );
    } finally {
      setLessonsLoading(false);
    }
  }

  /*
   * ============================================================
   * OPEN CREATE MODAL
   * ============================================================
   */
  function openCreateModal() {
    setCreateForm(EMPTY_FORM);
    setCreateError("");
    setShowCreateModal(true);

    void loadLessons();
  }

  /*
   * ============================================================
   * CLOSE CREATE MODAL
   * ============================================================
   */
  function closeCreateModal() {
    if (creating) {
      return;
    }

    setShowCreateModal(false);
    setCreateForm(EMPTY_FORM);
    setCreateError("");
  }

  /*
   * ============================================================
   * FORM UPDATE
   * ============================================================
   */
  function updateCreateForm(
    field: keyof CreateQuizForm,
    value: string
  ) {
    setCreateForm((current) => ({
      ...current,
      [field]: value,
    }));

    if (createError) {
      setCreateError("");
    }
  }

  /*
   * ============================================================
   * CREATE QUIZ
   * ============================================================
   */
  async function handleCreateQuiz(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (creating) {
      return;
    }

    const lessonId =
      createForm.lessonId.trim();

    const titleEn =
      createForm.titleEn.trim();

    const titleUr =
      createForm.titleUr.trim();

    const passingMarks = Number(
      createForm.passingMarks
    );

    /*
     * Client-side validation.
     */
    if (!lessonId) {
      setCreateError(
        "Please select a lesson."
      );
      return;
    }

    if (!titleEn) {
      setCreateError(
        "English quiz title is required."
      );
      return;
    }

    if (!titleUr) {
      setCreateError(
        "Urdu quiz title is required."
      );
      return;
    }

    if (
      !Number.isInteger(passingMarks) ||
      passingMarks < 0 ||
      passingMarks > 100
    ) {
      setCreateError(
        "Passing marks must be an integer between 0 and 100."
      );
      return;
    }

    setCreating(true);
    setCreateError("");

    try {
      const response = await fetch(
        "/api/admin/quiz",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            lessonId,
            titleEn,
            titleUr,
            passingMarks,
          }),
        }
      );

      const result: ApiResponse<Quiz> =
        await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error ||
          "Failed to create quiz."
        );
      }

      if (result.data) {
        setQuizzes((current) => [
          result.data as Quiz,
          ...current,
        ]);
      }

      closeCreateModal();
    } catch (err) {
      console.error(
        "Create quiz error:",
        err
      );

      setCreateError(
        err instanceof Error
          ? err.message
          : "Failed to create quiz."
      );
    } finally {
      setCreating(false);
    }
  }

  /*
   * ============================================================
   * DELETE QUIZ
   * ============================================================
   */
  async function handleDeleteQuiz() {
    if (!deleteId || deleting) {
      return;
    }

    setDeleting(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/quiz/${deleteId}`,
        {
          method: "DELETE",
        }
      );

      const result: ApiResponse<Quiz> =
        await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error ||
          "Failed to delete quiz."
        );
      }

      setQuizzes((current) =>
        current.filter(
          (quiz) => quiz.id !== deleteId
        )
      );

      setDeleteId(null);
    } catch (err) {
      console.error(
        "Delete quiz error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete quiz."
      );
    } finally {
      setDeleting(false);
    }
  }

  /*
   * ============================================================
   * FILTER QUIZZES
   * ============================================================
   */
  const filteredQuizzes = useMemo(() => {
    const query = search
      .trim()
      .toLowerCase();

    if (!query) {
      return quizzes;
    }

    return quizzes.filter((quiz) => {
      const quizTitleEn =
        quiz.titleEn?.toLowerCase() || "";

      const quizTitleUr =
        quiz.titleUr?.toLowerCase() || "";

      const lessonTitleEn =
        quiz.lesson?.titleEn?.toLowerCase() ||
        "";

      const lessonTitleUr =
        quiz.lesson?.titleUr?.toLowerCase() ||
        "";

      return (
        quizTitleEn.includes(query) ||
        quizTitleUr.includes(query) ||
        lessonTitleEn.includes(query) ||
        lessonTitleUr.includes(query)
      );
    });
  }, [quizzes, search]);

  /*
   * ============================================================
   * STATISTICS
   * ============================================================
   */
  const totalQuestions = quizzes.reduce(
    (total, quiz) =>
      total + (quiz._count?.questions ?? 0),
    0
  );

  const averagePassingMarks =
    quizzes.length > 0
      ? Math.round(
        quizzes.reduce(
          (total, quiz) =>
            total + quiz.passingMarks,
          0
        ) / quizzes.length
      )
      : 0;

  /*
   * ============================================================
   * UI
   * ============================================================
   */
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* ================================================== */}
        {/* HEADER */}
        {/* ================================================== */}

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-emerald-400/20">
              <BookOpen className="h-5 w-5 text-emerald-400" />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Quiz Management
              </h1>

              <p className="mt-1 text-sm text-slate-400">
                Create and manage lesson quizzes.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                void refreshQuizzes();
              }}
              disabled={
                refreshing || loading
              }
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${refreshing
                  ? "animate-spin"
                  : ""
                  }`}
              />

              Refresh
            </button>

            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <Plus className="h-4 w-4" />

              Create Quiz
            </button>
          </div>
        </div>

        {/* ================================================== */}
        {/* ERROR */}
        {/* ================================================== */}

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-300">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

            <div className="min-w-0 flex-1">
              <p className="font-medium">
                Something went wrong
              </p>

              <p className="mt-1 text-sm text-red-300/80">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setError("")}
              className="rounded-lg p-1 text-red-300 transition hover:bg-red-500/10"
              aria-label="Dismiss error"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* ================================================== */}
        {/* STATISTICS */}
        {/* ================================================== */}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">
              Total Quizzes
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {quizzes.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">
              Total Questions
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {totalQuestions}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">
              Average Passing
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {averagePassingMarks}%
            </p>
          </div>

        </div>

        {/* ================================================== */}
        {/* SEARCH */}
        {/* ================================================== */}

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search quizzes or lessons..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10"
            />
          </div>

          <p className="text-sm text-slate-500">
            {filteredQuizzes.length} result
            {filteredQuizzes.length === 1
              ? ""
              : "s"}
          </p>
        </div>

        {/* ================================================== */}
        {/* QUIZ TABLE */}
        {/* ================================================== */}

        {loading ? (
          <div className="flex min-h-72 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/50">
            <div className="flex flex-col items-center gap-3 text-slate-400">
              <Loader2 className="h-7 w-7 animate-spin text-emerald-400" />

              <p className="text-sm">
                Loading quizzes...
              </p>
            </div>
          </div>
        ) : filteredQuizzes.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-6 text-center">

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
              <BookOpen className="h-6 w-6 text-slate-500" />
            </div>

            <h2 className="text-lg font-semibold text-white">
              {search
                ? "No quizzes found"
                : "No quizzes yet"}
            </h2>

            <p className="mt-2 max-w-md text-sm text-slate-500">
              {search
                ? "Try a different search term."
                : "Create your first quiz to start building assessments for your lessons."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={openCreateModal}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <Plus className="h-4 w-4" />

                Create First Quiz
              </button>
            )}

          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">

            <div className="overflow-x-auto">
              <table className="w-full min-w-225">

                <thead className="border-b border-slate-800 bg-slate-900">
                  <tr>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Quiz
                    </th>

                    <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Lesson
                    </th>

                    <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Questions
                    </th>

                    <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Passing
                    </th>

                    <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Actions
                    </th>

                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-800">

                  {filteredQuizzes.map(
                    (quiz) => (
                      <tr
                        key={quiz.id}
                        className="transition hover:bg-slate-800/40"
                      >

                        {/* Quiz */}
                        <td className="px-5 py-5">
                          <div>
                            <p className="font-semibold text-white">
                              {quiz.titleEn}
                            </p>

                            <p
                              className="mt-1 text-sm text-slate-400"
                              dir="rtl"
                            >
                              {quiz.titleUr}
                            </p>
                          </div>
                        </td>

                        {/* Lesson */}
                        <td className="px-5 py-5">
                          <p className="text-sm text-slate-300">
                            {quiz.lesson?.titleEn ||
                              quiz.lessonId}
                          </p>

                          {quiz.lesson?.titleUr && (
                            <p
                              className="mt-1 text-xs text-slate-500"
                              dir="rtl"
                            >
                              {quiz.lesson.titleUr}
                            </p>
                          )}
                        </td>

                        {/* Questions */}
                        <td className="px-5 py-5 text-center">
                          <span className="inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-sm font-medium text-slate-300">
                            {quiz._count?.questions ??
                              0}
                          </span>
                        </td>

                        {/* Passing */}
                        <td className="px-5 py-5 text-center">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />

                            {quiz.passingMarks}%
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-5">
                          <div className="flex justify-end gap-2">

                            <button
                              type="button"
                              onClick={() => {
                                window.location.href = `/admin/quiz/${quiz.id}/questions`;
                              }}
                              className="inline-flex items-center rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400"
                            >
                              Questions
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setDeleteId(
                                  quiz.id
                                )
                              }
                              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-400 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" />

                              Delete
                            </button>

                          </div>
                        </td>

                      </tr>
                    )
                  )}

                </tbody>
              </table>
            </div>

          </div>
        )}

      </div>

      {/* ====================================================== */}
      {/* CREATE QUIZ MODAL */}
      {/* ====================================================== */}

      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeCreateModal();
            }
          }}
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">

            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-5">

              <div>
                <h2 className="text-xl font-bold text-white">
                  Create Quiz
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Create a quiz for a lesson.
                </p>
              </div>

              <button
                type="button"
                onClick={closeCreateModal}
                disabled={creating}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>

            </div>

            {/* Modal Form */}
            <form
              onSubmit={handleCreateQuiz}
              className="space-y-6 p-6"
            >

              {/* Error */}
              {createError && (
                <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-300">

                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

                  <div>
                    <p className="font-medium">
                      Unable to create quiz
                    </p>

                    <p className="mt-1 text-sm text-red-300/80">
                      {createError}
                    </p>
                  </div>

                </div>
              )}

              {/* Lesson */}
              <div>
                <label
                  htmlFor="quiz-lesson"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Lesson
                </label>

                <select
                  id="quiz-lesson"
                  value={createForm.lessonId}
                  onChange={(event) =>
                    updateCreateForm(
                      "lessonId",
                      event.target.value
                    )
                  }
                  disabled={
                    creating ||
                    lessonsLoading
                  }
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <option value="">
                    {lessonsLoading
                      ? "Loading lessons..."
                      : "Select a lesson"}
                  </option>

                  {lessons.map(
                    (lesson) => (
                      <option
                        key={lesson.id}
                        value={lesson.id}
                      >
                        {lesson.titleEn}
                        {lesson.titleUr
                          ? ` â€” ${lesson.titleUr}`
                          : ""}
                      </option>
                    )
                  )}
                </select>

                <p className="mt-2 text-xs text-slate-500">
                  Each lesson can have only one quiz.
                </p>
              </div>

              {/* English Title */}
              <div>
                <label
                  htmlFor="quiz-title-en"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Quiz Title â€” English
                </label>

                <input
                  id="quiz-title-en"
                  type="text"
                  value={createForm.titleEn}
                  onChange={(event) =>
                    updateCreateForm(
                      "titleEn",
                      event.target.value
                    )
                  }
                  placeholder="e.g. Numbers Quiz"
                  disabled={creating}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-60"
                />
              </div>

              {/* Urdu Title */}
              <div>
                <label
                  htmlFor="quiz-title-ur"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Quiz Title â€” Urdu
                </label>

                <input
                  id="quiz-title-ur"
                  type="text"
                  dir="rtl"
                  value={createForm.titleUr}
                  onChange={(event) =>
                    updateCreateForm(
                      "titleUr",
                      event.target.value
                    )
                  }
                  placeholder="Ù…Ø«Ù„Ø§Ù‹ Ø§Ø¹Ø¯Ø§Ø¯ Ú©Ø§ Ú©ÙˆØ¦Ø²"
                  disabled={creating}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-right text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-60"
                />
              </div>

              {/* Passing Marks */}
              <div>
                <label
                  htmlFor="quiz-passing-marks"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Passing Marks (%)
                </label>

                <input
                  id="quiz-passing-marks"
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  value={
                    createForm.passingMarks
                  }
                  onChange={(event) =>
                    updateCreateForm(
                      "passingMarks",
                      event.target.value
                    )
                  }
                  disabled={creating}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-60"
                />

                <p className="mt-2 text-xs text-slate-500">
                  Default is 70%. Enter a value from 0 to 100.
                </p>
              </div>

              {/* Form Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeCreateModal}
                  disabled={creating}
                  className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    creating ||
                    lessonsLoading
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {creating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />

                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />

                      Create Quiz
                    </>
                  )}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* ====================================================== */}
      {/* DELETE CONFIRMATION */}
      {/* ====================================================== */}

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">

          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
              <Trash2 className="h-5 w-5 text-red-400" />
            </div>

            <h2 className="text-lg font-semibold text-white">
              Delete quiz?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              This will permanently delete the quiz.
              Make sure the quiz and its related data
              are no longer needed before continuing.
            </p>

            <div className="mt-6 flex justify-end gap-3">

              <button
                type="button"
                onClick={() =>
                  setDeleteId(null)
                }
                disabled={deleting}
                className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() =>
                  void handleDeleteQuiz()
                }
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleting && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}

                Delete Quiz
              </button>

            </div>

          </div>
        </div>
      )}

    </main>
  );
}

