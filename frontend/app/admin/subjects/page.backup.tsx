"use client";

import { useEffect, useState } from "react";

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

export default function AdminSubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    slug: "",
    nameEn: "",
    nameUr: "",
    descriptionEn: "",
    descriptionUr: "",
    color: "#2563eb",
    icon: "book",
  });

  async function loadSubjects() {
    try {
      setLoading(true);

      const response = await fetch("/api/admin/subjects");

      if (!response.ok) {
        throw new Error("Failed to load subjects");
      }

      const data = await response.json();

      setSubjects(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function createSubject() {
    if (!form.nameEn.trim() || !form.slug.trim()) {
      alert("English Name and Slug are required.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch("/api/admin/subjects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to create subject");
      }

      setShowModal(false);

      setForm({
        slug: "",
        nameEn: "",
        nameUr: "",
        descriptionEn: "",
        descriptionUr: "",
        color: "#2563eb",
        icon: "book",
      });

      await loadSubjects();
    } catch (error) {
      console.error(error);
      alert("Failed to create subject.");
    } finally {
      setSaving(false);
    }
  }
  async function deleteSubject(id: string) {
    const confirmed = confirm("Are you sure you want to delete this subject?");

    if (!confirmed) return;

    try {
      const response = await fetch(`/api/admin/subjects/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete subject");
      }

      await loadSubjects();
    } catch (error) {
      console.error(error);
      alert("Failed to delete subject.");
    }
  }

  useEffect(() => {
    const init = async () => {
      await loadSubjects();
    };

    void init();
  }, []);

  if (loading) {
    return (
      <div className="p-8 text-xl text-white">
        Loading subjects...
      </div>
    );
  }

  return (
    <div className="space-y-6 p-8 text-white">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Subjects</h1>

        <button
          onClick={() => setShowModal(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium hover:bg-blue-700"
        >
          + New Subject
        </button>
      </div>

      {/* Subjects List */}
      <div className="space-y-4">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="rounded-xl border border-slate-700 bg-slate-900 p-5"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <h2 className="text-xl font-semibold">
                  {subject.nameEn}
                </h2>

                <p className="text-sm text-slate-400">
                  {subject.nameUr}
                </p>

                <p className="text-sm text-blue-400">
                  {subject.slug}
                </p>

                <p className="text-slate-300">
                  {subject.descriptionEn}
                </p>

                <span
                  className={`inline-block rounded px-2 py-1 text-xs font-medium ${subject.isPublished
                    ? "bg-green-600"
                    : "bg-red-600"
                    }`}
                >
                  {subject.isPublished ? "Published" : "Draft"}
                </span>
              </div>

              <div className="flex gap-2">
                <button className="rounded bg-yellow-600 px-3 py-2 hover:bg-yellow-700">
                  Edit
                </button>

                <button
                  onClick={() => deleteSubject(subject.id)}
                  className="rounded bg-red-600 px-3 py-2 hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}

        {subjects.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-700 p-8 text-center text-slate-400">
            No subjects found.
          </div>
        )}
      </div>

      {/* Modal Popup */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="w-full max-w-2xl rounded-xl bg-slate-900 p-6">
            <h2 className="mb-6 text-2xl font-bold">Create Subject</h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                className="rounded bg-slate-800 p-3"
                placeholder="English Name"
                value={form.nameEn}
                onChange={(e) =>
                  setForm({
                    ...form,
                    nameEn: e.target.value,
                  })
                }
              />

              <input
                className="rounded bg-slate-800 p-3"
                placeholder="Urdu Name"
                value={form.nameUr}
                onChange={(e) =>
                  setForm({
                    ...form,
                    nameUr: e.target.value,
                  })
                }
              />

              <input
                className="col-span-2 rounded bg-slate-800 p-3"
                placeholder="Slug"
                value={form.slug}
                onChange={(e) =>
                  setForm({
                    ...form,
                    slug: e.target.value,
                  })
                }
              />

              <textarea
                className="rounded bg-slate-800 p-3"
                placeholder="Description EN"
                value={form.descriptionEn}
                onChange={(e) =>
                  setForm({
                    ...form,
                    descriptionEn: e.target.value,
                  })
                }
              />

              <textarea
                className="rounded bg-slate-800 p-3"
                placeholder="Description UR"
                value={form.descriptionUr}
                onChange={(e) =>
                  setForm({
                    ...form,
                    descriptionUr: e.target.value,
                  })
                }
              />

              <input
                className="rounded bg-slate-800 p-3"
                placeholder="Color"
                value={form.color}
                onChange={(e) =>
                  setForm({
                    ...form,
                    color: e.target.value,
                  })
                }
              />

              <input
                className="rounded bg-slate-800 p-3"
                placeholder="Icon"
                value={form.icon}
                onChange={(e) =>
                  setForm({
                    ...form,
                    icon: e.target.value,
                  })
                }
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="rounded bg-slate-700 px-4 py-2"
              >
                Cancel
              </button>

              <button

                onClick={createSubject}
                disabled={saving}
                className="rounded bg-blue-600 px-4 py-2"
              >
                {saving ? "Saving..." : "Save Subject"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}