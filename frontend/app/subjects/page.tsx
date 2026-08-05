import Link from "next/link";

async function getSubjects() {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const res = await fetch(`${baseUrl}/api/subjects`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  const result = await res.json();

  return result.data;
}

export default async function SubjectsPage() {
  const subjects = await getSubjects();

  return (
    <main className="max-w-6xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-8">
        IbrSkills Academy
      </h1>

      <h2 className="text-2xl mb-6">
        Choose Your Subject
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {subjects.map((subject: any) => (

          <Link
            key={subject.id}
            href={`/subjects/${subject.slug}`}
          >

            <div className="border rounded-xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer bg-white h-full">

              <h3 className="text-2xl font-bold">
                {subject.nameEn}
              </h3>

              <h4 className="text-xl mt-2">
                {subject.nameUr}
              </h4>

              <p className="mt-4 text-slate-600">
                {subject.descriptionEn}
              </p>

            </div>

          </Link>

        ))}

      </div>

    </main>
  );
}