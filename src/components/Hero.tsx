"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Code2, Download, Mail, Sparkles, Terminal } from "lucide-react";
import { site, stats } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./Icons";

function useTyping(words: string[]) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i];
    const delay = !del && txt === w ? 1400 : del ? 40 : 80;
    const t = setTimeout(() => {
      if (!del && txt === w) setDel(true);
      else if (del && txt === "") {
        setDel(false);
        setI((i + 1) % words.length);
      } else setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [txt, del, i, words]);
  return txt;
}

const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const coreStack = ["React.js", "Next.js", "ASP.NET Core", "Spring Boot", "Node.js", "MySQL", "MongoDB", "Flutter"];

export default function Hero() {
  const typed = useTyping(site.roles);
  const social =
    "glass grid h-11 w-11 place-items-center rounded-full transition duration-300 hover:-translate-y-1 hover:border-[var(--a2)] hover:shadow-[0_0_24px_-4px_var(--a2)]";

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-12"
    >
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="blob left-[5%] top-[12%] h-80 w-80 bg-[var(--a1)]" aria-hidden="true" />
      <div
        className="blob bottom-[8%] right-[6%] h-96 w-96 bg-[var(--a2)]"
        style={{ animationDelay: "-6s" }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Intro & CTAs */}
        <motion.div
          className="text-center lg:col-span-7 lg:text-left"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={item} className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-1.5 text-xs font-medium backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[var(--muted)]">Available for Software Engineering Internships</span>
          </motion.div>

          <motion.p variants={item} className="text-base font-medium text-[var(--muted)] sm:text-lg">
            Hello, I’m
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-2 text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl xl:text-7xl"
          >
            <span className="grad-text">{site.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 h-9 text-xl font-semibold sm:text-2xl xl:text-3xl"
            aria-label={site.roles.join(", ")}
          >
            {typed}
            <span className="caret text-[var(--a2)]">|</span>
          </motion.p>

          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] lg:mx-0 sm:text-lg"
          >
            {site.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="grad-bg flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-6px_var(--a1)] transition duration-300 hover:scale-105 hover:shadow-[0_0_36px_-4px_var(--a2)] sm:text-base"
            >
              <Sparkles size={18} /> View Projects
            </a>
            <a
              href={site.cv}
              download
              className="glass flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition duration-300 hover:scale-105 hover:border-[var(--a2)] sm:text-base"
            >
              <Download size={18} /> Download CV
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex justify-center gap-3 lg:justify-start">
            <a
              className={social}
              href={`https://github.com/${site.github}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              className={social}
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a className={social} href={`mailto:${site.email}`} aria-label="Email">
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column: Developer Showcase Card */}
        <motion.div
          className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="grad-bg absolute -inset-1 rounded-[1.6rem] opacity-25 blur-2xl" aria-hidden="true" />
          <div className="glass relative overflow-hidden p-6 shadow-2xl sm:p-7">
            {/* Window bar */}
            <div className="mb-5 flex items-center justify-between border-b border-[var(--line)] pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
                <Terminal size={13} className="text-[var(--a2)]" /> hirusha.dev
              </span>
            </div>

            {/* Code snippet */}
            <div className="space-y-2 rounded-xl border border-[var(--line)] bg-black/20 p-4 font-mono text-xs leading-relaxed sm:text-sm">
              <p>
                <span className="text-[var(--a1)]">const</span>{" "}
                <span className="text-[var(--a2)]">engineer</span> = {"{"}
              </p>
              <p className="pl-4">
                <span className="text-[var(--muted)]">role:</span>{" "}
                <span className="text-emerald-400">&quot;Full-Stack Developer&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-[var(--muted)]">education:</span>{" "}
                <span className="text-emerald-400">&quot;BSc (Hons) Computing @ NIBM&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-[var(--muted)]">location:</span>{" "}
                <span className="text-emerald-400">&quot;{site.location}&quot;</span>,
              </p>
              <p>{"};"}</p>
            </div>

            {/* Core Stack */}
            <div className="mt-5">
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                <Code2 size={14} className="text-[var(--a2)]" /> Core Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-xs font-medium transition hover:border-[var(--a2)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Mini Stats */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--line)] pt-5">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="grad-text text-xl font-bold sm:text-2xl">{s.value}+</div>
                  <div className="mt-0.5 text-[11px] text-[var(--muted)]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[var(--muted)] transition hover:text-[var(--fg)]"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}
