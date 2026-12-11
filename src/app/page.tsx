import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import SectionHeading from "@/components/SectionHeading";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CursorDust from "@/components/CursorDust";

export default function Home() {
  return (
    <>
      <CursorDust />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Suspense
          fallback={
            <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:px-12" aria-busy="true">
              <SectionHeading title="Projects" subtitle="Live from my GitHub. Updated every hour." />
              <p className="text-[var(--muted)]">Loading projects...</p>
            </section>
          }
        >
          <Projects />
        </Suspense>
        <Skills />
        <Contact />
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <ScrollToTop />
    </>
  );
}
