"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-lime-400/10 bg-[#071105]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-400 font-black text-black shadow-lg shadow-lime-400/30">
            I
          </div>

          <span className="text-2xl font-bold text-white">
            IbrSkills
          </span>
        </Link>

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="relative text-gray-300 transition hover:text-lime-400"
            >
              {item.name}

              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-lime-400 transition-all duration-300 hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}

        <Link
          href="/login"
          className="hidden rounded-xl bg-lime-400 px-6 py-3 font-semibold text-black transition hover:scale-105 hover:bg-lime-300 md:block"
        >
          Get Started
        </Link>

        {/* Mobile Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="border-t border-lime-400/10 bg-[#071105] md:hidden"
          >

            <nav className="flex flex-col p-6">

              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-gray-300 transition hover:text-lime-400"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href="/login"
                className="mt-4 rounded-xl bg-lime-400 py-3 text-center font-semibold text-black"
              >
                Get Started
              </Link>

            </nav>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.header>
  );
}