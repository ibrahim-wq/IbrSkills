export default function Footer() {
  return (
    <footer className="border-t border-[#C7E85A]/10 bg-[#081406] py-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-4">

        <div>
          <h2 className="text-2xl font-bold text-[#C7E85A]">
            IbrSkills
          </h2>

          <p className="mt-4 leading-7 text-gray-400">
            AI-powered education platform for Mathematics, Physics,
            Artificial Intelligence and interactive learning.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Learn
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Mathematics</li>
            <li>Physics</li>
            <li>Artificial Intelligence</li>
            <li>Simulations</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Company
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>About</li>
            <li>Courses</li>
            <li>Contact</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Legal
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookies</li>
            <li>Support</li>
          </ul>
        </div>

      </div>

      <div className="mt-12 border-t border-[#C7E85A]/10 pt-8 text-center text-gray-500">
        © 2026 IbrSkills. All rights reserved.
      </div>
    </footer>
  );
}