"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong py-3 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.45)]" : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        {/* Brand */}
        <a href="#home" className="group flex items-center gap-3">
          <span className="grad-bg grid h-10 w-10 place-items-center rounded-xl text-sm font-bold text-white shadow-[0_0_24px_-6px_var(--a1)] transition-transform duration-300 group-hover:scale-105">
            {site.initials}
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="text-sm font-bold tracking-tight text-[var(--fg)]">{site.name}</span>
            <span className="text-[11px] text-[var(--muted)]">Full-Stack Developer</span>
          </span>
        </a>

        {/* Center Navigation Dock */}
        <nav
          aria-label="Main"
          className="glass hidden items-center gap-0.5 rounded-full px-2 py-1.5 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.3)] lg:flex"
        >
          {navLinks.map((l) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={`relative rounded-full px-2.5 py-1.5 text-sm font-medium transition-colors duration-200 lg:px-4 ${
                  isActive ? "text-white" : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="grad-bg absolute inset-0 -z-10 rounded-full shadow-[0_0_20px_-4px_var(--a2)]"
                  />
                )}
                {l.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="grad-bg hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold text-white shadow-[0_0_24px_-6px_var(--a1)] transition duration-300 hover:scale-105 hover:shadow-[0_0_28px_-4px_var(--a2)] sm:inline-flex"
          >
            Hire Me <ArrowUpRight size={14} />
          </a>
          <ThemeToggle />
          <button
            className="glass grid h-9 w-9 place-items-center rounded-full lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 right-0 z-50 flex w-72 max-w-[calc(100vw-1rem)] flex-col gap-2 border-l border-[var(--line)] bg-[var(--bg)] p-6 shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="grad-text text-lg font-bold">{site.name}</span>
                <button
                  className="glass grid h-9 w-9 place-items-center rounded-full"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                    active === l.id
                      ? "grad-bg text-white shadow-[0_0_20px_-6px_var(--a1)]"
                      : "text-[var(--muted)] hover:bg-[var(--card)] hover:text-[var(--fg)]"
                  }`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="grad-bg mt-4 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white"
              >
                Hire Me <ArrowUpRight size={16} />
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
