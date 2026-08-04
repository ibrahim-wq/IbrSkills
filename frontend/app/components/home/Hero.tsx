"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#071105]">

      {/* Background Glow */}

      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-lime-400/10 blur-3xl"></div>

      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-lime-300/10 blur-3xl"></div>

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-sm text-lime-300">
              🚀 Next Generation Learning Platform
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight text-white lg:text-7xl">
              Learn
              <span className="text-lime-400"> Mathematics</span>,
              <br />
              Physics &
              <span className="text-lime-400"> AI</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">
              Interactive simulations, AI Tutor, educational games,
              animations and visual learning designed to help students
              understand concepts instead of memorizing them.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">

              <Link
                href="/courses"
                className="rounded-xl bg-lime-400 px-8 py-4 font-bold text-black transition hover:scale-105"
              >
                Start Learning
              </Link>

              <Link
                href="/about"
                className="rounded-xl border border-lime-400 px-8 py-4 text-white transition hover:bg-lime-400 hover:text-black"
              >
                Explore Platform
              </Link>

            </div>

            <div className="mt-12 flex flex-wrap gap-8 text-gray-400">

              <div>
                <h3 className="text-3xl font-bold text-lime-400">
                  500+
                </h3>

                Lessons
              </div>

              <div>
                <h3 className="text-3xl font-bold text-lime-400">
                  200+
                </h3>

                Simulations
              </div>

              <div>
                <h3 className="text-3xl font-bold text-lime-400">
                  24/7
                </h3>

                AI Tutor
              </div>

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >

            <div className="flex h-[520px] w-[520px] items-center justify-center rounded-[40px] border border-lime-400/20 bg-[#10270d] shadow-2xl shadow-lime-400/10">

              <div className="text-center">

                <div className="text-8xl">
                  🌍
                </div>

                <h2 className="mt-6 text-3xl font-bold text-white">
                  Interactive Learning
                </h2>

                <p className="mt-4 px-10 text-gray-300">
                  Future home of AI simulations,
                  virtual laboratories,
                  educational games and 3D experiences.
                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}