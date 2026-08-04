export default function Features() {
  const features = [
    {
      number: "01",
      title: "Watch it Move",
      desc: "Understand concepts through beautiful animations and interactive simulations.",
    },
    {
      number: "02",
      title: "Change it Yourself",
      desc: "Modify values, experiment freely and instantly see the results.",
    },
    {
      number: "03",
      title: "Hear it Explained",
      desc: "Learn from an AI Tutor with voice explanations and step-by-step guidance.",
    },
  ];

  return (
    <section className="bg-[#0d1f0a] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold text-white">
          Why Choose IbrSkills?
        </h2>

        <p className="mx-auto mt-5 max-w-3xl text-center text-gray-300">
          Learning should be interactive, visual and practical. We help you
          understand concepts instead of memorizing them.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {features.map((feature) => (
            <div
              key={feature.number}
              className="rounded-3xl border border-[#C7E85A]/20 bg-[#173314] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#C7E85A] hover:shadow-xl hover:shadow-[#C7E85A]/10"
            >
              <span className="text-5xl font-extrabold text-[#C7E85A]">
                {feature.number}
              </span>

              <h3 className="mt-6 text-2xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-300">
                {feature.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}