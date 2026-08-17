"use client";

import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Edit3,
  FileQuestion,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

type Quiz = {
  id: string;
  titleEn: string;
  titleUr: string;
  passingPercentage?: number;
  passingMarks?: number;
  lessonId?: string;
  lesson?: {
    id: string;
    titleEn?: string;
    titleUr?: string;
  } | null;
};

type QuizOption = {
  id: string;
  optionEn: string;
  optionUr: string;
  isCorrect: boolean;
  createdAt?: string;
};

type Question = {
  id: string;
  quizId: string;
  type: QuestionType;
  questionEn: string;
  questionUr: string;
  explanationEn?: string | null;
  explanationUr?: string | null;
  order: number;
  options: QuizOption[];
};

type QuestionType =
  | "MULTIPLE_CHOICE"
  | "TRUE_FALSE"
  | "FILL_IN_THE_BLANK"
  | "SHORT_ANSWER"
  | "MATCHING";

type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

type QuestionForm = {
  type: QuestionType;
  questionEn: string;
  questionUr: string;
  explanationEn: string;
  explanationUr: string;
  order: string;
};

type OptionForm = {
  optionEn: string;
  optionUr: string;
  isCorrect: boolean;
};

const QUESTION_TYPES: {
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

const EMPTY_QUESTION_FORM: QuestionForm = {
  type: "MULTIPLE_CHOICE",
  questionEn: "",
  questionUr: "",
  explanationEn: "",
  explanationUr: "",
  order: "1",
};

const EMPTY_OPTION: OptionForm = {
  optionEn: "",
  optionUr: "",
  isCorrect: false,
};

function getQuestionTypeLabel(
  type: QuestionType
) {
  return (
    QUESTION_TYPES.find(
      (item) => item.value === type
    )?.label ?? type
  );
}

function getDefaultOptions(
  type: QuestionType
): OptionForm[] {
  if (type === "TRUE_FALSE") {
    return [
      {
        optionEn: "True",
        optionUr: "درست",
        isCorrect: false,
      },
      {
        optionEn: "False",
        optionUr: "غلط",
        isCorrect: false,
      },
    ];
  }

  if (
    type === "MULTIPLE_CHOICE" ||
    type === "MATCHING"
  ) {
    return [
      { ...EMPTY_OPTION },
      { ...EMPTY_OPTION },
      { ...EMPTY_OPTION },
      { ...EMPTY_OPTION },
    ];
  }

  return [];
}

export default function AdminQuizQuestionsPage() {
  const params = useParams();

  const quizId =
    typeof params?.id === "string"
      ? params.id
      : "";

  const [quiz, setQuiz] =
    useState<Quiz | null>(null);

  const [questions, setQuestions] =
    useState<Question[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [expandedQuestionId, setExpandedQuestionId] =
    useState<string | null>(null);

  const [showQuestionModal, setShowQuestionModal] =
    useState(false);

  const [editingQuestionId, setEditingQuestionId] =
    useState<string | null>(null);

  const [questionForm, setQuestionForm] =
    useState<QuestionForm>(
      EMPTY_QUESTION_FORM
    );

  const [options, setOptions] =
    useState<OptionForm[]>([]);

  const [formError, setFormError] =
    useState("");

  const [saving, setSaving] =
    useState(false);

  const [deleteId, setDeleteId] =
    useState<string | null>(null);

  const [deleting, setDeleting] =
    useState(false);

  /*
   * ============================================================
   * LOAD QUIZ + QUESTIONS
   * ============================================================
   */

  useEffect(() => {
    let cancelled = false;

    async function loadPage() {
      if (!quizId) {
        setError("Quiz ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const [quizResponse, questionsResponse] =
          await Promise.all([
            fetch(
              `/api/admin/quiz/${quizId}`,
              {
                method: "GET",
                cache: "no-store",
              }
            ),
            fetch(
              `/api/admin/quiz/${quizId}/questions`,
              {
                method: "GET",
                cache: "no-store",
              }
            ),
          ]);

        const quizResult: ApiResponse<Quiz> =
          await quizResponse.json();

        const questionsResult: ApiResponse<
          Question[]
        > = await questionsResponse.json();

        if (
          !quizResponse.ok ||
          !quizResult.success
        ) {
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

        if (cancelled) {
          return;
        }

        setQuiz(
          quizResult.data ?? null
        );

        const questionData =
          Array.isArray(
            questionsResult.data
          )
            ? questionsResult.data
            : [];

        setQuestions(questionData);
        setError("");
        setLoading(false);
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Admin quiz questions load error:",
          err
        );

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load quiz questions."
        );

        setLoading(false);
      }
    }

    void loadPage();

    return () => {
      cancelled = true;
    };
  }, [quizId]);

  /*
   * ============================================================
   * REFRESH
   * ============================================================
   */

  async function refreshQuestions() {
    if (!quizId || refreshing) {
      return;
    }

    setRefreshing(true);
    setError("");

    try {
      const [
        quizResponse,
        questionsResponse,
      ] = await Promise.all([
        fetch(
          `/api/admin/quiz/${quizId}`,
          {
            method: "GET",
            cache: "no-store",
          }
        ),
        fetch(
          `/api/admin/quiz/${quizId}/questions`,
          {
            method: "GET",
            cache: "no-store",
          }
        ),
      ]);

      const quizResult: ApiResponse<Quiz> =
        await quizResponse.json();

      const questionsResult: ApiResponse<
        Question[]
      > = await questionsResponse.json();

      if (
        !quizResponse.ok ||
        !quizResult.success
      ) {
        throw new Error(
          quizResult.error ||
          "Failed to refresh quiz."
        );
      }

      if (
        !questionsResponse.ok ||
        !questionsResult.success
      ) {
        throw new Error(
          questionsResult.error ||
          "Failed to refresh questions."
        );
      }

      setQuiz(
        quizResult.data ?? null
      );

      setQuestions(
        Array.isArray(
          questionsResult.data
        )
          ? questionsResult.data
          : []
      );
    } catch (err) {
      console.error(
        "Admin quiz questions refresh error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to refresh questions."
      );
    } finally {
      setRefreshing(false);
    }
  }

  /*
   * ============================================================
   * SEARCH
   * ============================================================
   */

  const filteredQuestions = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    const sorted = [...questions].sort(
      (a, b) => a.order - b.order
    );

    if (!query) {
      return sorted;
    }

    return sorted.filter((question) => {
      const questionEn =
        question.questionEn
          ?.toLowerCase() ?? "";

      const questionUr =
        question.questionUr
          ?.toLowerCase() ?? "";

      const type =
        getQuestionTypeLabel(
          question.type
        ).toLowerCase();

      return (
        questionEn.includes(query) ||
        questionUr.includes(query) ||
        type.includes(query)
      );
    });
  }, [questions, search]);

  /*
   * ============================================================
   * MODAL HELPERS
   * ============================================================
   */

  function openCreateQuestion() {
    const nextOrder =
      questions.length === 0
        ? 1
        : Math.max(
          ...questions.map(
            (question) =>
              question.order
          )
        ) + 1;

    const initialType =
      "MULTIPLE_CHOICE";

    setEditingQuestionId(null);

    setQuestionForm({
      ...EMPTY_QUESTION_FORM,
      type: initialType,
      order: String(nextOrder),
    });

    setOptions(
      getDefaultOptions(initialType)
    );

    setFormError("");
    setShowQuestionModal(true);
  }

  function openEditQuestion(
    question: Question
  ) {
    setEditingQuestionId(question.id);

    setQuestionForm({
      type: question.type,
      questionEn:
        question.questionEn ?? "",
      questionUr:
        question.questionUr ?? "",
      explanationEn:
        question.explanationEn ?? "",
      explanationUr:
        question.explanationUr ?? "",
      order: String(question.order),
    });

    setOptions(
      question.options.map(
        (option) => ({
          optionEn:
            option.optionEn ?? "",
          optionUr:
            option.optionUr ?? "",
          isCorrect:
            Boolean(
              option.isCorrect
            ),
        })
      )
    );

    setFormError("");
    setShowQuestionModal(true);
  }

  function closeQuestionModal() {
    if (saving) {
      return;
    }

    setShowQuestionModal(false);
    setEditingQuestionId(null);
    setQuestionForm(
      EMPTY_QUESTION_FORM
    );
    setOptions([]);
    setFormError("");
  }

  /*
   * ============================================================
   * QUESTION FORM
   * ============================================================
   */

  function updateQuestionField(
    field: keyof QuestionForm,
    value: string
  ) {
    setQuestionForm(
      (current) => ({
        ...current,
        [field]: value,
      })
    );

    if (formError) {
      setFormError("");
    }
  }

  function changeQuestionType(
    type: QuestionType
  ) {
    setQuestionForm(
      (current) => ({
        ...current,
        type,
      })
    );

    /*
     * Only replace options automatically
     * when creating a new question.
     *
     * During editing, existing options
     * should not be destroyed.
     */
    if (!editingQuestionId) {
      setOptions(
        getDefaultOptions(type)
      );
    }

    if (formError) {
      setFormError("");
    }
  }

  /*
   * ============================================================
   * OPTIONS
   * ============================================================
   */

  function addOption() {
    setOptions((current) => [
      ...current,
      { ...EMPTY_OPTION },
    ]);
  }

  function removeOption(index: number) {
    setOptions((current) =>
      current.filter(
        (_, optionIndex) =>
          optionIndex !== index
      )
    );
  }

  function updateOption(
    index: number,
    field: keyof OptionForm,
    value: string | boolean
  ) {
    setOptions((current) =>
      current.map(
        (option, optionIndex) => {
          if (
            optionIndex !== index
          ) {
            return option;
          }

          return {
            ...option,
            [field]: value,
          };
        }
      )
    );
  }

  function setCorrectOption(
    index: number
  ) {
    /*
     * Multiple-choice and True/False:
     * only one correct option.
     *
     * Matching:
     * allows multiple correct pairs.
     */
    if (
      questionForm.type ===
      "MATCHING"
    ) {
      setOptions((current) =>
        current.map(
          (option, optionIndex) =>
            optionIndex === index
              ? {
                ...option,
                isCorrect:
                  !option.isCorrect,
              }
              : option
        )
      );

      return;
    }

    setOptions((current) =>
      current.map(
        (option, optionIndex) => ({
          ...option,
          isCorrect:
            optionIndex === index,
        })
      )
    );
  }

  /*
   * ============================================================
   * VALIDATION
   * ============================================================
   */

  function validateQuestionForm() {
    const questionEn =
      questionForm.questionEn.trim();

    const questionUr =
      questionForm.questionUr.trim();

    const order = Number(
      questionForm.order
    );

    if (!questionEn) {
      return "English question is required.";
    }

    if (!questionUr) {
      return "Urdu question is required.";
    }

    if (
      !Number.isInteger(order) ||
      order < 1
    ) {
      return "Question order must be a positive integer.";
    }

    /*
     * Fill-in-the-blank and short-answer
     * do not require options.
     */
    const needsOptions =
      questionForm.type ===
      "MULTIPLE_CHOICE" ||
      questionForm.type ===
      "TRUE_FALSE" ||
      questionForm.type ===
      "MATCHING";

    if (!needsOptions) {
      return null;
    }

    if (options.length === 0) {
      return "At least one option is required.";
    }

    const hasEmptyOption =
      options.some(
        (option) =>
          !option.optionEn.trim() ||
          !option.optionUr.trim()
      );

    if (hasEmptyOption) {
      return "Every option needs both English and Urdu text.";
    }

    const hasCorrectOption =
      options.some(
        (option) =>
          option.isCorrect
      );

    if (!hasCorrectOption) {
      return "Please select at least one correct option.";
    }

    if (
      questionForm.type ===
      "MULTIPLE_CHOICE" ||
      questionForm.type ===
      "TRUE_FALSE"
    ) {
      const correctCount =
        options.filter(
          (option) =>
            option.isCorrect
        ).length;

      if (correctCount !== 1) {
        return "This question type must have exactly one correct option.";
      }
    }

    return null;
  }

  /*
   * ============================================================
   * SAVE QUESTION
   * ============================================================
   */

  async function handleSaveQuestion(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!quizId || saving) {
      return;
    }

    const validationError =
      validateQuestionForm();

    if (validationError) {
      setFormError(
        validationError
      );
      return;
    }

    setSaving(true);
    setFormError("");
    setError("");

    const payload = {
      type: questionForm.type,
      questionEn:
        questionForm.questionEn.trim(),
      questionUr:
        questionForm.questionUr.trim(),
      explanationEn:
        questionForm.explanationEn.trim() ||
        null,
      explanationUr:
        questionForm.explanationUr.trim() ||
        null,
      order: Number(
        questionForm.order
      ),
      options:
        questionForm.type ===
          "MULTIPLE_CHOICE" ||
          questionForm.type ===
          "TRUE_FALSE" ||
          questionForm.type ===
          "MATCHING"
          ? options.map(
            (option) => ({
              optionEn:
                option.optionEn.trim(),
              optionUr:
                option.optionUr.trim(),
              isCorrect:
                option.isCorrect,
            })
          )
          : [],
    };

    try {
      const url = editingQuestionId
        ? `/api/admin/quiz/${quizId}/questions/${editingQuestionId}`
        : `/api/admin/quiz/${quizId}/questions`;

      const response = await fetch(
        url,
        {
          method:
            editingQuestionId
              ? "PUT"
              : "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            payload
          ),
        }
      );

      const result: ApiResponse<Question> =
        await response.json();

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.error ||
          "Failed to save question."
        );
      }

      if (!result.data) {
        throw new Error(
          "Question was saved but no question data was returned."
        );
      }

      if (editingQuestionId) {
        setQuestions(
          (current) =>
            current.map(
              (question) =>
                question.id ===
                  editingQuestionId
                  ? result.data!
                  : question
            )
        );
      } else {
        setQuestions(
          (current) => [
            ...current,
            result.data!,
          ]
        );
      }

      closeQuestionModal();
    } catch (err) {
      console.error(
        "Admin question save error:",
        err
      );

      setFormError(
        err instanceof Error
          ? err.message
          : "Failed to save question."
      );
    } finally {
      setSaving(false);
    }
  }

  /*
   * ============================================================
   * DELETE QUESTION
   * ============================================================
   */

  async function handleDeleteQuestion() {
    if (
      !quizId ||
      !deleteId ||
      deleting
    ) {
      return;
    }

    setDeleting(true);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/quiz/${quizId}/questions/${deleteId}`,
        {
          method: "DELETE",
        }
      );

      const result: ApiResponse<unknown> =
        await response.json();

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.error ||
          "Failed to delete question."
        );
      }

      setQuestions(
        (current) =>
          current.filter(
            (question) =>
              question.id !==
              deleteId
          )
      );

      if (
        expandedQuestionId ===
        deleteId
      ) {
        setExpandedQuestionId(
          null
        );
      }

      setDeleteId(null);
    } catch (err) {
      console.error(
        "Admin question delete error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Failed to delete question."
      );
    } finally {
      setDeleting(false);
    }
  }

  /*
   * ============================================================
   * LOADING
   * ============================================================
   */

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4">
          <div className="flex flex-col items-center gap-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />

            <p className="text-sm">
              Loading quiz questions...
            </p>
          </div>
        </div>
      </main>
    );
  }

  /*
   * ============================================================
   * MAIN UI
   * ============================================================
   */

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* ================================================== */}
        {/* HEADER */}
        {/* ================================================== */}

        <div className="mb-8">

          <Link
            href="/admin/quiz"
            className="mb-5 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />

            Back to Quizzes
          </Link>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <div>
              <div className="mb-3 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 ring-1 ring-emerald-400/20">
                  <FileQuestion className="h-5 w-5 text-emerald-400" />
                </div>

                <div>
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Question Management
                  </h1>

                  <p className="mt-1 text-sm text-slate-400">
                    Manage questions and answer options.
                  </p>
                </div>

              </div>

              {quiz && (
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">

                  <p className="font-semibold text-white">
                    {quiz.titleEn}
                  </p>

                  <p
                    className="mt-1 text-sm text-slate-400"
                    dir="rtl"
                  >
                    {quiz.titleUr}
                  </p>

                  {quiz.lesson && (
                    <p className="mt-2 text-xs text-slate-500">
                      Lesson:{" "}
                      {quiz.lesson.titleEn ||
                        quiz.lesson.id}
                    </p>
                  )}

                </div>
              )}
            </div>

            <div className="flex items-center gap-2">

              <button
                type="button"
                onClick={() => {
                  void refreshQuestions();
                }}
                disabled={refreshing}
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
                onClick={
                  openCreateQuestion
                }
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <Plus className="h-4 w-4" />

                Add Question
              </button>

            </div>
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
              onClick={() =>
                setError("")
              }
              className="rounded-lg p-1 text-red-300 hover:bg-red-500/10"
              aria-label="Dismiss error"
            >
              <X className="h-4 w-4" />
            </button>

          </div>
        )}

        {/* ================================================== */}
        {/* STATS */}
        {/* ================================================== */}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">
              Total Questions
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {questions.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">
              Total Options
            </p>

            <p className="mt-2 text-3xl font-bold text-white">
              {questions.reduce(
                (total, question) =>
                  total +
                  question.options.length,
                0
              )}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">
              Passing
            </p>

            <p className="mt-2 text-3xl font-bold text-emerald-400">
              {quiz?.passingPercentage ??
                quiz?.passingMarks ??
                0}
              %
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
              placeholder="Search questions..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10"
            />

          </div>

          <p className="text-sm text-slate-500">
            {filteredQuestions.length} result
            {filteredQuestions.length ===
              1
              ? ""
              : "s"}
          </p>

        </div>

        {/* ================================================== */}
        {/* QUESTIONS */}
        {/* ================================================== */}

        {filteredQuestions.length ===
          0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-6 text-center">

            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800">
              <FileQuestion className="h-6 w-6 text-slate-500" />
            </div>

            <h2 className="text-lg font-semibold text-white">
              {search
                ? "No questions found"
                : "No questions yet"}
            </h2>

            <p className="mt-2 max-w-md text-sm text-slate-500">
              {search
                ? "Try a different search term."
                : "Add the first question to this quiz."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={
                  openCreateQuestion
                }
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <Plus className="h-4 w-4" />

                Add First Question
              </button>
            )}

          </div>
        ) : (
          <div className="space-y-4">

            {filteredQuestions.map(
              (question, index) => {
                const isExpanded =
                  expandedQuestionId ===
                  question.id;

                return (
                  <div
                    key={question.id}
                    className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70"
                  >

                    {/* Question Header */}
                    <div className="flex flex-col gap-4 p-5 lg:flex-row lg:items-start lg:justify-between">

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedQuestionId(
                            isExpanded
                              ? null
                              : question.id
                          )
                        }
                        className="flex min-w-0 flex-1 items-start gap-4 text-left"
                      >

                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-sm font-bold text-emerald-400 ring-1 ring-emerald-400/20">
                          {question.order ||
                            index + 1}
                        </div>

                        <div className="min-w-0 flex-1">

                          <div className="mb-2 flex flex-wrap items-center gap-2">

                            <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300">
                              {getQuestionTypeLabel(
                                question.type
                              )}
                            </span>

                            <span className="rounded-full bg-slate-800 px-2.5 py-1 text-xs text-slate-400">
                              {
                                question
                                  .options
                                  .length
                              }{" "}
                              option
                              {question
                                .options
                                .length ===
                                1
                                ? ""
                                : "s"}
                            </span>

                          </div>

                          <p className="font-semibold leading-6 text-white">
                            {question.questionEn}
                          </p>

                          <p
                            className="mt-2 text-sm leading-6 text-slate-400"
                            dir="rtl"
                          >
                            {question.questionUr}
                          </p>

                        </div>

                        <div className="shrink-0 pt-1 text-slate-500">
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5" />
                          ) : (
                            <ChevronDown className="h-5 w-5" />
                          )}
                        </div>

                      </button>

                      {/* Actions */}
                      <div className="flex shrink-0 items-center gap-2 lg:pt-1">

                        <button
                          type="button"
                          onClick={() =>
                            openEditQuestion(
                              question
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400"
                        >
                          <Edit3 className="h-4 w-4" />

                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setDeleteId(
                              question.id
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-400 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />

                          Delete
                        </button>

                      </div>

                    </div>

                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="border-t border-slate-800 bg-slate-950/40 p-5">

                        {/* Options */}
                        {question.options.length >
                          0 ? (
                          <div>
                            <h3 className="mb-3 text-sm font-semibold text-slate-300">
                              Answer Options
                            </h3>

                            <div className="space-y-3">

                              {question.options.map(
                                (
                                  option,
                                  optionIndex
                                ) => (
                                  <div
                                    key={
                                      option.id
                                    }
                                    className={`rounded-xl border p-4 ${option.isCorrect
                                      ? "border-emerald-500/30 bg-emerald-500/5"
                                      : "border-slate-800 bg-slate-900/50"
                                      }`}
                                  >

                                    <div className="flex items-start gap-3">

                                      <div
                                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${option.isCorrect
                                          ? "bg-emerald-500 text-slate-950"
                                          : "bg-slate-800 text-slate-400"
                                          }`}
                                      >
                                        {String.fromCharCode(
                                          65 +
                                          optionIndex
                                        )}
                                      </div>

                                      <div className="min-w-0 flex-1">

                                        <div className="flex flex-wrap items-center gap-2">
                                          <p className="font-medium text-white">
                                            {
                                              option.optionEn
                                            }
                                          </p>

                                          {option.isCorrect && (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-400">
                                              <CheckCircle2 className="h-3 w-3" />

                                              Correct
                                            </span>
                                          )}
                                        </div>

                                        <p
                                          className="mt-1 text-sm text-slate-400"
                                          dir="rtl"
                                        >
                                          {
                                            option.optionUr
                                          }
                                        </p>

                                      </div>

                                    </div>

                                  </div>
                                )
                              )}

                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-slate-500">
                            This question does not use answer options.
                          </p>
                        )}

                        {/* Explanations */}
                        {(question.explanationEn ||
                          question.explanationUr) && (
                            <div className="mt-5 grid gap-4 md:grid-cols-2">

                              {question.explanationEn && (
                                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Explanation — English
                                  </p>

                                  <p className="text-sm leading-6 text-slate-300">
                                    {
                                      question.explanationEn
                                    }
                                  </p>
                                </div>
                              )}

                              {question.explanationUr && (
                                <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Explanation — Urdu
                                  </p>

                                  <p
                                    className="text-sm leading-6 text-slate-300"
                                    dir="rtl"
                                  >
                                    {
                                      question.explanationUr
                                    }
                                  </p>
                                </div>
                              )}

                            </div>
                          )}

                      </div>
                    )}

                  </div>
                );
              }
            )}

          </div>
        )}

      </div>

      {/* ====================================================== */}
      {/* QUESTION MODAL */}
      {/* ====================================================== */}

      {showQuestionModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeQuestionModal();
            }
          }}
        >

          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">

            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-900 px-6 py-5">

              <div>
                <h2 className="text-xl font-bold text-white">
                  {editingQuestionId
                    ? "Edit Question"
                    : "Add Question"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Create bilingual quiz content with answer options.
                </p>
              </div>

              <button
                type="button"
                onClick={
                  closeQuestionModal
                }
                disabled={saving}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>

            </div>

            {/* Form */}
            <form
              onSubmit={
                handleSaveQuestion
              }
              className="space-y-6 p-6"
            >

              {/* Form Error */}
              {formError && (
                <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-300">

                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

                  <div>
                    <p className="font-medium">
                      Unable to save question
                    </p>

                    <p className="mt-1 text-sm text-red-300/80">
                      {formError}
                    </p>
                  </div>

                </div>
              )}

              {/* Type + Order */}
              <div className="grid gap-5 md:grid-cols-[1fr_160px]">

                <div>
                  <label
                    htmlFor="question-type"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Question Type
                  </label>

                  <select
                    id="question-type"
                    value={
                      questionForm.type
                    }
                    onChange={(event) =>
                      changeQuestionType(
                        event.target
                          .value as QuestionType
                      )
                    }
                    disabled={saving}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-60"
                  >
                    {QUESTION_TYPES.map(
                      (type) => (
                        <option
                          key={
                            type.value
                          }
                          value={
                            type.value
                          }
                        >
                          {type.label}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="question-order"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Order
                  </label>

                  <input
                    id="question-order"
                    type="number"
                    min={1}
                    step={1}
                    value={
                      questionForm.order
                    }
                    onChange={(event) =>
                      updateQuestionField(
                        "order",
                        event.target
                          .value
                      )
                    }
                    disabled={saving}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-60"
                  />
                </div>

              </div>

              {/* English Question */}
              <div>
                <label
                  htmlFor="question-en"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Question — English
                </label>

                <textarea
                  id="question-en"
                  rows={3}
                  value={
                    questionForm.questionEn
                  }
                  onChange={(event) =>
                    updateQuestionField(
                      "questionEn",
                      event.target.value
                    )
                  }
                  placeholder="Enter the question in English..."
                  disabled={saving}
                  className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-600 transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-60"
                />
              </div>

              {/* Urdu Question */}
              <div>
                <label
                  htmlFor="question-ur"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Question — Urdu
                </label>

                <textarea
                  id="question-ur"
                  rows={3}
                  dir="rtl"
                  value={
                    questionForm.questionUr
                  }
                  onChange={(event) =>
                    updateQuestionField(
                      "questionUr",
                      event.target.value
                    )
                  }
                  placeholder="سوال اردو میں لکھیں..."
                  disabled={saving}
                  className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-right text-sm leading-6 text-white outline-none placeholder:text-slate-600 transition focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-60"
                />
              </div>

              {/* Options */}
              {(questionForm.type ===
                "MULTIPLE_CHOICE" ||
                questionForm.type ===
                "TRUE_FALSE" ||
                questionForm.type ===
                "MATCHING") && (
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">

                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                      <div>
                        <h3 className="font-semibold text-white">
                          Answer Options
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          Select the correct answer.
                        </p>
                      </div>

                      {questionForm.type !==
                        "TRUE_FALSE" && (
                          <button
                            type="button"
                            onClick={
                              addOption
                            }
                            disabled={saving}
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <Plus className="h-4 w-4" />

                            Add Option
                          </button>
                        )}

                    </div>

                    <div className="space-y-4">

                      {options.map(
                        (
                          option,
                          index
                        ) => (
                          <div
                            key={`option-${index}`}
                            className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
                          >

                            <div className="mb-4 flex items-center justify-between">

                              <div className="flex items-center gap-2">

                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-xs font-bold text-slate-400">
                                  {String.fromCharCode(
                                    65 +
                                    index
                                  )}
                                </span>

                                <span className="text-sm font-medium text-slate-300">
                                  Option{" "}
                                  {index +
                                    1}
                                </span>

                              </div>

                              {questionForm.type !==
                                "TRUE_FALSE" &&
                                options.length >
                                1 && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      removeOption(
                                        index
                                      )
                                    }
                                    disabled={
                                      saving
                                    }
                                    className="rounded-lg p-2 text-slate-500 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                                    aria-label={`Remove option ${index +
                                      1
                                      }`}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                )}

                            </div>

                            <div className="grid gap-4 md:grid-cols-2">

                              <div>
                                <label
                                  htmlFor={`option-en-${index}`}
                                  className="mb-2 block text-xs font-medium text-slate-400"
                                >
                                  English
                                </label>

                                <input
                                  id={`option-en-${index}`}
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
                                      event
                                        .target
                                        .value
                                    )
                                  }
                                  placeholder="Option text..."
                                  disabled={
                                    saving
                                  }
                                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500/50"
                                />
                              </div>

                              <div>
                                <label
                                  htmlFor={`option-ur-${index}`}
                                  className="mb-2 block text-xs font-medium text-slate-400"
                                >
                                  Urdu
                                </label>

                                <input
                                  id={`option-ur-${index}`}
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
                                      event
                                        .target
                                        .value
                                    )
                                  }
                                  placeholder="اختیار..."
                                  disabled={
                                    saving
                                  }
                                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-right text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-500/50"
                                />
                              </div>

                            </div>

                            <label className="mt-4 flex cursor-pointer items-center gap-3">

                              <input
                                type="checkbox"
                                checked={
                                  option.isCorrect
                                }
                                onChange={() =>
                                  setCorrectOption(
                                    index
                                  )
                                }
                                disabled={
                                  saving
                                }
                                className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-emerald-500 focus:ring-emerald-500/30"
                              />

                              <span className="text-sm text-slate-300">
                                Correct answer
                              </span>

                              {option.isCorrect && (
                                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                              )}

                            </label>

                          </div>
                        )
                      )}

                    </div>

                  </div>
                )}

              {/* Explanation */}
              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label
                    htmlFor="explanation-en"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Explanation — English
                    <span className="ml-2 text-xs font-normal text-slate-500">
                      Optional
                    </span>
                  </label>

                  <textarea
                    id="explanation-en"
                    rows={4}
                    value={
                      questionForm.explanationEn
                    }
                    onChange={(event) =>
                      updateQuestionField(
                        "explanationEn",
                        event.target
                          .value
                      )
                    }
                    placeholder="Explain why the answer is correct..."
                    disabled={saving}
                    className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-600 focus:border-emerald-500/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="explanation-ur"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Explanation — Urdu
                    <span className="ml-2 text-xs font-normal text-slate-500">
                      Optional
                    </span>
                  </label>

                  <textarea
                    id="explanation-ur"
                    rows={4}
                    dir="rtl"
                    value={
                      questionForm.explanationUr
                    }
                    onChange={(event) =>
                      updateQuestionField(
                        "explanationUr",
                        event.target
                          .value
                      )
                    }
                    placeholder="درست جواب کی وضاحت لکھیں..."
                    disabled={saving}
                    className="w-full resize-y rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-right text-sm leading-6 text-white outline-none placeholder:text-slate-600 focus:border-emerald-500/50"
                  />
                </div>

              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={
                    closeQuestionModal
                  }
                  disabled={saving}
                  className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />

                      Saving...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />

                      {editingQuestionId
                        ? "Update Question"
                        : "Create Question"}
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
              Delete question?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              This will permanently delete the
              question and its associated options.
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
                  void handleDeleteQuestion()
                }
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleting && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}

                Delete Question
              </button>

            </div>

          </div>
        </div>
      )}

    </main>
  );
}