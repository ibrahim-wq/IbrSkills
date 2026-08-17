import SubjectCard from "@/app/components/ui/SubjectCard";
import { prisma } from "@/lib/prisma";

export default async function CoursesPage() {
  const subjects = await prisma.subject.findMany({
    where: {
      isPublished: true,
    },
    orderBy: {
      createdAt: "asc",
    },
    select: {
      id: true,
      slug: true,
      nameEn: true,
      nameUr: true,
      descriptionEn: true,
      descriptionUr: true,
      icon: true,
      color: true,
    },
  });

  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="text-center text-5xl font-bold text-white">
          Explore Courses
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-center text-gray-400">
          Choose your subject and begin your learning journey with
          interactive lessons, simulations and quizzes.
        </p>

        {subjects.length > 0 ? (
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
              />
            ))}
          </div>
        ) : (
          <div className="mt-16 rounded-3xl border border-slate-700 bg-slate-900 p-10 text-center">
            <p className="text-gray-400">
              No published courses are available yet.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}