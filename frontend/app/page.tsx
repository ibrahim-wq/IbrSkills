import Navbar from "./components/Navbar";
import Hero from "./components/home/Hero";
import Stats from "./components/home/Stats";
import Subjects from "./components/home/Subjects";
import Features from "./components/home/Features";
import Courses from "./components/home/Courses";
import Testimonials from "./components/home/Testimonials";
import CTA from "./components/home/CTA";
import Footer from "./components/home/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Subjects />
      <Features />
      <Courses />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}