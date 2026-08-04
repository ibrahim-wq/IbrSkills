import Link from "next/link";
import { getSubject } from "@/services/subject.service";

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const result = await getSubject(id);

  const subject = result.data;

  return (
    <main className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold">
        {subject.nameEn}
      </h1>

      <p className="mt-4 text-gray-600">
        {subject.descriptionEn}
      </p>

      <div className="mt-10">
        {subject.levels.map((level: any) => (
          <div
            key={level.id}
            className="border rounded-lg p-6 mb-6"
          >
            <h2 className="text-2xl font-bold">
              {level.titleEn}
            </h2>

            {level.units.map((unit: any) => (
              <div key={unit.id} className="mt-4 ml-6">
                <h3 className="font-semibold">
                  {unit.titleEn}
                </h3>

                <ul className="list-disc ml-6 mt-2">
                  {unit.lessons.map((lesson: any) => (
                    <li key={lesson.id}>
                      {lesson.titleEn}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}