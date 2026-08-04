import { currentLanguage } from "@/lib/language";
import { subjects } from "@/data/subjects";

export default function Subjects() {
  return (
    <section className="bg-[#10270d] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-4xl font-bold text-white">
          Explore Subjects
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-center text-gray-300">
          Choose your learning path and experience concepts through
          simulations, AI, animations and interactive lessons.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              className="rounded-3xl border border-[#C7E85A]/20 bg-[#173314] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C7E85A] hover:shadow-2xl hover:shadow-lime-400/10"
            >
              <div className="text-6xl">
                {subject.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#C7E85A]">
                {currentLanguage === "ur"
                  ? subject.nameUr
                  : subject.nameEn}
              </h3>

              <p className="mt-4 text-gray-300">
                {currentLanguage === "ur"
                  ? subject.descriptionUr
                  : subject.descriptionEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}