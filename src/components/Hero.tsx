"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, GraduationCap, Mail, MapPin } from "lucide-react";
import { education, site, stats } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./Icons";

function useTyping(words: string[]) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState(words[0] ?? "");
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

export default function Hero() {
  const typed = useTyping(site.roles);
  const coreSkills = ["React.js", "Next.js", "ASP.NET / C#", "Spring Boot / Java", "Node.js / Express", "MySQL"];
  const social = "glass grid h-10 w-10 place-items-center rounded-full transition duration-300 hover:-translate-y-1 hover:border-[var(--a2)]";

  return (
    <section
      id="home"
      className="relative isolate min-h-screen overflow-hidden bg-[var(--bg)] px-4 pb-12 pt-28 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(255,255,255,0.07),transparent_58%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-[var(--a1)] opacity-[0.08] blur-[120px]" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1800px]">
        <motion.div
          className="mb-9 sm:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--a1)]">
            Portfolio <span className="px-2 text-[var(--muted)]">/</span> Software Engineer
          </p>
          <h1 className="mt-4 flex flex-col text-[clamp(2.75rem,10.5vw,10.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.075em] sm:flex-row sm:flex-wrap sm:gap-x-5">
            {site.name.split(" ").map((part, index) => (
              <span key={part} className={index === 0 ? "text-[var(--fg)]" : "text-[var(--muted)]"}>
                {part}
              </span>
            ))}
          </h1>
          <p className="mt-4 flex min-h-7 items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] sm:text-base">
            <span className="h-2 w-2 rounded-full bg-[var(--a1)] shadow-[0_0_14px_var(--a1)]" />
            <span>{typed}</span>
            <span className="caret text-[var(--a1)]">|</span>
          </p>
        </motion.div>

        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:gap-7">
          <motion.article
            className="glass flex flex-col justify-between p-5 sm:p-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--a1)]">Developer profile</p>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)] sm:text-base">{site.tagline}</p>
              <div className="mt-6 grid grid-cols-3 gap-2 border-y border-[var(--line)] py-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xl font-bold text-[var(--a1)] sm:text-2xl">{stat.value}+</p>
                    <p className="mt-1 text-[10px] leading-tight text-[var(--muted)] sm:text-xs">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--a1)] px-4 py-2.5 text-sm font-bold text-[#182018] transition hover:-translate-y-0.5 hover:bg-[var(--a2)]"
              >
                View projects <ArrowUpRight size={16} />
              </a>
              <a
                href={site.cv}
                download
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--a1)]"
              >
                <Download size={15} /> CV
              </a>
            </div>
            <div className="mt-5 flex gap-2">
              <a className={social} href={`https://github.com/${site.github}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubIcon className="h-4 w-4" />
              </a>
              <a className={social} href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a className={social} href={`mailto:${site.email}`} aria-label="Email">
                <Mail size={17} />
              </a>
            </div>
          </motion.article>

          <motion.aside
            className="glass flex flex-col justify-between gap-6 p-5 sm:p-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
          >
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--a1)]">
                <GraduationCap size={15} /> Education
              </p>
              <h2 className="mt-3 text-lg font-semibold leading-snug">{education[0].degree}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{education[0].school}</p>
              <p className="mt-2 text-xs font-medium text-[var(--muted)]">{education[0].period}</p>
            </div>

            <div className="border-t border-[var(--line)] pt-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--a1)]">Core skills</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {coreSkills.map((skill) => (
                  <span key={skill} className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-medium text-[var(--fg)]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--line)] pt-5">
              <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                <span className="h-2 w-2 rounded-full bg-[var(--a1)] shadow-[0_0_10px_var(--a1)]" />
                Open to internships
              </p>
              <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                <MapPin size={16} className="text-[var(--a1)]" />
                {site.location}
              </p>
            </div>
          </motion.aside>
        </div>
      </div>

      <p className="absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-180 text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--muted)] [writing-mode:vertical-rl] lg:block">
        Full-stack developer · Sri Lanka
      </p>
      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-[var(--muted)] transition hover:text-[var(--a1)] md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}
