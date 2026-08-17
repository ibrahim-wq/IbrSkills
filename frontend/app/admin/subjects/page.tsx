"use client";

import { useCallback, useEffect, useState } from "react";

type Subject = {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  descriptionUr: string;
  color: string;
  icon: string;
  isPublished: boolean;
};

type SubjectForm = {
  slug: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  descriptionUr: string;
  color: string;
  icon: string;
  isPublished: boolean;
};

const EMPTY_FORM: SubjectForm = {
  slug: "",
  nameEn: "",
  nameUr: "",
  descriptionEn: "",
  descriptionUr: "",
  color: "#2563eb",
  icon: "book",
  isPublished: false,
};

export default function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<SubjectForm>(EMPTY_FORM);

  // =========================================================
  // LOAD SUBJECTS
  // =========================================================

  const loadSubjects = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/subjects", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || "Failed to load subjects."
        );
      }

      setSubjects(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("LOAD SUBJECTS ERROR:", error);

      setSubjects([]);

      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Failed to load subjects.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {
    // React's set-state-in-effect rule does not allow this
    // asynchronous initialization pattern without suppression.
    // The state update happens after the API request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadSubjects();
  }, [loadSubjects]);

  // =========================================================
  // FORM HELPERS
  // =========================================================

  function updateForm(
    field: keyof SubjectForm,
    value: string | boolean
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  // =========================================================
  // CREATE MODAL
  // =========================================================

  function openCreateModal() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  }

  // =========================================================
  // EDIT MODAL
  // =========================================================

  function openEditModal(subject: Subject) {
    setEditingId(subject.id);

    setForm({
      slug: subject.slug,
      nameEn: subject.nameEn,
      nameUr: subject.nameUr,
      descriptionEn: subject.descriptionEn,
      descriptionUr: subject.descriptionUr,
      color: subject.color || "#2563eb",
      icon: subject.icon || "book",
      isPublished: subject.isPublished,
    });

    setShowModal(true);
  }

  // =========================================================
  // CLOSE MODAL
  // =========================================================

  function closeModal() {
    if (saving) {
      return;
    }

    setShowModal(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  // =========================================================
  // CREATE / UPDATE SUBJECT
  // =========================================================

  async function saveSubject() {
    const slug = form.slug.trim();
    const nameEn = form.nameEn.trim();

    if (!nameEn) {
      alert("English Name is required.");
      return;
    }

    if (!slug) {
      alert("Slug is required.");
      return;
    }

    try {
      setSaving(true);

      const isEditing = editingId !== null;

      const url = isEditing
        ? `/api/admin/subjects/${editingId}`
        : "/api/admin/subjects";

      const method = isEditing ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug,
          nameEn,
          nameUr: form.nameUr.trim(),
          descriptionEn: form.descriptionEn.trim(),
          descriptionUr: form.descriptionUr.trim(),
          color: form.color.trim() || "#2563eb",
          icon: form.icon.trim() || "book",
          isPublished: form.isPublished,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || "Failed to save subject."
        );
      }

      setShowModal(false);
      setEditingId(null);
      setForm(EMPTY_FORM);

      await loadSubjects();
    } catch (error) {
      console.error("SAVE SUBJECT ERROR:", error);

      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Failed to save subject.");
      }
    } finally {
      setSaving(false);
    }
  }

  // =========================================================
  // DELETE SUBJECT
  // =========================================================

  async function deleteSubject(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this subject?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `/api/admin/subjects/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || "Failed to delete subject."
        );
      }

      await loadSubjects();
    } catch (error) {
      console.error("DELETE SUBJECT ERROR:", error);

      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Failed to delete subject.");
      }
    }
  }

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="flex min-h-100 items-center justify-center p-8 text-xl text-white">
        Loading subjects...
      </div>
    );
  }

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <div className="space-y-6 p-8 text-white">
      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Subjects
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Manage IbrSkills learning subjects.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium transition hover:bg-blue-700"
        >
          + New Subject
        </button>
      </div>

      {/* =====================================================
          SUBJECT LIST
      ===================================================== */}

      <div className="space-y-4">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="rounded-xl border border-slate-700 bg-slate-900 p-5"
          >
            <div className="flex items-start justify-between gap-6">
              {/* SUBJECT INFORMATION */}

              <div className="min-w-0 flex-1 space-y-2">
                <h2 className="text-xl font-semibold">
                  {subject.nameEn}
                </h2>

                {subject.nameUr && (
                  <p
                    dir="rtl"
                    className="text-sm text-slate-400"
                  >
                    {subject.nameUr}
                  </p>
                )}

                <p className="text-sm text-blue-400">
                  {subject.slug}
                </p>

                {subject.descriptionEn && (
                  <p className="text-slate-300">
                    {subject.descriptionEn}
                  </p>
                )}

                {subject.descriptionUr && (
                  <p
                    dir="rtl"
                    className="text-sm text-slate-400"
                  >
                    {subject.descriptionUr}
                  </p>
                )}

                {/* STATUS / ICON / COLOR */}

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span
                    className={`inline-block rounded px-2 py-1 text-xs font-medium ${subject.isPublished
                        ? "bg-green-600 text-white"
                        : "bg-red-600 text-white"
                      }`}
                  >
                    {subject.isPublished
                      ? "Published"
                      : "Draft"}
                  </span>

                  {subject.icon && (
                    <span className="rounded bg-slate-800 px-2 py-1 text-xs text-slate-300">
                      {subject.icon}
                    </span>
                  )}

                  {subject.color && (
                    <span
                      className="h-4 w-4 rounded-full border border-slate-500"
                      style={{
                        backgroundColor: subject.color,
                      }}
                      title={subject.color}
                    />
                  )}
                </div>
              </div>

              {/* ACTIONS */}

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    openEditModal(subject)
                  }
                  className="rounded bg-yellow-600 px-3 py-2 font-medium transition hover:bg-yellow-700"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() =>
                    deleteSubject(subject.id)
                  }
                  className="rounded bg-red-600 px-3 py-2 font-medium transition hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* EMPTY STATE */}

        {subjects.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center text-slate-400">
            No subjects found.
          </div>
        )}
      </div>

      {/* =====================================================
          CREATE / EDIT MODAL
      ===================================================== */}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
            {/* MODAL HEADER */}

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  {editingId
                    ? "Edit Subject"
                    : "Create Subject"}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  {editingId
                    ? "Update subject information."
                    : "Create a new learning subject."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg px-3 py-2 text-2xl text-slate-400 transition hover:bg-slate-800 hover:text-white disabled:opacity-50"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            {/* FORM */}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* ENGLISH NAME */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  English Name
                </label>

                <input
                  type="text"
                  value={form.nameEn}
                  onChange={(e) =>
                    updateForm(
                      "nameEn",
                      e.target.value
                    )
                  }
                  placeholder="Mathematics"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              {/* URDU NAME */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Urdu Name
                </label>

                <input
                  type="text"
                  dir="rtl"
                  value={form.nameUr}
                  onChange={(e) =>
                    updateForm(
                      "nameUr",
                      e.target.value
                    )
                  }
                  placeholder="ریاضی"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              {/* SLUG */}

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">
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
                  placeholder="mathematics"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              {/* DESCRIPTION EN */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description EN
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
                  placeholder="Learn Mathematics from basic to advanced."
                  className="w-full resize-none rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              {/* DESCRIPTION UR */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description UR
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
                  placeholder="بنیادی سے اعلیٰ سطح تک ریاضی سیکھیں۔"
                  className="w-full resize-none rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              {/* COLOR */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Color
                </label>

                <div className="flex gap-2">
                  <input
                    type="color"
                    value={
                      form.color || "#2563eb"
                    }
                    onChange={(e) =>
                      updateForm(
                        "color",
                        e.target.value
                      )
                    }
                    className="h-12 w-16 cursor-pointer rounded-lg border border-slate-700 bg-slate-800 p-1"
                  />

                  <input
                    type="text"
                    value={form.color}
                    onChange={(e) =>
                      updateForm(
                        "color",
                        e.target.value
                      )
                    }
                    placeholder="#2563eb"
                    className="flex-1 rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                  />
                </div>
              </div>

              {/* ICON */}

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Icon
                </label>

                <input
                  type="text"
                  value={form.icon}
                  onChange={(e) =>
                    updateForm(
                      "icon",
                      e.target.value
                    )
                  }
                  placeholder="book"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              {/* PUBLISHED */}

              <div className="md:col-span-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-700 bg-slate-800 p-4">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) =>
                      updateForm(
                        "isPublished",
                        e.target.checked
                      )
                    }
                    className="h-4 w-4"
                  />

                  <div>
                    <p className="font-medium">
                      Published
                    </p>

                    <p className="text-sm text-slate-400">
                      Make this subject visible to
                      students.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* MODAL ACTIONS */}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg bg-slate-700 px-5 py-2 font-medium transition hover:bg-slate-600 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveSubject}
                disabled={saving}
                className="rounded-lg bg-blue-600 px-5 py-2 font-medium transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "Create Subject"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}