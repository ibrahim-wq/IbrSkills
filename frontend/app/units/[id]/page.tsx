import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

type Lesson = {
  id: string;
  slug: string;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  estimatedMinutes: number;
};

type UnitData = {
  id: string;
  titleEn: string;
  titleUr: string;
  lessons: Lesson[];
};

async function getUnit(id: string): Promise<UnitData | null> {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const response = await fetch(`${baseUrl}/api/units/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const result = await response.json();

  return result.data;
}

export default async function UnitPage({
  params,
}: Props) {
  const { id } = await params;

  const unit = await getUnit(id);

  if (!unit) {
    notFound();
  }

  return (
    <main className="max-w-6xl mx-auto p-8">
      <section className="mb-10">
        <h1 className="text-4xl font-bold">
          {unit.titleEn}
        </h1>

        <h2 className="text-2xl mt-2">
          {unit.titleUr}
        </h2>
      </section>

      <div className="space-y-5">
        {unit.lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="border rounded-xl p-6 flex items-center justify-between"
          >
            <div>
              <h3 className="text-xl font-semibold">
                {lesson.titleEn}
              </h3>

              <p className="text-slate-500">
                {lesson.titleUr}
              </p>

              <p className="mt-2 text-sm text-slate-400">
                {lesson.descriptionEn}
              </p>

              <p className="mt-2 text-sm">
                ⏱ {lesson.estimatedMinutes} min
              </p>
            </div>

            <Link
              href={`/lessons/${lesson.id}`}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              Open Lesson
            </Link>
          </div>
        ))}

        {unit.lessons.length === 0 && (
          <div className="rounded-xl border border-dashed p-8 text-center">
            No lessons found.
          </div>
        )}
      </div>
    </main>
  );
}