import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

type SubjectItem = {
  id: string;
  slug: string;
};

type Lesson = {
  id: string;
};

type Unit = {
  id: string;
  titleEn: string;
  titleUr: string;
  lessons: Lesson[];
};

type Level = {
  id: string;
  titleEn: string;
  titleUr: string;
  units: Unit[];
};

type SubjectData = {
  id: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  levels: Level[];
};

async function getSubject(slug: string): Promise<SubjectData | null> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const subjectsRes = await fetch(`${baseUrl}/api/subjects`, {
    cache: "no-store",
  });

  if (!subjectsRes.ok) {
    return null;
  }

  const subjects = (await subjectsRes.json()).data;

  const subject = (subjects as SubjectItem[]).find(
    (item) => item.slug === slug
  );

  if (!subject) {
    return null;
  }

  const subjectRes = await fetch(
    `${baseUrl}/api/subjects/${subject.id}`,
    {
      cache: "no-store",
    }
  );

  if (!subjectRes.ok) {
    return null;
  }

  const result = await subjectRes.json();

  return result.data;
}

export default async function SubjectPage({ params }: Props) {
  const { slug } = await params;

  const subject = await getSubject(slug);

  if (!subject) {
    notFound();
  }

  return (
    <main className="max-w-6xl mx-auto p-8">
      <section className="mb-10">
        <h1 className="text-4xl font-bold">{subject.nameEn}</h1>
        <h2 className="text-2xl mt-2">{subject.nameUr}</h2>
        <p className="mt-4 text-slate-600">{subject.descriptionEn}</p>
      </section>

      <div className="space-y-8">
        {subject.levels.map((level) => (
          <section
            key={level.id}
            className="border rounded-2xl bg-white shadow-sm p-6"
          >
            <h3 className="text-2xl font-bold">{level.titleEn}</h3>
            <h4 className="text-lg text-slate-500">{level.titleUr}</h4>

            <div className="mt-6 space-y-4">
              {level.units.map((unit) => (
                <div
                  key={unit.id}
                  className="border rounded-xl p-5 flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xl font-semibold">{unit.titleEn}</h4>
                    <p className="text-slate-500">{unit.titleUr}</p>
                    <p className="text-sm text-slate-400 mt-2">
                      {unit.lessons.length} Lessons
                    </p>
                  </div>

                  <Link
                    href={`/units/${unit.id}`}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Open
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}