"use client";
import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Errors = { name?: string; email?: string; message?: string };

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState("");

  const validate = () => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) e.message = "Write at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("ok");
      setForm({ name: "", email: "", message: "" });
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-xl border bg-white/[0.025] px-4 py-3.5 text-[var(--fg)] outline-none transition placeholder:text-[var(--muted)] focus:ring-4 focus:ring-[var(--a1)]/10";
  const info =
    "group flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-white/[0.02] p-4 transition hover:border-[var(--a1)]/40 hover:bg-white/[0.04]";

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
      <SectionHeading title="Let’s talk" subtitle="Open to internships, freelance work and collaborations." />
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
        <Reveal className="glass relative isolate overflow-hidden p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[var(--a1)] opacity-[0.08] blur-3xl" />
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--a1)]">
            <span className="h-2 w-2 rounded-full bg-[var(--a1)] shadow-[0_0_12px_var(--a1)]" />
            Get in touch
          </p>
          <h3 className="mt-5 max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Have an opportunity?
            <span className="mt-1 block text-[var(--muted)]">Let’s make it happen.</span>
          </h3>
          <p className="mt-4 max-w-md text-sm leading-6 text-[var(--muted)] sm:text-base">
            Whether you have a project idea, an internship opportunity, or just want to connect, I’d love to hear from you.
          </p>

          <div className="mt-8 space-y-3">
            <a className={info} href={`mailto:${site.email}`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--a1)]/10 text-[var(--a1)] transition group-hover:bg-[var(--a1)]/15">
                <Mail size={19} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-[var(--muted)]">Email me</span>
                <span className="mt-0.5 block break-all text-sm font-medium text-[var(--fg)] sm:break-normal">{site.email}</span>
              </span>
            </a>
            <div className={`${info} cursor-default`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--a1)]/10 text-[var(--a1)]">
                <MapPin size={19} />
              </span>
              <span>
                <span className="block text-xs text-[var(--muted)]">Based in</span>
                <span className="mt-0.5 block text-sm font-medium text-[var(--fg)]">{site.location}</span>
              </span>
            </div>
          </div>

          <div className="mt-7 border-t border-[var(--line)] pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Find me online</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-sm font-medium transition hover:border-[var(--a1)]/50 hover:bg-[var(--a1)]/5"
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2.5 text-sm font-medium transition hover:border-[var(--a1)]/50 hover:bg-[var(--a1)]/5"
                href={`https://github.com/${site.github}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="glass h-full p-6 sm:p-8">
            <div className="mb-7 flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--a1)]/10 text-[var(--a1)]">
                <Send size={20} />
              </span>
              <div>
                <h3 className="text-xl font-bold tracking-tight sm:text-2xl">Send a message</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">Share a little about what’s on your mind.</p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">Name</label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  className={`${field} ${errors.name ? "border-red-400/70" : "border-[var(--line)] focus:border-[var(--a1)]"}`}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && <p id="name-error" className="mt-2 text-sm text-red-300">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={`${field} ${errors.email ? "border-red-400/70" : "border-[var(--line)] focus:border-[var(--a1)]"}`}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && <p id="email-error" className="mt-2 text-sm text-red-300">{errors.email}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  className={`${field} min-h-36 resize-y ${errors.message ? "border-red-400/70" : "border-[var(--line)] focus:border-[var(--a1)]"}`}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && <p id="message-error" className="mt-2 text-sm text-red-300">{errors.message}</p>}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                disabled={status === "sending"}
                className="grad-bg group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-[#182018] shadow-[0_8px_24px_-12px_var(--a1)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={17} className="transition-transform group-hover:translate-x-0.5" />
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p role="status" aria-live="polite" className="text-sm">
                {status === "ok" && <span className="text-emerald-300">Message sent. I’ll reply soon.</span>}
                {status === "error" && <span className="text-red-300">{err}</span>}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
