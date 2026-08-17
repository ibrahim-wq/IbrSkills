"use client";

import { useEffect, useState } from "react";

type Lesson = {
  id: string;
  unitId: string;
  slug: string;
  order: number;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;
  estimatedMinutes: number;
  xpReward: number;
  isPublished: boolean;

  unit: {
    id: string;
    slug: string;
    titleEn: string;
    titleUr: string;

    level: {
      id: string;
      slug: string;
      titleEn: string;
      titleUr: string;

      subject: {
        id: string;
        nameEn: string;
        nameUr: string;
      };
    };
  };

  _count: {
    contentBlocks: number;
    progress: number;
    notes: number;
    annotations: number;
  };
};

type Unit = {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;

  level: {
    id: string;
    slug: string;
    titleEn: string;
    titleUr: string;

    subject: {
      id: string;
      nameEn: string;
      nameUr: string;
    };
  };
};

type FormData = {
  unitId: string;
  order: string;
  titleEn: string;
  titleUr: string;
  slug: string;
  descriptionEn: string;
  descriptionUr: string;
  estimatedMinutes: string;
  xpReward: string;
  isPublished: boolean;
};

const initialForm: FormData = {
  unitId: "",
  order: "1",
  titleEn: "",
  titleUr: "",
  slug: "",
  descriptionEn: "",
  descriptionUr: "",
  estimatedMinutes: "15",
  xpReward: "50",
  isPublished: true,
};

export default function AdminLessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [units, setUnits] = useState<Unit[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] =
    useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [editingLessonId, setEditingLessonId] =
    useState<string | null>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] =
    useState<FormData>(initialForm);

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [
        lessonsResponse,
        unitsResponse,
      ] = await Promise.all([
        fetch("/api/lessons"),
        fetch("/api/units"),
      ]);

      const lessonsData =
        await lessonsResponse.json();

      const unitsData =
        await unitsResponse.json();

      if (!lessonsResponse.ok) {
        throw new Error(
          lessonsData.message ??
          "Failed to load lessons."
        );
      }

      if (!unitsResponse.ok) {
        throw new Error(
          unitsData.message ??
          "Failed to load units."
        );
      }

      setLessons(
        lessonsData.data ?? []
      );

      setUnits(
        unitsData.data ?? unitsData ?? []
      );
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to load data."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function updateField(
    field: keyof FormData,
    value: string | boolean
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function createSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function handleEnglishTitleChange(
    value: string
  ) {
    setForm((current) => ({
      ...current,
      titleEn: value,
      slug:
        current.slug === "" ||
          current.slug ===
          createSlug(current.titleEn)
          ? createSlug(value)
          : current.slug,
    }));
  }

  function openCreateModal() {
    setError("");
    setSuccess("");
    setEditingLessonId(null);
    setForm(initialForm);
    setShowModal(true);
  }

  function openEditModal(
    lesson: Lesson
  ) {
    setError("");
    setSuccess("");

    setEditingLessonId(
      lesson.id
    );

    setForm({
      unitId: lesson.unitId,
      order: String(lesson.order),
      titleEn: lesson.titleEn,
      titleUr: lesson.titleUr,
      slug: lesson.slug,
      descriptionEn:
        lesson.descriptionEn ?? "",
      descriptionUr:
        lesson.descriptionUr ?? "",
      estimatedMinutes: String(
        lesson.estimatedMinutes
      ),
      xpReward: String(
        lesson.xpReward
      ),
      isPublished:
        lesson.isPublished,
    });

    setShowModal(true);
  }

  function closeModal() {
    if (saving) {
      return;
    }

    setShowModal(false);
    setEditingLessonId(null);
    setForm(initialForm);
  }

  async function saveLesson(
    event: React.FormEvent
  ) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (!form.unitId) {
        throw new Error(
          "Please select a unit."
        );
      }

      if (!form.titleEn.trim()) {
        throw new Error(
          "English title is required."
        );
      }

      if (!form.titleUr.trim()) {
        throw new Error(
          "Urdu title is required."
        );
      }

      if (!form.slug.trim()) {
        throw new Error(
          "Slug is required."
        );
      }

      const isEditing =
        Boolean(editingLessonId);

      const url = isEditing
        ? `/api/lessons/${editingLessonId}`
        : "/api/lessons";

      const response = await fetch(
        url,
        {
          method: isEditing
            ? "PATCH"
            : "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            unitId: form.unitId,
            order: Number(form.order),
            titleEn:
              form.titleEn.trim(),
            titleUr:
              form.titleUr.trim(),
            slug:
              form.slug.trim(),
            descriptionEn:
              form.descriptionEn.trim() ||
              null,
            descriptionUr:
              form.descriptionUr.trim() ||
              null,
            estimatedMinutes:
              Number(
                form.estimatedMinutes
              ),
            xpReward:
              Number(form.xpReward),
            isPublished:
              form.isPublished,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ??
          (isEditing
            ? "Failed to update lesson."
            : "Failed to create lesson.")
        );
      }

      setSuccess(
        isEditing
          ? "Lesson updated successfully."
          : "Lesson created successfully."
      );

      setShowModal(false);
      setEditingLessonId(null);
      setForm(initialForm);

      await loadData();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to save lesson."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteLesson(
    lesson: Lesson
  ) {
    const confirmed =
      window.confirm(
        `Delete "${lesson.titleEn}"?\n\nThis action cannot be undone.`
      );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(lesson.id);
      setError("");
      setSuccess("");

      const response =
        await fetch(
          `/api/lessons/${lesson.id}`,
          {
            method: "DELETE",
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ??
          "Failed to delete lesson."
        );
      }

      setSuccess(
        "Lesson deleted successfully."
      );

      await loadData();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to delete lesson."
      );
    } finally {
      setDeletingId(null);
    }
  }

  async function togglePublished(
    lesson: Lesson
  ) {
    try {
      setError("");
      setSuccess("");

      const response =
        await fetch(
          `/api/lessons/${lesson.id}`,
          {
            method: "PATCH",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              isPublished:
                !lesson.isPublished,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ??
          "Failed to update publication status."
        );
      }

      setSuccess(
        lesson.isPublished
          ? "Lesson unpublished."
          : "Lesson published."
      );

      await loadData();
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to update publication status."
      );
    }
  }

  function manageContent(
    lessonId: string
  ) {
    window.location.href =
      `/admin/lessons/${lessonId}/content`;
  }

  return (
    <main className="min-h-screen bg-[#020617] p-6 text-white">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              Lessons
            </h1>

            <p className="mt-1 text-slate-400">
              Manage lessons inside learning units.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700"
          >
            + New Lesson
          </button>
        </div>

        {/* MESSAGES */}

        {error && (
          <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-green-300">
            {success}
          </div>
        )}

        {/* STATS */}

        <div className="mb-6 grid gap-4 md:grid-cols-3">

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">
              Total Lessons
            </p>

            <p className="mt-2 text-3xl font-bold">
              {lessons.length}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">
              Published
            </p>

            <p className="mt-2 text-3xl font-bold text-green-400">
              {
                lessons.filter(
                  (lesson) =>
                    lesson.isPublished
                ).length
              }
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">
              Drafts
            </p>

            <p className="mt-2 text-3xl font-bold text-yellow-400">
              {
                lessons.filter(
                  (lesson) =>
                    !lesson.isPublished
                ).length
              }
            </p>
          </div>

        </div>

        {/* LESSON LIST */}

        {loading ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
            Loading lessons...
          </div>
        ) : lessons.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center">
            <h2 className="text-xl font-semibold">
              No lessons found
            </h2>

            <p className="mt-2 text-slate-400">
              Create your first lesson.
            </p>
          </div>
        ) : (
          <div className="space-y-4">

            {lessons.map(
              (lesson) => (
                <div
                  key={lesson.id}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-6"
                >

                  <div className="flex flex-col gap-5">

                    {/* TOP */}

                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

                      <div className="min-w-0">

                        <div className="mb-3 flex flex-wrap items-center gap-2">

                          <span className="rounded-md bg-blue-500/10 px-2 py-1 text-xs font-semibold text-blue-400">
                            #{lesson.order}
                          </span>

                          <span className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300">
                            {lesson.slug}
                          </span>

                          {lesson.isPublished ? (
                            <span className="rounded-md bg-green-500 px-2 py-1 text-xs font-semibold text-white">
                              Published
                            </span>
                          ) : (
                            <span className="rounded-md bg-yellow-500 px-2 py-1 text-xs font-semibold text-black">
                              Draft
                            </span>
                          )}

                        </div>

                        <h2 className="text-xl font-bold">
                          {lesson.titleEn}
                        </h2>

                        <p
                          dir="rtl"
                          className="mt-1 text-slate-300"
                        >
                          {lesson.titleUr}
                        </p>

                        {lesson.descriptionEn && (
                          <p className="mt-3 text-sm text-slate-400">
                            {
                              lesson.descriptionEn
                            }
                          </p>
                        )}

                        <div className="mt-4 flex flex-wrap gap-2 text-xs">

                          <span className="rounded-md bg-slate-800 px-3 py-2 text-slate-300">
                            Subject:{" "}
                            <strong>
                              {
                                lesson
                                  .unit
                                  .level
                                  .subject
                                  .nameEn
                              }
                            </strong>
                          </span>

                          <span className="rounded-md bg-slate-800 px-3 py-2 text-slate-300">
                            Level:{" "}
                            <strong>
                              {
                                lesson
                                  .unit
                                  .level
                                  .titleEn
                              }
                            </strong>
                          </span>

                          <span className="rounded-md bg-slate-800 px-3 py-2 text-slate-300">
                            Unit:{" "}
                            <strong>
                              {
                                lesson
                                  .unit
                                  .titleEn
                              }
                            </strong>
                          </span>

                        </div>

                      </div>

                      {/* STATS */}

                      <div className="grid min-w-[280px] grid-cols-2 gap-3">

                        <div className="rounded-lg bg-slate-800 p-3">
                          <p className="text-xs text-slate-400">
                            Time
                          </p>

                          <p className="mt-1 font-semibold">
                            {
                              lesson.estimatedMinutes
                            }{" "}
                            min
                          </p>
                        </div>

                        <div className="rounded-lg bg-slate-800 p-3">
                          <p className="text-xs text-slate-400">
                            XP
                          </p>

                          <p className="mt-1 font-semibold">
                            {lesson.xpReward}
                          </p>
                        </div>

                        <div className="rounded-lg bg-slate-800 p-3">
                          <p className="text-xs text-slate-400">
                            Content
                          </p>

                          <p className="mt-1 font-semibold">
                            {
                              lesson
                                ._count
                                .contentBlocks
                            }
                          </p>
                        </div>

                        <div className="rounded-lg bg-slate-800 p-3">
                          <p className="text-xs text-slate-400">
                            Students
                          </p>

                          <p className="mt-1 font-semibold">
                            {
                              lesson
                                ._count
                                .progress
                            }
                          </p>
                        </div>

                      </div>

                    </div>

                    {/* ACTIONS */}

                    <div className="flex flex-wrap gap-2 border-t border-slate-800 pt-4">

                      <button
                        type="button"
                        onClick={() =>
                          openEditModal(
                            lesson
                          )
                        }
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-700"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          togglePublished(
                            lesson
                          )
                        }
                        className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold hover:bg-slate-600"
                      >
                        {lesson.isPublished
                          ? "Unpublish"
                          : "Publish"}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          manageContent(
                            lesson.id
                          )
                        }
                        className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold hover:bg-purple-700"
                      >
                        Manage Content
                      </button>

                      <button
                        type="button"
                        disabled={
                          deletingId ===
                          lesson.id
                        }
                        onClick={() =>
                          deleteLesson(
                            lesson
                          )
                        }
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingId ===
                          lesson.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>

                    </div>

                  </div>

                </div>
              )
            )}

          </div>
        )}
      </div>

      {/* CREATE / EDIT MODAL */}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#020617] p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">

              <div>
                <h2 className="text-2xl font-bold">
                  {editingLessonId
                    ? "Edit Lesson"
                    : "Create Lesson"}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  {editingLessonId
                    ? "Update lesson information."
                    : "Define the lesson information below."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="text-2xl text-slate-400 hover:text-white"
              >
                ×
              </button>

            </div>

            <form
              onSubmit={saveLesson}
              className="space-y-5"
            >

              {/* UNIT + ORDER */}

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Unit
                  </label>

                  <select
                    required
                    value={form.unitId}
                    onChange={(event) =>
                      updateField(
                        "unitId",
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-blue-500"
                  >
                    <option value="">
                      Select Unit
                    </option>

                    {units.map(
                      (unit) => (
                        <option
                          key={unit.id}
                          value={unit.id}
                        >
                          {
                            unit.level
                              .subject
                              .nameEn
                          }{" "}
                          -{" "}
                          {
                            unit.level
                              .titleEn
                          }{" "}
                          -{" "}
                          {unit.titleEn}
                        </option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Order
                  </label>

                  <input
                    type="number"
                    min="1"
                    required
                    value={form.order}
                    onChange={(event) =>
                      updateField(
                        "order",
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              {/* TITLES */}

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    English Title
                  </label>

                  <input
                    required
                    value={form.titleEn}
                    onChange={(event) =>
                      handleEnglishTitleChange(
                        event.target.value
                      )
                    }
                    placeholder="What are Numbers?"
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Urdu Title
                  </label>

                  <input
                    required
                    dir="rtl"
                    value={form.titleUr}
                    onChange={(event) =>
                      updateField(
                        "titleUr",
                        event.target.value
                      )
                    }
                    placeholder="اعداد کیا ہیں؟"
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-right outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              {/* SLUG */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Slug
                </label>

                <input
                  required
                  value={form.slug}
                  onChange={(event) =>
                    updateField(
                      "slug",
                      event.target.value
                        .toLowerCase()
                        .replace(
                          /[^a-z0-9-]/g,
                          "-"
                        )
                    )
                  }
                  placeholder="what-are-numbers"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-blue-500"
                />

                <p className="mt-1 text-xs text-slate-500">
                  Use lowercase letters, numbers and hyphens.
                </p>
              </div>

              {/* DESCRIPTIONS */}

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    English Description
                  </label>

                  <textarea
                    rows={4}
                    value={
                      form.descriptionEn
                    }
                    onChange={(event) =>
                      updateField(
                        "descriptionEn",
                        event.target.value
                      )
                    }
                    className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Urdu Description
                  </label>

                  <textarea
                    rows={4}
                    dir="rtl"
                    value={
                      form.descriptionUr
                    }
                    onChange={(event) =>
                      updateField(
                        "descriptionUr",
                        event.target.value
                      )
                    }
                    className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-right outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              {/* TIME + XP */}

              <div className="grid gap-4 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Estimated Minutes
                  </label>

                  <input
                    type="number"
                    min="1"
                    required
                    value={
                      form.estimatedMinutes
                    }
                    onChange={(event) =>
                      updateField(
                        "estimatedMinutes",
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    XP Reward
                  </label>

                  <input
                    type="number"
                    min="0"
                    required
                    value={form.xpReward}
                    onChange={(event) =>
                      updateField(
                        "xpReward",
                        event.target.value
                      )
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              {/* PUBLISH */}

              <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-700 bg-slate-900 p-4">

                <input
                  type="checkbox"
                  checked={
                    form.isPublished
                  }
                  onChange={(event) =>
                    updateField(
                      "isPublished",
                      event.target.checked
                    )
                  }
                  className="h-4 w-4"
                />

                <div>
                  <p className="font-medium">
                    Publish lesson
                  </p>

                  <p className="text-xs text-slate-400">
                    Published lessons can be shown to students.
                  </p>
                </div>

              </label>

              {/* ACTIONS */}

              <div className="flex justify-end gap-3 border-t border-slate-800 pt-5">

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-lg bg-slate-800 px-5 py-3 font-semibold hover:bg-slate-700 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingLessonId
                      ? "Save Changes"
                      : "Create Lesson"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}
    </main>
  );
}