"use client";

import { useEffect, useMemo, useState } from "react";

type Lesson = {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
};

type ContentBlock = {
  id: string;
  lessonId: string;
  type: string;
  order: number;
  titleEn: string;
  titleUr: string;
  contentEn: string;
  contentUr: string;
  imageUrl?: string | null;
  videoUrl?: string | null;
  code?: string | null;
  formula?: string | null;
  tableData?: unknown;
  isPublished: boolean;
  lesson?: Lesson;
};

const CONTENT_TYPES = [
  "HERO",
  "OBJECTIVES",
  "THEORY",
  "DEFINITION",
  "IMAGE",
  "EXAMPLE",
  "ACTIVITY",
  "QUIZ",
  "SIMULATION",
  "SUMMARY",
  "HOMEWORK",
  "VIDEO",
  "CODE",
  "FORMULA",
  "TABLE",
];

const emptyForm = {
  lessonId: "",
  type: "THEORY",
  order: 1,
  titleEn: "",
  titleUr: "",
  contentEn: "",
  contentUr: "",
  imageUrl: "",
  videoUrl: "",
  code: "",
  formula: "",
  tableData: "",
  isPublished: true,
};

export default function AdminContentPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);

  const [selectedLessonId, setSelectedLessonId] = useState("");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState(emptyForm);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadLessons() {
    try {
      const response = await fetch("/api/admin/lessons", {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to load lessons");
      }

      const lessonData = Array.isArray(result.data)
        ? result.data
        : result.data?.lessons || [];

      setLessons(lessonData);
    } catch (err) {
      console.error(err);
      setError("Failed to load lessons.");
    }
  }

  async function loadContent() {
    try {
      setLoading(true);
      setError("");

      const url = selectedLessonId
        ? `/api/admin/content?lessonId=${encodeURIComponent(
            selectedLessonId
          )}`
        : "/api/admin/content";

      const response = await fetch(url, {
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to load content");
      }

      setBlocks(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load content blocks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLessons();
  }, []);

  useEffect(() => {
    loadContent();
  }, [selectedLessonId]);

  function openCreateModal() {
    setEditingId(null);

    setForm({
      ...emptyForm,
      lessonId: selectedLessonId || lessons[0]?.id || "",
    });

    setMessage("");
    setError("");
    setModalOpen(true);
  }

  function openEditModal(block: ContentBlock) {
    setEditingId(block.id);

    setForm({
      lessonId: block.lessonId,
      type: block.type,
      order: block.order,
      titleEn: block.titleEn || "",
      titleUr: block.titleUr || "",
      contentEn: block.contentEn || "",
      contentUr: block.contentUr || "",
      imageUrl: block.imageUrl || "",
      videoUrl: block.videoUrl || "",
      code: block.code || "",
      formula: block.formula || "",
      tableData: block.tableData
        ? JSON.stringify(block.tableData, null, 2)
        : "",
      isPublished: block.isPublished,
    });

    setMessage("");
    setError("");
    setModalOpen(true);
  }

  function closeModal() {
    if (saving) return;

    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  async function saveContent() {
    try {
      setSaving(true);
      setMessage("");
      setError("");

      if (!form.lessonId) {
        setError("Please select a lesson.");
        return;
      }

      if (!form.titleEn.trim()) {
        setError("English title is required.");
        return;
      }

      if (!form.titleUr.trim()) {
        setError("Urdu title is required.");
        return;
      }

      if (!form.contentEn.trim()) {
        setError("English content is required.");
        return;
      }

      if (!form.contentUr.trim()) {
        setError("Urdu content is required.");
        return;
      }

      let tableData = null;

      if (form.tableData.trim()) {
        try {
          tableData = JSON.parse(form.tableData);
        } catch {
          setError("Table Data must contain valid JSON.");
          return;
        }
      }

      const payload = {
        lessonId: form.lessonId,
        type: form.type,
        order: Number(form.order),
        titleEn: form.titleEn,
        titleUr: form.titleUr,
        contentEn: form.contentEn,
        contentUr: form.contentUr,
        imageUrl: form.imageUrl || null,
        videoUrl: form.videoUrl || null,
        code: form.code || null,
        formula: form.formula || null,
        tableData,
        isPublished: form.isPublished,
      };

      const url = editingId
        ? `/api/admin/content/${editingId}`
        : "/api/admin/content";

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to save content");
      }

      setMessage(
        editingId
          ? "Content block updated successfully."
          : "Content block created successfully."
      );

      setModalOpen(false);
      setEditingId(null);
      setForm(emptyForm);

      await loadContent();
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Failed to save content."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteContent(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this content block?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const response = await fetch(`/api/admin/content/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to delete content");
      }

      setMessage("Content block deleted successfully.");

      await loadContent();
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error ? err.message : "Failed to delete content."
      );
    }
  }

  const filteredBlocks = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return blocks;

    return blocks.filter((block) => {
      return (
        block.titleEn.toLowerCase().includes(query) ||
        block.titleUr.toLowerCase().includes(query) ||
        block.type.toLowerCase().includes(query) ||
        block.lesson?.titleEn?.toLowerCase().includes(query)
      );
    });
  }, [blocks, search]);

  const selectedLesson = lessons.find(
    (lesson) => lesson.id === selectedLessonId
  );

  return (
    <div className="min-h-screen bg-[#020617] px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Content</h1>

            <p className="mt-2 text-sm text-slate-400">
              Manage lesson content blocks in English and Urdu.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            + New Content
          </button>
        </div>

        {message && (
          <div className="mb-5 rounded-lg border border-green-800 bg-green-950/40 px-4 py-3 text-sm text-green-300">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-lg border border-red-800 bg-red-950/40 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="mb-6 grid gap-4 md:grid-cols-[1fr_2fr]">
          <select
            value={selectedLessonId}
            onChange={(event) => setSelectedLessonId(event.target.value)}
            className="rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
          >
            <option value="">All Lessons</option>

            {lessons.map((lesson) => (
              <option key={lesson.id} value={lesson.id}>
                {lesson.titleEn}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search content..."
            className="rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
          />
        </div>

        {selectedLesson && (
          <div className="mb-6 rounded-xl border border-blue-900 bg-blue-950/20 p-5">
            <p className="text-xs uppercase tracking-wider text-blue-400">
              Selected Lesson
            </p>

            <h2 className="mt-2 text-xl font-semibold">
              {selectedLesson.titleEn}
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              {selectedLesson.titleUr}
            </p>
          </div>
        )}

        {loading ? (
          <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-10 text-center text-slate-400">
            Loading content...
          </div>
        ) : filteredBlocks.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-12 text-center">
            <h2 className="text-xl font-semibold">No Content Found</h2>

            <p className="mt-2 text-sm text-slate-400">
              Create your first content block for a lesson.
            </p>

            <button
              type="button"
              onClick={openCreateModal}
              className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold hover:bg-blue-500"
            >
              + Create Content
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBlocks.map((block) => (
              <div
                key={block.id}
                className="rounded-xl border border-slate-800 bg-[#0f172a] p-6"
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-blue-950 px-3 py-1 text-xs font-semibold text-blue-400">
                        #{block.order}
                      </span>

                      <span className="rounded-md bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">
                        {block.type}
                      </span>

                      <span
                        className={`rounded-md px-3 py-1 text-xs font-semibold ${
                          block.isPublished
                            ? "bg-green-600 text-white"
                            : "bg-red-600 text-white"
                        }`}
                      >
                        {block.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold">
                      {block.titleEn}
                    </h2>

                    <p className="mt-1 text-right text-sm text-slate-400">
                      {block.titleUr}
                    </p>

                    {block.lesson && (
                      <p className="mt-4 text-xs text-slate-500">
                        Lesson: {block.lesson.titleEn}
                      </p>
                    )}

                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg bg-slate-950/70 p-4">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-400">
                          English
                        </p>

                        <p className="whitespace-pre-wrap text-sm leading-6 text-slate-300">
                          {block.contentEn}
                        </p>
                      </div>

                      <div
                        dir="rtl"
                        className="rounded-lg bg-slate-950/70 p-4"
                      >
                        <p
                          dir="ltr"
                          className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-400"
                        >
                          Urdu
                        </p>

                        <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                          {block.contentUr}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(block)}
                      className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-400"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteContent(block.id)}
                      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#020617] p-7 shadow-2xl">
            <div className="mb-7 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  {editingId ? "Edit Content" : "Create Content"}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Define the lesson content block below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="text-xl text-slate-400 hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Lesson
                </label>

                <select
                  value={form.lessonId}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      lessonId: event.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                >
                  <option value="">Select Lesson</option>

                  {lessons.map((lesson) => (
                    <option key={lesson.id} value={lesson.id}>
                      {lesson.titleEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Type
                  </label>

                  <select
                    value={form.type}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        type: event.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                  >
                    {CONTENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Order
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={form.order}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        order: Number(event.target.value),
                      }))
                    }
                    className="w-full rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  English Title
                </label>

                <input
                  type="text"
                  value={form.titleEn}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      titleEn: event.target.value,
                    }))
                  }
                  placeholder="Content title..."
                  className="w-full rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Urdu Title
                </label>

                <input
                  dir="rtl"
                  type="text"
                  value={form.titleUr}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      titleUr: event.target.value,
                    }))
                  }
                  placeholder="مواد کا عنوان..."
                  className="w-full rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  English Content
                </label>

                <textarea
                  rows={8}
                  value={form.contentEn}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      contentEn: event.target.value,
                    }))
                  }
                  placeholder="Write English lesson content..."
                  className="w-full resize-y rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm leading-6 text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Urdu Content
                </label>

                <textarea
                  dir="rtl"
                  rows={8}
                  value={form.contentUr}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      contentUr: event.target.value,
                    }))
                  }
                  placeholder="اردو میں سبق کا مواد لکھیں..."
                  className="w-full resize-y rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm leading-7 text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Image URL
                </label>

                <input
                  type="url"
                  value={form.imageUrl}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      imageUrl: event.target.value,
                    }))
                  }
                  placeholder="https://..."
                  className="w-full rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Video URL
                </label>

                <input
                  type="url"
                  value={form.videoUrl}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      videoUrl: event.target.value,
                    }))
                  }
                  placeholder="https://..."
                  className="w-full rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Formula
                </label>

                <input
                  type="text"
                  value={form.formula}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      formula: event.target.value,
                    }))
                  }
                  placeholder="Example: a² + b² = c²"
                  className="w-full rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Code
                </label>

                <textarea
                  rows={5}
                  value={form.code}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      code: event.target.value,
                    }))
                  }
                  placeholder="Optional code..."
                  className="w-full resize-y rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 font-mono text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  Table Data JSON
                </label>

                <textarea
                  rows={6}
                  value={form.tableData}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      tableData: event.target.value,
                    }))
                  }
                  placeholder={'[{"name":"Value","value":"10"}]'}
                  className="w-full resize-y rounded-lg border border-slate-700 bg-[#0f172a] px-4 py-3 font-mono text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-3 md:col-span-2">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      isPublished: event.target.checked,
                    }))
                  }
                  className="h-4 w-4"
                />

                <span className="text-sm">
                  Publish this content block
                </span>
              </label>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg bg-slate-700 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-600 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveContent}
                disabled={saving}
                className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Content"
                    : "Create Content"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
