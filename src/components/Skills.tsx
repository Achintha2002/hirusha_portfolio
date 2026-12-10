"use client";
import { motion } from "framer-motion";
import { Database, Layout, Server, Smartphone, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import { learning, skillGroups } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type ThemeAccent = {
  icon: LucideIcon;
  grad: string;
  glow: string;
  badge: string;
  subtitle: string;
};

const accents: Record<string, ThemeAccent> = {
  Frontend: {
    icon: Layout,
    grad: "from-cyan-400 to-indigo-500",
    glow: "group-hover:shadow-[0_0_40px_-10px_rgba(6,182,212,0.45)]",
    badge: "text-cyan-400 border-cyan-400/30 bg-cyan-400/10",
    subtitle: "UI & Interactive Web",
  },
  Backend: {
    icon: Server,
    grad: "from-violet-500 to-fuchsia-500",
    glow: "group-hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.45)]",
    badge: "text-violet-400 border-violet-400/30 bg-violet-400/10",
    subtitle: "APIs & Architecture",
  },
  Databases: {
    icon: Database,
    grad: "from-emerald-400 to-teal-500",
    glow: "group-hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.45)]",
    badge: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
    subtitle: "Data & Persistence",
  },
  "Mobile & Tools": {
    icon: Smartphone,
    grad: "from-amber-400 to-rose-500",
    glow: "group-hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.45)]",
    badge: "text-amber-400 border-amber-400/30 bg-amber-400/10",
    subtitle: "Cross-Platform & DevOps",
  },
};

function tierLabel(level: number) {
  if (level >= 85) return "Core";
  if (level >= 75) return "Strong";
  return "Growing";
}

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
      <SectionHeading title="Skills" subtitle="Technologies and tools I use to craft full-stack experiences." />

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {skillGroups.map((g, gi) => {
          const theme = accents[g.title] ?? {
            icon: Wrench,
            grad: "from-indigo-500 to-cyan-400",
            glow: "group-hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.45)]",
            badge: "text-indigo-400 border-indigo-400/30 bg-indigo-400/10",
            subtitle: "Engineering Stack",
          };
          const Icon = theme.icon;

          return (
            <Reveal key={g.title} delay={gi * 0.08}>
              <div
                className={`glass group relative h-full overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 sm:p-7 ${theme.glow}`}
              >
                {/* Top accent bar */}
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.grad} opacity-80`} />

                {/* Card Header */}
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${theme.grad} text-white shadow-lg transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight sm:text-xl">{g.title}</h3>
                      <p className="text-xs text-[var(--muted)]">{theme.subtitle}</p>
                    </div>
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${theme.badge}`}>
                    {g.items.length} Skills
                  </span>
                </div>

                {/* Skill Bars */}
                <ul className="space-y-4">
                  {g.items.map(([name, level]) => (
                    <li key={name} className="rounded-xl border border-transparent p-2 transition hover:border-[var(--line)] hover:bg-white/[0.02]">
                      <div className="mb-2 flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-[var(--fg)]">{name}</span>
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-[var(--line)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                            {tierLabel(level)}
                          </span>
                          <span className="font-mono text-xs font-semibold text-[var(--fg)]">{level}%</span>
                        </div>
                      </div>
                      <div
                        className="relative h-2.5 overflow-hidden rounded-full bg-[var(--line)]"
                        role="progressbar"
                        aria-valuenow={level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={name}
                      >
                        <motion.div
                          className={`relative h-full rounded-full bg-gradient-to-r ${theme.grad}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        >
                          <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white/90 shadow-[0_0_8px_#fff]" />
                        </motion.div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Currently Learning Banner */}
      <Reveal className="mt-10" delay={0.15}>
        <div className="glass relative overflow-hidden p-6 sm:p-7">
          <div className="grad-bg absolute inset-y-0 left-0 w-1.5" aria-hidden="true" />
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="grad-bg grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-md">
                <Sparkles size={18} />
              </span>
              <div>
                <h3 className="text-base font-bold sm:text-lg">Currently Exploring</h3>
                <p className="text-xs text-[var(--muted)]">Expanding my engineering toolkit next</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {learning.map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:border-[var(--a3)] hover:shadow-[0_0_20px_-6px_var(--a3)]"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
