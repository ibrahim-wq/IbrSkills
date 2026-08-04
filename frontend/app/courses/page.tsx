
import SubjectCard from "@/app/components/ui/SubjectCard";
import { subjects } from "@/data/subjects";

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-[#0d1f0a] py-20">

      <div className="mx-auto max-w-7xl px-6">

        <h1 className="text-center text-5xl font-bold text-white">
          Explore Courses
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-center text-gray-400">
          Choose your subject and begin your learning journey with
          AI-powered lessons, simulations and quizzes.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {subjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
            />
          ))}

        </div>

      </div>
    </main>
  );
}