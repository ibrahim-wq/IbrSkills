"use client";

import { useLanguage } from "@/app/LanguageProvider";
import { subjects } from "@/data/subjects";

export default function Subjects() {
  const { language } = useLanguage();

  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-center text-4xl font-bold text-white">
          {language === "ur"
            ? "مضامین دریافت کریں"
            : "Explore Subjects"}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-center text-gray-300">
          {language === "ur"
            ? "اپنا تعلیمی راستہ منتخب کریں اور تصورات کو سمیولیشنز، AI، اینیمیشنز اور انٹرایکٹو اسباق کے ذریعے سیکھیں۔"
            : "Choose your learning path and experience concepts through simulations, AI, animations and interactive lessons."}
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
                {language === "ur"
                  ? subject.nameUr
                  : subject.nameEn}
              </h3>

              <p className="mt-4 text-gray-300">
                {language === "ur"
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