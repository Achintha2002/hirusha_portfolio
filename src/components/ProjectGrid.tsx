import { ArrowUpRight, ExternalLink, Star } from "lucide-react";
import type { Project } from "@/lib/github";
import { site } from "@/data/site";
import { GithubIcon } from "./Icons";
import Reveal from "./Reveal";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 0.08}>
            <article className="glass group relative flex h-full min-h-72 flex-col overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--a1)]/35 hover:shadow-[0_14px_40px_-24px_var(--a1)] sm:p-8">
              <div
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--a1)]/70 to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[var(--a1)] opacity-[0.04] blur-3xl"
                aria-hidden="true"
              />

              <div className="relative flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--a1)]">
                  PROJECT {String(index + 1).padStart(2, "0")}
                </span>
                {project.language && (
                  <span className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]">
                    {project.language}
                  </span>
                )}
              </div>

              <h3 className="relative mt-7 text-2xl font-semibold tracking-tight transition-colors group-hover:text-[var(--a1)]">
                {project.name.replace(/[-_]/g, " ")}
              </h3>
              <p className="mt-3 max-w-xl flex-1 text-sm leading-6 text-[var(--muted)]">{project.description}</p>

              {project.topics.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.topics.slice(0, 4).map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-white/[0.04] px-3 py-1.5 text-xs text-[var(--muted)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
                  {project.stars > 0 && (
                    <span className="flex items-center gap-1">
                      <Star size={14} className="text-[var(--a1)]" /> {project.stars}
                    </span>
                  )}
                  {project.stars === 0 && <span>Featured project</span>}
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} on GitHub`}
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[var(--a1)]"
                  >
                    <GithubIcon className="h-4 w-4" /> Source <ArrowUpRight size={15} />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} live demo`}
                      className="text-[var(--muted)] transition-colors hover:text-[var(--a1)]"
                    >
                      <ExternalLink size={17} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
        <p className="text-sm text-[var(--muted)]">Want to explore more of my work?</p>
        <a
          href={`https://github.com/${site.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[var(--a1)]"
        >
          View all repositories <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}
