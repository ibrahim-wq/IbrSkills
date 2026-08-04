"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Atom,
  BrainCircuit,
  Globe,
} from "lucide-react";

const stats = [
  {
    icon: GraduationCap,
    number: "500+",
    title: "Interactive Lessons",
  },
  {
    icon: Atom,
    number: "200+",
    title: "Physics Simulations",
  },
  {
    icon: BrainCircuit,
    number: "24/7",
    title: "AI Tutor",
  },
  {
    icon: Globe,
    number: "Global",
    title: "Multi-Language",
  },
];

export default function Stats() {
  return (
    <section className="bg-[#081306] py-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -8,
              }}
              className="rounded-3xl border border-lime-400/10 bg-[#10270d] p-8"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-400/10">

                <Icon
                  size={34}
                  className="text-lime-400"
                />

              </div>

              <h2 className="mt-8 text-5xl font-bold text-white">
                {item.number}
              </h2>

              <p className="mt-4 text-gray-400">
                {item.title}
              </p>

            </motion.div>
          );
        })}

      </div>
    </section>
  );
}