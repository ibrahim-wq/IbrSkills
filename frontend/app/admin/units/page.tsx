"use client";

import { useEffect, useState } from "react";

type Subject = {
  id: string;
  nameEn: string;
  nameUr: string;
};

type Level = {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
  subject: Subject;
};

type Unit = {
  id: string;
  levelId: string;
  slug: string;
  order: number;
  titleEn: string;
  titleUr: string;
  descriptionEn: string | null;
  descriptionUr: string | null;
  level: Level;
  _count: {
    lessons: number;
  };
};

type FormState = {
  levelId: string;
  slug: string;
  order: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
};

const emptyForm: FormState = {
  levelId: "",
  slug: "",
  order: "1",
  titleEn: "",
  titleUr: "",
  descriptionEn: "",
  descriptionUr: "",
};

export default function AdminUnitsPage() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingUnit, setEditingUnit] = useState<Unit | null>(null);

  const [form, setForm] = useState<FormState>(emptyForm);

  async function loadData() {
    try {
      setLoading(true);

      const [unitsResponse, levelsResponse] = await Promise.all([
        fetch("/api/units"),
        fetch("/api/admin/levels"),
      ]);

      if (!unitsResponse.ok) {
        throw new Error("Failed to load units");
      }

      if (!levelsResponse.ok) {
        throw new Error("Failed to load levels");
      }

      const unitsData = await unitsResponse.json();
      const levelsData = await levelsResponse.json();

      setUnits(unitsData);
      setLevels(levelsData);
    } catch (error) {
      console.error(error);
      alert("Failed to load units.");
    } finally {
      setLoading(false);
    }
  }

  function openCreateModal() {
    setEditingUnit(null);

    setForm({
      ...emptyForm,
      levelId: levels[0]?.id ?? "",
    });

    setShowModal(true);
  }

  function openEditModal(unit: Unit) {
    setEditingUnit(unit);

    setForm({
      levelId: unit.levelId,
      slug: unit.slug,
      order: String(unit.order),
      titleEn: unit.titleEn,
      titleUr: unit.titleUr,
      descriptionEn: unit.descriptionEn ?? "",
      descriptionUr: unit.descriptionUr ?? "",
    });

    setShowModal(true);
  }

  function closeModal() {
    if (saving) return;

    setShowModal(false);
    setEditingUnit(null);
    setForm(emptyForm);
  }

  async function saveUnit() {
    if (!form.levelId) {
      alert("Please select a level.");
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

    if (!Number.isInteger(order) || order < 1) {
      alert("Order must be a positive whole number.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        levelId: form.levelId,
        slug: form.slug.trim().toLowerCase(),
        order,
        titleEn: form.titleEn.trim(),
        titleUr: form.titleUr.trim(),
        descriptionEn: form.descriptionEn.trim(),
        descriptionUr: form.descriptionUr.trim(),
      };

      const url = editingUnit
        ? `/api/units/${editingUnit.id}`
        : "/api/units";

      const method = editingUnit ? "PATCH" : "POST";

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
          data?.message ?? "Failed to save unit"
        );
      }

      closeModal();
      await loadData();
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Failed to save unit."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteUnit(unit: Unit) {
    const lessonCount = unit._count.lessons;

    const message =
      lessonCount > 0
        ? `This unit contains ${lessonCount} lesson(s). Deleting it will also delete those lessons. Continue?`
        : `Delete "${unit.titleEn}"?`;

    const confirmed = window.confirm(message);

    if (!confirmed) return;

    try {
      const response = await fetch(
        `/api/units/${unit.id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ?? "Failed to delete unit"
        );
      }

      await loadData();
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Failed to delete unit."
      );
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center p-8 text-xl text-white">
        Loading units...
      </div>
    );
  }

  return (
    <div className="min-h-full space-y-6 p-8 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Units
          </h1>

          <p className="mt-1 text-slate-400">
            Manage learning units inside each level.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          disabled={levels.length === 0}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          + New Unit
        </button>
      </div>

      {levels.length === 0 && (
        <div className="rounded-xl border border-yellow-700 bg-yellow-950/40 p-5 text-yellow-300">
          No levels exist yet. Create a level before creating
          a unit.
        </div>
      )}

      <div className="space-y-4">
        {units.map((unit) => (
          <div
            key={unit.id}
            className="rounded-xl border border-slate-700 bg-slate-900 p-6"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0 flex-1">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-blue-950 px-2 py-1 text-xs font-semibold text-blue-400">
                    #{unit.order}
                  </span>

                  <span className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300">
                    {unit.slug}
                  </span>
                </div>

                <h2 className="text-xl font-semibold">
                  {unit.titleEn}
                </h2>

                <p
                  className="mt-1 text-slate-400"
                  dir="rtl"
                >
                  {unit.titleUr}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-md bg-slate-800 px-3 py-1 text-sm text-slate-300">
                    Subject:{" "}
                    <strong className="text-white">
                      {unit.level.subject.nameEn}
                    </strong>
                  </span>

                  <span className="rounded-md bg-slate-800 px-3 py-1 text-sm text-slate-300">
                    Level:{" "}
                    <strong className="text-white">
                      {unit.level.titleEn}
                    </strong>
                  </span>

                  <span className="rounded-md bg-slate-800 px-3 py-1 text-sm text-slate-300">
                    Lessons:{" "}
                    <strong className="text-white">
                      {unit._count.lessons}
                    </strong>
                  </span>
                </div>

                {unit.descriptionEn && (
                  <p className="mt-4 text-slate-300">
                    {unit.descriptionEn}
                  </p>
                )}

                {unit.descriptionUr && (
                  <p
                    className="mt-2 text-slate-400"
                    dir="rtl"
                  >
                    {unit.descriptionUr}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    openEditModal(unit)
                  }
                  className="rounded-lg bg-yellow-600 px-4 py-2 font-medium transition hover:bg-yellow-700"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() =>
                    deleteUnit(unit)
                  }
                  className="rounded-lg bg-red-600 px-4 py-2 font-medium transition hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {units.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
            No units found.
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-950 p-7 shadow-2xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  {editingUnit
                    ? "Edit Unit"
                    : "Create Unit"}
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Define the unit information below.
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

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Level
                </label>

                <select
                  value={form.levelId}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      levelId: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                >
                  <option value="">
                    Select Level
                  </option>

                  {levels.map((level) => (
                    <option
                      key={level.id}
                      value={level.id}
                    >
                      {level.subject.nameEn} -{" "}
                      {level.titleEn}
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
                  onChange={(e) =>
                    setForm({
                      ...form,
                      order: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  English Title
                </label>

                <input
                  type="text"
                  value={form.titleEn}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      titleEn: e.target.value,
                    })
                  }
                  placeholder="e.g. Numbers"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Urdu Title
                </label>

                <input
                  type="text"
                  value={form.titleUr}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      titleUr: e.target.value,
                    })
                  }
                  placeholder="مثلاً اعداد"
                  dir="rtl"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div className="col-span-2">
                <label className="mb-2 block text-sm font-medium">
                  Slug
                </label>

                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      slug: e.target.value,
                    })
                  }
                  placeholder="numbers"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                />

                <p className="mt-1 text-xs text-slate-500">
                  Use lowercase letters, numbers and
                  hyphens.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  English Description
                </label>

                <textarea
                  rows={4}
                  value={form.descriptionEn}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      descriptionEn:
                        e.target.value,
                    })
                  }
                  placeholder="Unit description..."
                  className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Urdu Description
                </label>

                <textarea
                  rows={4}
                  value={form.descriptionUr}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      descriptionUr:
                        e.target.value,
                    })
                  }
                  placeholder="یونٹ کی وضاحت..."
                  dir="rtl"
                  className="w-full resize-none rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg bg-slate-800 px-5 py-3 font-medium transition hover:bg-slate-700 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveUnit}
                disabled={saving}
                className="rounded-lg bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingUnit
                    ? "Update Unit"
                    : "Create Unit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
