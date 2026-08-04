const faqs = [
  {
    question: "Is IbrSkills free?",
    answer: "Many lessons will be free, with premium advanced content available later.",
  },
  {
    question: "Can I learn from zero?",
    answer: "Yes. Every course starts from beginner level.",
  },
  {
    question: "Will simulations be interactive?",
    answer: "Yes. Students will be able to change values and see live results.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto max-w-5xl px-6">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-widest text-blue-400">
            FAQ
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white">
            Frequently Asked Questions
          </h2>

        </div>

        <div className="mt-16 space-y-6">

          {faqs.map((faq) => (

            <div
              key={faq.question}
              className="rounded-xl border border-slate-700 bg-slate-800 p-6"
            >

              <h3 className="text-xl font-semibold text-white">
                {faq.question}
              </h3>

              <p className="mt-3 text-gray-400">
                {faq.answer}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}