"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, useInView } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education, site, stats } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{n}+</span>;
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
      <SectionHeading title="About me" subtitle="A little about who I am and where I study." />
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal className="relative mx-auto h-64 w-64 sm:h-72 sm:w-72 lg:mx-0">
            <div className="grad-bg absolute -inset-2 rounded-full opacity-55 blur-2xl" aria-hidden="true" />
            <div className="grad-bg relative h-full w-full rounded-full p-1.5 shadow-[0_0_40px_-8px_var(--a2)]">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--bg)]">
                <Image
                  src="/profile.jpg"
                  alt={`Portrait of ${site.name}`}
                  fill
                  sizes="(max-width: 640px) 256px, 288px"
                  priority
                  className="object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 space-y-4 text-center leading-relaxed text-[var(--muted)] lg:text-left">
            {site.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.2} className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
            {stats.map((s) => (
              <div key={s.label} className="glass p-4 text-center transition hover:-translate-y-1 hover:border-[var(--a2)]">
                <div className="grad-text text-2xl font-bold sm:text-3xl">
                  <Counter to={s.value} />
                </div>
                <div className="mt-1 text-xs text-[var(--muted)]">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <ol className="relative space-y-8 border-l border-[var(--line)] pl-8 lg:col-span-7" aria-label="Education timeline">
          {education.map((e, i) => (
            <li key={e.degree} className="relative list-none">
              <span className="grad-bg absolute -left-[46px] top-1 grid h-8 w-8 place-items-center rounded-full text-white shadow-[0_0_20px_-4px_var(--a1)]">
                <GraduationCap size={16} />
              </span>
              <Reveal delay={i * 0.12}>
                <div className="glass p-5 transition duration-300 hover:border-[var(--a2)] hover:shadow-[0_0_30px_-12px_var(--a2)] sm:p-6">
                  <p className="text-sm font-medium text-[var(--muted)]">{e.period}</p>
                  <h3 className="mt-1 text-lg font-semibold sm:text-xl">{e.degree}</h3>
                  <p className="mt-0.5 font-medium text-[var(--a2)]">{e.school}</p>
                  {e.gpa && <p className="mt-2 text-sm font-medium text-[var(--fg)]">{e.gpa}</p>}
                  {e.modules.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {e.modules.map((m) => (
                        <span key={m} className="rounded-full border border-[var(--line)] px-3 py-1 text-xs">
                          {m}
                        </span>
                      ))}
                    </div>
                  )}
                  {e.achievements.length > 0 && (
                    <p className="mt-3 text-sm text-[var(--muted)]">{e.achievements.join(" · ")}</p>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
