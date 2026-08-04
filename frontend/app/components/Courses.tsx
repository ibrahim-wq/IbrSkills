const courses = [
  {
    title: "Mathematics",
    level: "Beginner",
    lessons: "120 Lessons",
    color: "bg-green-600",
  },
  {
    title: "Physics",
    level: "Intermediate",
    lessons: "95 Lessons",
    color: "bg-blue-600",
  },
  {
    title: "Artificial Intelligence",
    level: "Advanced",
    lessons: "150 Lessons",
    color: "bg-purple-600",
  },
];

export default function Courses() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-blue-400">
            Courses
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white">
            Start Your Learning Journey
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-gray-400">
            Learn through interactive lessons, simulations,
            quizzes and real projects.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {courses.map((course) => (

            <div
              key={course.title}
              className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 transition hover:-translate-y-2 hover:shadow-xl"
            >

              <div className={`h-48 ${course.color}`} />

              <div className="p-8">

                <span className="rounded-full bg-slate-700 px-3 py-1 text-sm">
                  {course.level}
                </span>

                <h3 className="mt-5 text-2xl font-bold text-white">
                  {course.title}
                </h3>

                <p className="mt-3 text-gray-400">
                  {course.lessons}
                </p>

                <button className="mt-8 w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-700">
                  Start Learning
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}