export default function FAQ() {
  const faqs = [
    {
      question: "What is IbrSkills?",
      answer:
        "IbrSkills is an AI-powered learning platform for Mathematics, Physics, Artificial Intelligence, and interactive education.",
    },
    {
      question: "Can I learn from beginner level?",
      answer:
        "Yes. Every course is designed from beginner to advanced with step-by-step explanations.",
    },
    {
      question: "Do I need any special software?",
      answer:
        "No. Most lessons work directly in your browser. Some advanced lessons may recommend free tools.",
    },
    {
      question: "Will there be interactive simulations?",
      answer:
        "Yes. IbrSkills includes interactive simulations, animations, educational games, and AI-powered explanations.",
    },
  ];

  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-5xl px-6">

        <h2 className="text-center text-4xl font-bold text-white">
          Frequently Asked Questions
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-400">
          Answers to the most common questions about IbrSkills.
        </p>

        <div className="mt-16 space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-slate-700 bg-slate-900 p-6"
            >
              <h3 className="text-xl font-semibold text-[#C7E85A]">
                {faq.question}
              </h3>

              <p className="mt-3 leading-7 text-gray-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}