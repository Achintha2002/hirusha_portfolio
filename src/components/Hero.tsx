"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Download, Mail, MapPin, Sparkles } from "lucide-react";
import { site } from "@/data/site";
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

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-12 md:gap-10">
        <motion.div
          className="text-center md:col-span-7 md:text-left"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={item} className="mb-5 inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-1.5 text-left text-xs font-medium backdrop-blur-md">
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
            className="mt-2 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl"
          >
            <span className="grad-text">{site.name}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 min-h-9 text-xl font-semibold sm:text-2xl xl:text-3xl"
            aria-label={site.roles.join(", ")}
          >
            {typed}
            <span className="caret text-[var(--a2)]">|</span>
          </motion.p>

          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg md:mx-0"
          >
            {site.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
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

          <motion.div variants={item} className="mt-8 flex justify-center gap-3 md:justify-start">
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

        <motion.div
          className="relative mx-auto w-full max-w-sm md:col-span-5 md:max-w-none"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="grad-bg absolute -inset-3 rounded-[2.2rem] opacity-25 blur-2xl" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--card)] shadow-2xl">
            <Image
              src="/profile.jpg"
              alt={`Portrait of ${site.name}`}
              fill
              sizes="(max-width: 768px) 80vw, (max-width: 1280px) 40vw, 480px"
              priority
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/5 to-slate-950/10" aria-hidden="true" />
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/40 px-3 py-2 text-xs font-medium text-white backdrop-blur-md sm:left-5 sm:top-5 sm:text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities
            </div>
            <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
              <p className="text-sm font-medium text-white/75">{site.role}</p>
              <p className="mt-1 text-2xl font-semibold text-white sm:text-3xl">{site.roles[1]}</p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-white/75">
                <MapPin size={15} aria-hidden="true" />
                {site.location}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-[var(--muted)] transition hover:text-[var(--fg)] md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}
