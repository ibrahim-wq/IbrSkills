export default function Subjects() {
  const subjects = [
    {
      title: "Mathematics",
      desc: "Understand concepts through interactive graphs, animations and AI explanations.",
      icon: "📐",
    },
    {
      title: "Physics",
      desc: "Learn Physics using real-world simulations and experiments.",
      icon: "⚛️",
    },
    {
      title: "Artificial Intelligence",
      desc: "Build intelligent systems with practical AI projects.",
      icon: "🤖",
    },
  ];

  return (
    <section className="bg-[#10270d] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-4xl font-bold text-white">
          Explore Subjects
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-300">
          Learn with simulations, AI, animations and interactive lessons.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {subjects.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#C7E85A]/20 bg-[#173314] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C7E85A] hover:shadow-xl"
            >
              <div className="text-5xl">{item.icon}</div>

              <h3 className="mt-6 text-2xl font-bold text-[#C7E85A]">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}