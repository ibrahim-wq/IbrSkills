"use client";

import { useParams, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

type ContentBlock = {
  id: string;
  lessonId: string;
  type: string;
  order: number;

  titleEn: string;
  titleUr: string;

  contentEn: string;
  contentUr: string;

  imageUrl: string | null;
  videoUrl: string | null;
  code: string | null;
  formula: string | null;

  tableData: unknown;
  isPublished: boolean;

  createdAt: string;
  updatedAt: string;
};

type Lesson = {
  id: string;
  titleEn: string;
  titleUr: string;
  slug: string;
};

type ContentForm = {
  type: string;
  order: string;

  titleEn: string;
  titleUr: string;

  contentEn: string;
  contentUr: string;

  imageUrl: string;
  videoUrl: string;
  code: string;
  formula: string;

  tableData: string;

  isPublished: boolean;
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
] as const;

const initialForm: ContentForm = {
  type: "THEORY",
  order: "1",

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

export default function LessonContentPage() {
  const params = useParams();
  const router = useRouter();

  const lessonId = String(params.id);

  const [lesson, setLesson] = useState<Lesson | null>(null);

  const [contentBlocks, setContentBlocks] = useState<
    ContentBlock[]
  >([]);

  const [form, setForm] =
    useState<ContentForm>(initialForm);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!lessonId) {
      return;
    }

    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/content-blocks?lessonId=${encodeURIComponent(
            lessonId
          )}`,
          {
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message ??
            "Failed to load lesson content."
          );
        }

        if (cancelled) {
          return;
        }

        setLesson(data.lesson ?? null);

        const blocks = Array.isArray(data.data)
          ? data.data
          : [];

        setContentBlocks(blocks);

        const nextOrder =
          blocks.length > 0
            ? Math.max(
              ...blocks.map(
                (block: ContentBlock) =>
                  block.order
              )
            ) + 1
            : 1;

        setForm((current) => ({
          ...current,
          order: String(nextOrder),
        }));
      } catch (error) {
        if (cancelled) {
          return;
        }

        console.error(error);

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load lesson content."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  function updateField(
    field: keyof ContentForm,
    value: string | boolean
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function resetForm() {
    const nextOrder =
      contentBlocks.length > 0
        ? Math.max(
          ...contentBlocks.map(
            (block) => block.order
          )
        ) + 1
        : 1;

    setForm({
      ...initialForm,
      order: String(nextOrder),
    });
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const order = Number(form.order);

      if (!Number.isInteger(order) || order < 1) {
        throw new Error(
          "Order must be a positive whole number."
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

      let parsedTableData: unknown = null;

      if (form.tableData.trim()) {
        try {
          parsedTableData = JSON.parse(
            form.tableData
          );
        } catch {
          throw new Error(
            "Table Data must contain valid JSON."
          );
        }
      }

      const response = await fetch(
        "/api/content-blocks",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            lessonId,

            type: form.type,
            order,

            titleEn: form.titleEn.trim(),
            titleUr: form.titleUr.trim(),

            contentEn: form.contentEn,
            contentUr: form.contentUr,

            imageUrl:
              form.imageUrl.trim() || null,

            videoUrl:
              form.videoUrl.trim() || null,

            code:
              form.code || null,

            formula:
              form.formula.trim() || null,

            tableData: parsedTableData,

            isPublished:
              form.isPublished,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ??
          "Failed to create content block."
        );
      }

      setSuccess(
        "Content block created successfully."
      );

      setContentBlocks((current) =>
        [...current, data.data].sort(
          (a: ContentBlock, b: ContentBlock) =>
            a.order - b.order
        )
      );

      const newOrder = order + 1;

      setForm({
        ...initialForm,
        order: String(newOrder),
      });
    } catch (error) {
      console.error(error);

      setError(
        error instanceof Error
          ? error.message
          : "Failed to create content block."
      );
    } finally {
      setSaving(false);
    }
  }

  function formatType(type: string) {
    return type
      .replaceAll("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );
  }

  function renderTableData(
    tableData: unknown
  ): string | null {
    if (!tableData) {
      return null;
    }

    try {
      return JSON.stringify(
        tableData,
        null,
        2
      );
    } catch {
      return String(tableData);
    }
  }

  return (
    <main className="min-h-screen bg-[#020617] px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <button
              type="button"
              onClick={() =>
                router.push("/admin/lessons")
              }
              className="mb-4 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800"
            >
              ← Back to Lessons
            </button>

            <h1 className="text-3xl font-bold">
              Lesson Content
            </h1>

            {lesson && (
              <div className="mt-2">
                <p className="text-lg font-semibold text-blue-400">
                  {lesson.titleEn}
                </p>

                <p className="mt-1 text-slate-400">
                  {lesson.titleUr}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {lesson.slug}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 px-5 py-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Content Blocks
            </p>

            <p className="mt-1 text-3xl font-bold text-green-400">
              {contentBlocks.length}
            </p>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-800 bg-red-950/40 px-5 py-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-xl border border-green-800 bg-green-950/40 px-5 py-4 text-sm text-green-300">
            {success}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center text-slate-400">
            Loading lesson content...
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
            {/* Existing Content */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">
                    Existing Content
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Content blocks are displayed in
                    lesson order.
                  </p>
                </div>
              </div>

              {contentBlocks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/70 p-10 text-center">
                  <p className="text-lg font-semibold">
                    No content blocks yet
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Create the first block using the
                    form on the right.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {contentBlocks.map(
                    (block) => (
                      <article
                        key={block.id}
                        className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg"
                      >
                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                          <div className="flex min-w-0 gap-4">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 text-sm font-bold text-blue-400">
                              {block.order}
                            </div>

                            <div className="min-w-0">
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                <span className="rounded-md bg-purple-600/20 px-2 py-1 text-xs font-semibold text-purple-300">
                                  {formatType(
                                    block.type
                                  )}
                                </span>

                                <span
                                  className={`rounded-md px-2 py-1 text-xs font-semibold ${block.isPublished
                                    ? "bg-green-600/20 text-green-400"
                                    : "bg-yellow-600/20 text-yellow-400"
                                    }`}
                                >
                                  {block.isPublished
                                    ? "Published"
                                    : "Draft"}
                                </span>
                              </div>

                              <h3 className="text-lg font-bold">
                                {block.titleEn}
                              </h3>

                              <p className="mt-1 text-sm text-slate-400">
                                {block.titleUr}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 grid gap-4 md:grid-cols-2">
                          <div className="rounded-xl bg-slate-950 p-4">
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                              English Content
                            </p>

                            <p className="whitespace-pre-wrap text-sm leading-6 text-slate-300">
                              {block.contentEn ||
                                "No English content."}
                            </p>
                          </div>

                          <div className="rounded-xl bg-slate-950 p-4">
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                              Urdu Content
                            </p>

                            <p
                              dir="rtl"
                              className="whitespace-pre-wrap text-sm leading-7 text-slate-300"
                            >
                              {block.contentUr ||
                                "اردو مواد موجود نہیں۔"}
                            </p>
                          </div>
                        </div>

                        {Boolean(
                          block.imageUrl ||
                          block.videoUrl ||
                          block.formula ||
                          block.code ||
                          block.tableData
                        ) && (
                            <div className="mt-4 space-y-3">
                              {block.imageUrl && (
                                <div className="rounded-xl bg-slate-950 p-4">
                                  <p className="mb-1 text-xs text-slate-500">
                                    Image URL
                                  </p>

                                  <p className="break-all text-sm text-blue-400">
                                    {block.imageUrl}
                                  </p>
                                </div>
                              )}

                              {block.videoUrl && (
                                <div className="rounded-xl bg-slate-950 p-4">
                                  <p className="mb-1 text-xs text-slate-500">
                                    Video URL
                                  </p>

                                  <p className="break-all text-sm text-blue-400">
                                    {block.videoUrl}
                                  </p>
                                </div>
                              )}

                              {block.formula && (
                                <div className="rounded-xl bg-slate-950 p-4">
                                  <p className="mb-1 text-xs text-slate-500">
                                    Formula
                                  </p>

                                  <p className="text-lg text-green-400">
                                    {block.formula}
                                  </p>
                                </div>
                              )}

                              {block.code && (
                                <div className="rounded-xl bg-black p-4">
                                  <p className="mb-2 text-xs text-slate-500">
                                    Code
                                  </p>

                                  <pre className="overflow-x-auto text-sm text-green-300">
                                    {block.code}
                                  </pre>
                                </div>
                              )}

                              {block.tableData !== null &&
                                block.tableData !== undefined && (
                                  <div className="rounded-xl bg-slate-950 p-4">
                                    <p className="mb-2 text-xs text-slate-500">
                                      Table Data
                                    </p>

                                    <pre className="overflow-x-auto text-xs text-slate-300">
                                      {renderTableData(
                                        block.tableData
                                      )}
                                    </pre>
                                  </div>
                                )}
                            </div>
                          )}
                      </article>
                    )
                  )}
                </div>
              )}
            </section>

            {/* Add Content */}
            <aside>
              <div className="sticky top-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
                <h2 className="text-xl font-bold">
                  Add Content Block
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Create a new block for this lesson.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-5"
                >
                  {/* Type */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Content Type
                    </label>

                    <select
                      value={form.type}
                      onChange={(event) =>
                        updateField(
                          "type",
                          event.target.value
                        )
                      }
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                    >
                      {CONTENT_TYPES.map(
                        (type) => (
                          <option
                            key={type}
                            value={type}
                          >
                            {formatType(type)}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  {/* Order */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Order
                    </label>

                    <input
                      type="number"
                      min="1"
                      value={form.order}
                      onChange={(event) =>
                        updateField(
                          "order",
                          event.target.value
                        )
                      }
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* English Title */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      English Title
                    </label>

                    <input
                      type="text"
                      value={form.titleEn}
                      onChange={(event) =>
                        updateField(
                          "titleEn",
                          event.target.value
                        )
                      }
                      placeholder="e.g. What are Numbers?"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Urdu Title */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Urdu Title
                    </label>

                    <input
                      type="text"
                      dir="rtl"
                      value={form.titleUr}
                      onChange={(event) =>
                        updateField(
                          "titleUr",
                          event.target.value
                        )
                      }
                      placeholder="عنوان"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* English Content */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      English Content
                    </label>

                    <textarea
                      rows={6}
                      value={form.contentEn}
                      onChange={(event) =>
                        updateField(
                          "contentEn",
                          event.target.value
                        )
                      }
                      placeholder="Write lesson content..."
                      className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm leading-6 text-white outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Urdu Content */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Urdu Content
                    </label>

                    <textarea
                      rows={6}
                      dir="rtl"
                      value={form.contentUr}
                      onChange={(event) =>
                        updateField(
                          "contentUr",
                          event.target.value
                        )
                      }
                      placeholder="سبق کا اردو مواد لکھیں..."
                      className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm leading-7 text-white outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Image URL */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Image URL
                    </label>

                    <input
                      type="url"
                      value={form.imageUrl}
                      onChange={(event) =>
                        updateField(
                          "imageUrl",
                          event.target.value
                        )
                      }
                      placeholder="https://..."
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Video URL */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Video URL
                    </label>

                    <input
                      type="url"
                      value={form.videoUrl}
                      onChange={(event) =>
                        updateField(
                          "videoUrl",
                          event.target.value
                        )
                      }
                      placeholder="https://..."
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Formula */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Formula
                    </label>

                    <input
                      type="text"
                      value={form.formula}
                      onChange={(event) =>
                        updateField(
                          "formula",
                          event.target.value
                        )
                      }
                      placeholder="e.g. a² + b² = c²"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Code */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Code
                    </label>

                    <textarea
                      rows={6}
                      value={form.code}
                      onChange={(event) =>
                        updateField(
                          "code",
                          event.target.value
                        )
                      }
                      placeholder="Optional code..."
                      className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 font-mono text-sm text-green-300 outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Table Data */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-300">
                      Table Data JSON
                    </label>

                    <textarea
                      rows={6}
                      value={form.tableData}
                      onChange={(event) =>
                        updateField(
                          "tableData",
                          event.target.value
                        )
                      }
                      placeholder={`[
  {"name":"A","value":1},
  {"name":"B","value":2}
]`}
                      className="w-full resize-y rounded-lg border border-slate-700 bg-slate-950 px-3 py-3 font-mono text-xs text-slate-300 outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Published */}
                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-800 bg-slate-950 p-3">
                    <input
                      type="checkbox"
                      checked={form.isPublished}
                      onChange={(event) =>
                        updateField(
                          "isPublished",
                          event.target.checked
                        )
                      }
                      className="h-4 w-4"
                    />

                    <span className="text-sm text-slate-300">
                      Publish this content block
                    </span>
                  </label>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {saving
                        ? "Saving..."
                        : "Add Content Block"}
                    </button>

                    <button
                      type="button"
                      onClick={resetForm}
                      disabled={saving}
                      className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-700 disabled:opacity-50"
                    >
                      Reset
                    </button>
                  </div>
                </form>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}