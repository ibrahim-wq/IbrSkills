import Link from "next/link";
import { getSubjects } from "@/services/subject.service";

export default async function SubjectsPage() {
  const result = await getSubjects();

  const subjects = result.data;

  return (
    <main className="max-w-7xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-10">
        IbrSkills Subjects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <Link
            key={subject.id}
            href={`/subjects/${subject.id}`}
            className="block rounded-xl border p-6 shadow-sm hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-bold">
              {subject.nameEn}
            </h2>

            <p className="mt-3 text-gray-600">
              {subject.descriptionEn}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}