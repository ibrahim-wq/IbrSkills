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
};

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSubjects() {
      try {
        const response = await fetch("/api/subjects");

        if (!response.ok) {
          throw new Error("Failed to load subjects");
        }

        const result = await response.json();

        setSubjects(result.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadSubjects();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Loading subjects...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 p-10 text-white">
      <h1 className="mb-8 text-4xl font-bold">
        Subjects
      </h1>

      {subjects.length === 0 ? (
        <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">
          No published subjects found.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              className="rounded-xl border border-slate-700 bg-slate-900 p-6 transition hover:border-blue-500"
            >
              <h2 className="text-2xl font-bold">
                {subject.nameEn}
              </h2>

              <p className="mt-1 text-slate-400">
                {subject.nameUr}
              </p>

              <p className="mt-4 text-slate-300">
                {subject.descriptionEn}
              </p>

              <p className="mt-4 text-sm text-blue-400">
                {subject.slug}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}