export default function Testimonials() {
  const testimonials = [
    {
      name: "Ali Hassan",
      role: "Student",
      review:
        "I finally understood Physics through interactive simulations. Learning has never been this enjoyable.",
    },
    {
      name: "Fatima Noor",
      role: "College Student",
      review:
        "The AI Tutor explains concepts in a way that makes difficult topics feel simple.",
    },
    {
      name: "Ahmed Raza",
      role: "Teacher",
      review:
        "IbrSkills is an excellent platform for visual learning. My students stay engaged throughout the lesson.",
    },
  ];

  return (
    <section className="bg-[#0d1f0a] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold text-white">
          What Our Learners Say
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-center text-gray-300">
          Thousands of learners are improving their skills with IbrSkills.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-[#C7E85A]/20 bg-[#173314] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C7E85A]"
            >
              <p className="italic leading-7 text-gray-300">
                "{item.review}"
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