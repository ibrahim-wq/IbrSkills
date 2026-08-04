import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#C7E85A]/10 bg-[#081306]">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-bold text-[#C7E85A]">
              IbrSkills
            </h2>

            <p className="mt-4 leading-7 text-gray-400">
              Learn Mathematics, Physics and Artificial Intelligence
              through interactive simulations, animations and AI-powered
              learning.
            </p>

          </div>

          {/* Learn */}

          <div>

            <h3 className="mb-5 text-xl font-semibold text-white">
              Learn
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <Link href="/courses">Courses</Link>
              </li>

              <li>
                <Link href="/simulations">Simulations</Link>
              </li>

              <li>
                <Link href="/ai-tutor">AI Tutor</Link>
              </li>

            </ul>

          </div>

          {/* Company */}

          <div>

            <h3 className="mb-5 text-xl font-semibold text-white">
              Company
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <Link href="/about">About</Link>
              </li>

              <li>
                <Link href="/contact">Contact</Link>
              </li>

              <li>
                <Link href="/privacy">Privacy</Link>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-5 text-xl font-semibold text-white">
              Connect
            </h3>

            <p className="text-gray-400">
              support@ibrskills.com
            </p>

            <p className="mt-2 text-gray-400">
              Building the Future of Interactive Learning.
            </p>

          </div>

        </div>

        <div className="mt-16 border-t border-[#C7E85A]/10 pt-8 text-center text-gray-500">

          © 2026 IbrSkills. All Rights Reserved.

        </div>

      </div>
    </footer>
  );
}