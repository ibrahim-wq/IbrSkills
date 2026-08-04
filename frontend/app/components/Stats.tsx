const stats = [
  {
    number: "10,000+",
    label: "Students",
  },
  {
    number: "500+",
    label: "Lessons",
  },
  {
    number: "100+",
    label: "Simulations",
  },
  {
    number: "24/7",
    label: "AI Tutor",
  },
];

export default function Stats() {
  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center"
          >
            <h2 className="text-4xl font-bold text-blue-400">
              {item.number}
            </h2>

            <p className="mt-3 text-gray-400">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}