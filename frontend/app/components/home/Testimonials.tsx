export default function Testimonials() {
  const testimonials = [
    {
      name: "Ali Hassan",
      role: "Mathematics Student",
      review:
        "The interactive simulations helped me understand concepts that I struggled with for months.",
    },
    {
      name: "Fatima Noor",
      role: "Physics Student",
      review:
        "Learning Physics became enjoyable because I could actually see every concept in action.",
    },
    {
      name: "Ahmed Raza",
      role: "AI Learner",
      review:
        "The AI explanations are simple, practical, and much easier to understand than textbooks.",
    },
  ];

  return (
    <section className="bg-[#0d1f0a] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-4xl font-bold text-white">
          What Our Students Say
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-center text-gray-300">
          Thousands of learners are building confidence through interactive education.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-[#C7E85A]/20 bg-[#173314] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#C7E85A]"
            >
              <div className="text-5xl">⭐⭐⭐⭐⭐</div>

              <p className="mt-6 text-gray-300 leading-7">
                &ldquo;{item.review}&rdquo;
              </p>

              <h3 className="mt-8 text-xl font-bold text-[#C7E85A]">
                {item.name}
              </h3>

              <p className="text-gray-400">
                {item.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}