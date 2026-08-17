"use client";

import { useEffect, useState } from "react";

type Subject = {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
};

type Level = {
  id: string;
  subjectId: string;
  slug: string;
  order: number;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;
  subject: Subject;
  _count: {
    units: number;
  };
};

type LevelForm = {
  subjectId: string;
  slug: string;
  order: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
};

const emptyForm: LevelForm = {
  subjectId: "",
  slug: "",
  order: "1",
  titleEn: "",
  titleUr: "",
  descriptionEn: "",
  descriptionUr: "",
};

export default function AdminLevelsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<LevelForm>(emptyForm);

  async function loadSubjects() {
    const response = await fetch("/api/admin/subjects");

    if (!response.ok) {
      throw new Error("Failed to load subjects.");
    }

    const data = await response.json();

    setSubjects(data);
  }

  async function loadLevels() {
    const response = await fetch("/api/admin/levels");

    if (!response.ok) {
      throw new Error("Failed to load levels.");
    }

    const data = await response.json();

    setLevels(data);
  }

  async function loadData() {
    try {
      setLoading(true);

      await Promise.all([
        loadSubjects(),
        loadLevels(),
      ]);
    } catch (error) {
      console.error(error);
      alert("Failed to load levels data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  function openCreateModal() {
    setEditingId(null);

    setForm({
      ...emptyForm,
      subjectId: subjects[0]?.id ?? "",
      order: String(
        levels.length > 0
          ? Math.max(...levels.map((level) => level.order)) + 1
          : 1
      ),
    });

    setShowModal(true);
  }

  function openEditModal(level: Level) {
    setEditingId(level.id);

    setForm({
      subjectId: level.subjectId,
      slug: level.slug,
      order: String(level.order),
      titleEn: level.titleEn,
      titleUr: level.titleUr,
      descriptionEn: level.descriptionEn ?? "",
      descriptionUr: level.descriptionUr ?? "",
    });

    setShowModal(true);
  }

  function closeModal() {
    if (saving) {
      return;
    }

    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function updateForm(
    field: keyof LevelForm,
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function saveLevel() {
    if (!form.subjectId) {
      alert("Please select a subject.");
      return;
    }

    if (!form.titleEn.trim()) {
      alert("English title is required.");
      return;
    }

    if (!form.titleUr.trim()) {
      alert("Urdu title is required.");
      return;
    }

    if (!form.slug.trim()) {
      alert("Slug is required.");
      return;
    }

    const order = Number(form.order);

    if (!Number.isInteger(order) || order < 0) {
      alert("Order must be a non-negative whole number.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        subjectId: form.subjectId,
        slug: form.slug.trim(),
        order,
        titleEn: form.titleEn.trim(),
        titleUr: form.titleUr.trim(),
        descriptionEn:
          form.descriptionEn.trim() || null,
        descriptionUr:
          form.descriptionUr.trim() || null,
      };

      const url = editingId
        ? `/api/admin/levels/${editingId}`
        : "/api/admin/levels";

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message || "Failed to save level."
        );
      }

      closeModal();

      await loadLevels();
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Failed to save level."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteLevel(level: Level) {
    const confirmed = window.confirm(
      `Delete "${level.titleEn}"?\n\nAll units and lessons under this level will also be deleted because of the database cascade.`
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `/api/admin/levels/${level.id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message || "Failed to delete level."
        );
      }

      await loadLevels();
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Failed to delete level."
      );
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-white">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <p className="text-lg text-slate-300">
            Loading levels...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8 text-white">
      {/* HEADER */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Levels
          </h1>

          <p className="mt-2 text-slate-400">
            Manage learning levels for each subject.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          disabled={subjects.length === 0}
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          + New Level
        </button>
      </div>

      {/* SUBJECT WARNING */}
      {subjects.length === 0 && (
        <div className="rounded-xl border border-yellow-700 bg-yellow-950/40 p-5 text-yellow-300">
          No subjects are available. Create a subject first.
        </div>
      )}

      {/* LEVEL LIST */}
      <div className="space-y-4">
        {levels.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900 p-10 text-center">
            <h2 className="text-xl font-semibold">
              No levels found
            </h2>

            <p className="mt-2 text-slate-400">
              Create your first learning level.
            </p>
          </div>
        ) : (
          levels.map((level) => (
            <div
              key={level.id}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                {/* LEVEL INFO */}
                <div className="min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-lg bg-blue-600/20 px-3 py-1 text-sm font-semibold text-blue-400">
                      #{level.order}
                    </span>

                    <span className="rounded-lg bg-slate-800 px-3 py-1 text-sm text-slate-400">
                      {level.slug}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">
                      {level.titleEn}
                    </h2>

                    <p className="mt-1 text-lg text-slate-400">
                      {level.titleUr}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 text-sm">
                    <span className="rounded-lg bg-slate-800 px-3 py-2 text-slate-300">
                      Subject:{" "}
                      <span className="font-semibold text-white">
                        {level.subject.nameEn}
                      </span>
                    </span>

                    <span className="rounded-lg bg-slate-800 px-3 py-2 text-slate-300">
                      Units:{" "}
                      <span className="font-semibold text-white">
                        {level._count.units}
                      </span>
                    </span>
                  </div>

                  {level.descriptionEn && (
                    <p className="max-w-3xl text-slate-300">
                      {level.descriptionEn}
                    </p>
                  )}

                  {level.descriptionUr && (
                    <p
                      dir="rtl"
                      className="max-w-3xl text-slate-400"
                    >
                      {level.descriptionUr}
                    </p>
                  )}
                </div>

                {/* ACTIONS */}
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openEditModal(level)
                    }
                    className="rounded-lg bg-yellow-600 px-4 py-2 font-medium transition hover:bg-yellow-700"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      deleteLevel(level)
                    }
                    className="rounded-lg bg-red-600 px-4 py-2 font-medium transition hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-950 p-6 shadow-2xl">
            {/* MODAL HEADER */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  {editingId
                    ? "Edit Level"
                    : "Create Level"}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Define the level information below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg px-3 py-2 text-xl text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-50"
              >
                ×
              </button>
            </div>

            {/* FORM */}
            <div className="grid gap-5 md:grid-cols-2">
              {/* SUBJECT */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Subject
                </label>

                <select
                  value={form.subjectId}
                  onChange={(e) =>
                    updateForm(
                      "subjectId",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                >
                  <option value="">
                    Select Subject
                  </option>

                  {subjects.map((subject) => (
                    <option
                      key={subject.id}
                      value={subject.id}
                    >
                      {subject.nameEn} -{" "}
                      {subject.nameUr}
                    </option>
                  ))}
                </select>
              </div>

              {/* ORDER */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Order
                </label>

                <input
                  type="number"
                  min="0"
                  value={form.order}
                  onChange={(e) =>
                    updateForm(
                      "order",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* ENGLISH TITLE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  English Title
                </label>

                <input
                  type="text"
                  value={form.titleEn}
                  onChange={(e) =>
                    updateForm(
                      "titleEn",
                      e.target.value
                    )
                  }
                  placeholder="Beginner"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                />
              </div>

              {/* URDU TITLE */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Urdu Title
                </label>

                <input
                  type="text"
                  dir="rtl"
                  value={form.titleUr}
                  onChange={(e) =>
                    updateForm(
                      "titleUr",
                      e.target.value
                    )
                  }
                  placeholder="ابتدائی"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                />
              </div>

              {/* SLUG */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Slug
                </label>

                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) =>
                    updateForm(
                      "slug",
                      e.target.value
                    )
                  }
                  placeholder="beginner"
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                />

                <p className="mt-1 text-xs text-slate-500">
                  Use lowercase letters, numbers and
                  hyphens.
                </p>
              </div>

              {/* ENGLISH DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  English Description
                </label>

                <textarea
                  rows={4}
                  value={form.descriptionEn}
                  onChange={(e) =>
                    updateForm(
                      "descriptionEn",
                      e.target.value
                    )
                  }
                  placeholder="Level description..."
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                />
              </div>

              {/* URDU DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Urdu Description
                </label>

                <textarea
                  rows={4}
                  dir="rtl"
                  value={form.descriptionUr}
                  onChange={(e) =>
                    updateForm(
                      "descriptionUr",
                      e.target.value
                    )
                  }
                  placeholder="سطح کی وضاحت..."
                  className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                />
              </div>
            </div>

            {/* MODAL ACTIONS */}
            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-xl bg-slate-800 px-5 py-3 font-medium text-slate-200 transition hover:bg-slate-700 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveLevel}
                disabled={saving}
                className="rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Level"
                    : "Create Level"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
