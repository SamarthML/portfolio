"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight, Award, BadgeCheck, Briefcase, Check, Download, GraduationCap, Mail, MapPin, Users,
} from "lucide-react";
import { about, agentSteps, certifications, experience, profile, ragSteps, skills } from "@/data/portfolio";
import { Chip, GithubIcon, LinkedinIcon, Reveal, Section } from "./ui";

/* ───────────────────────────── Experience ───────────────────────────── */

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="Production RAG, in a real enterprise setting."
      intro="What I did personally and what the team achieved are listed separately — on purpose."
    >
      <Reveal>
        <div className="glass ring-grad overflow-hidden rounded-3xl">
          <div className="flex flex-col gap-4 border-b border-white/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-cyan-400/10">
                <Briefcase className="h-5 w-5 text-violet-200" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {experience.role} <span className="text-zinc-500">·</span> {experience.company}
                </h3>
                <p className="text-sm text-zinc-400">{experience.project}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1">{experience.period}</span>
              <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {experience.location}</span>
            </div>
          </div>

          <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300/80">The problem</h4>
              <p className="mt-2 leading-relaxed text-zinc-300">{experience.problem}</p>

              <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300/80">My contributions</h4>
              <ul className="mt-3 space-y-3">
                {experience.contributions.map((c) => (
                  <li key={c} className="flex gap-3 text-zinc-300">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-cyan-400" />
                    <span className="leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-white/[0.07] bg-black/30 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                  <Users className="h-3.5 w-3.5" /> Team outcomes
                </div>
                <div className="mt-4 space-y-4">
                  {experience.teamOutcomes.map((o) => (
                    <div key={o.label}>
                      <div className="text-3xl font-semibold tracking-tight text-white">{o.value}</div>
                      <div className="text-sm text-zinc-400">{o.label}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-5 border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-zinc-500">{experience.teamNote}</p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">Team stack</h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {experience.stack.map((s) => <Chip key={s}>{s}</Chip>)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-white/[0.06] px-6 py-5 sm:px-8">
            {experience.highlights.map((h) => <Chip key={h} tone="accent">{h}</Chip>)}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ───────────────────────────── Engineering ───────────────────────────── */

function RagDiagram() {
  const [active, setActive] = useState(5);
  const step = ragSteps[active];
  return (
    <div className="glass ring-grad rounded-3xl p-5 sm:p-8">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Production RAG pipeline</h3>
        <span className="hidden font-mono text-[11px] text-zinc-500 sm:block">select a stage</span>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {ragSteps.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.title}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              aria-pressed={on}
              className={`relative rounded-xl border px-3 py-3 text-left transition ${
                on ? "border-violet-400/50 bg-violet-500/[0.12]" : "border-white/[0.07] bg-black/25 hover:border-white/15"
              }`}
            >
              <span className={`font-mono text-[10px] ${on ? "text-violet-300" : "text-zinc-600"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`mt-1 block text-[13px] font-medium leading-tight ${on ? "text-white" : "text-zinc-300"}`}>{s.title}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-6 min-h-[120px] rounded-2xl border border-white/[0.07] bg-black/30 p-5">
        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300/80">
              Stage {active + 1} · {step.title}
            </p>
            <p className="mt-2 leading-relaxed text-zinc-200">{step.body}</p>
            <p className="mt-3 text-sm text-cyan-300/90">↳ {step.where}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function AgentDiagram() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="glass ring-grad rounded-3xl p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold text-white">Agentic AI workflow</h3>
        <span className="font-mono text-[11px] text-zinc-500">reference design · LangGraph-style state graph</span>
      </div>
      <ol className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {agentSteps.map((s, i) => {
          const human = s.title === "Human approval";
          const on = active === i;
          return (
            <li key={s.title}>
              <button
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className={`h-full w-full rounded-xl border p-3.5 text-left transition ${
                  human
                    ? "border-amber-400/35 bg-amber-400/[0.07]"
                    : on
                      ? "border-cyan-400/45 bg-cyan-400/[0.08]"
                      : "border-white/[0.07] bg-black/25"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`grid h-5 w-5 place-items-center rounded-md font-mono text-[10px] ${human ? "bg-amber-400/20 text-amber-200" : "bg-white/[0.06] text-zinc-400"}`}>
                    {i + 1}
                  </span>
                  <span className="text-[13px] font-medium text-white">{s.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{s.body}</p>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-5 text-sm leading-relaxed text-zinc-500">
        In practice: Docs Assistant lets the LLM decide when to call a <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-zinc-300">create_ticket</code> tool and validates its arguments with Pydantic before saving. At work, the team&apos;s LangGraph application used tool calling, conditional routing, state, memory and human-in-the-loop steps.
      </p>
    </div>
  );
}

export function Engineering() {
  return (
    <Section
      id="engineering"
      index="03"
      eyebrow="Approach"
      title="How I engineer AI systems."
      intro="The stages I work through on every retrieval system, with where each one shows up in my own work."
    >
      <div className="space-y-6">
        <Reveal><RagDiagram /></Reveal>
        <Reveal delay={0.05}><AgentDiagram /></Reveal>
      </div>
    </Section>
  );
}

/* ───────────────────────────── Skills ───────────────────────────── */

export function Skills() {
  return (
    <Section id="skills" index="04" eyebrow="Skills" title="Technical toolkit.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.category} delay={(i % 4) * 0.05}>
            <div className="glass h-full rounded-2xl p-5 transition hover:border-white/15">
              <h3 className="text-sm font-semibold text-white">{g.category}</h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((s) => <Chip key={s}>{s}</Chip>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ───────────────────────────── Certifications ───────────────────────────── */

export function Certifications() {
  return (
    <Section id="certifications" index="05" eyebrow="Certifications" title="Certified on AWS and Google Cloud." intro="Every credential links to its Credly verification page.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => {
          const aws = c.issuer === "AWS";
          return (
            <Reveal key={c.name} delay={(i % 3) * 0.05}>
              <div className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-white/15">
                <div className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-2xl ${aws ? "bg-amber-500/10" : "bg-blue-500/15"}`} />
                <div className="relative flex items-start justify-between">
                  <div className={`grid h-11 w-11 place-items-center rounded-xl border ${aws ? "border-amber-400/25 bg-amber-400/10 text-amber-200" : "border-blue-400/25 bg-blue-400/10 text-blue-200"}`}>
                    {c.level === "Professional" ? <Award className="h-5 w-5" /> : <BadgeCheck className="h-5 w-5" />}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">{c.level}</span>
                </div>
                <p className="relative mt-5 text-xs font-medium text-zinc-500">{c.issuer}</p>
                <h3 className="relative mt-1 font-semibold leading-snug text-white">{c.name}</h3>
                <div className="relative mt-4 flex flex-wrap gap-x-4 gap-y-1">
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-cyan-300 hover:text-cyan-200">
                    Verify on Credly <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {c.extra && (
                    <a href={c.extra.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-white">
                      {c.extra.label} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* ───────────────────────────── About ───────────────────────────── */

export function About() {
  return (
    <Section id="about" index="06" eyebrow="About" title="Measured, grounded, shipped.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed text-zinc-300">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="glass rounded-2xl p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">Positioning</p>
            <p className="mt-3 leading-relaxed text-zinc-200">{profile.positioning}</p>
            <div className="mt-6 flex items-start gap-3 border-t border-white/[0.06] pt-5 text-sm text-zinc-400">
              <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
              <span>{about.education}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ───────────────────────────── Contact ───────────────────────────── */

export function Contact() {
  const items = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <Mail className="h-5 w-5" />, external: false },
    { label: "LinkedIn", value: "samarth-ml-71ba02250", href: profile.linkedin, icon: <LinkedinIcon className="h-5 w-5" />, external: true },
    { label: "GitHub", value: "SamarthML", href: profile.github, icon: <GithubIcon className="h-5 w-5" />, external: true },
  ];
  return (
    <section id="contact" className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <Reveal>
        <div className="ring-grad relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-violet-950/50 via-[#0a0a12] to-cyan-950/30 px-6 py-14 text-center sm:px-12 md:py-20">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
          <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-cyan-300/80">07 / Contact</p>
          <h2 className="relative mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Let&apos;s build something <span className="grad-text">intelligent.</span>
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-zinc-400">
            Open to AI Engineer, GenAI, LLM and RAG roles. The fastest way to reach me is email.
          </p>
          <div className="relative mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
            {items.map((it) => (
              <a
                key={it.label}
                href={it.href}
                {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass group flex flex-col items-center gap-2 rounded-2xl px-4 py-5 transition hover:-translate-y-0.5 hover:border-white/20"
              >
                <span className="text-zinc-300 transition group-hover:text-white">{it.icon}</span>
                <span className="text-sm font-medium text-white">{it.label}</span>
                <span className="max-w-full truncate text-xs text-zinc-500">{it.value}</span>
              </a>
            ))}
          </div>
          <a
            href={profile.resume}
            download
            className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            <Download className="h-4 w-4" /> Download resume
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-zinc-500 sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <p className="font-mono text-xs">Built with Next.js, TypeScript, Tailwind CSS &amp; Framer Motion</p>
      </div>
    </footer>
  );
}
