import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-[#10270d] py-24">
      <div className="mx-auto max-w-5xl px-6">

        <div className="rounded-3xl border border-[#C7E85A]/20 bg-[#173314] p-12 text-center">

          <h2 className="text-4xl font-bold text-white">
            Ready to Start Your Learning Journey?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Learn Mathematics, Physics and Artificial Intelligence through
            interactive simulations, educational games and an AI Tutor
            designed to help you truly understand concepts.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              href="/courses"
              className="rounded-xl bg-[#C7E85A] px-8 py-4 font-bold text-black transition hover:scale-105"
            >
              Explore Courses
            </Link>

            <Link
              href="/signup"
              className="rounded-xl border border-[#C7E85A] px-8 py-4 font-bold text-[#C7E85A] transition hover:bg-[#C7E85A] hover:text-black"
            >
              Get Started Free
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}