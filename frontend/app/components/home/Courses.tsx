export default function Courses() {
  const courses = [
    {
      title: "Mathematics",
      lessons: "150+ Lessons",
      color: "bg-blue-500",
    },
    {
      title: "Physics",
      lessons: "180+ Lessons",
      color: "bg-green-500",
    },
    {
      title: "Artificial Intelligence",
      lessons: "120+ Lessons",
      color: "bg-purple-500",
    },
  ];

  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold text-white">
          Featured Courses
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">
          Start learning from our most popular courses.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.title}
              className="rounded-3xl border border-slate-700 bg-slate-900 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#C7E85A]"
            >
              <div className={`h-3 w-20 rounded-full ${course.color}`}></div>

              <h3 className="mt-6 text-2xl font-bold text-white">
                {course.title}
              </h3>

              <p className="mt-3 text-gray-400">
                {course.lessons}
              </p>

              <button className="mt-8 rounded-xl bg-[#C7E85A] px-6 py-3 font-semibold text-black hover:opacity-90">
                View Course
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}