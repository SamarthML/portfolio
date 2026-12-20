"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronRight, ExternalLink, Clock } from "lucide-react";
import { projects, type Project, type ProjectStatus } from "@/data/portfolio";
import { Chip, GithubIcon, Reveal, Section } from "./ui";

const statusStyle: Record<ProjectStatus, string> = {
  Live: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  Complete: "border-blue-400/30 bg-blue-400/10 text-blue-300",
  "Active development": "border-violet-400/30 bg-violet-400/10 text-violet-300",
  Planned: "border-amber-400/30 bg-amber-400/10 text-amber-300",
};

function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${statusStyle[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" /> {status}
    </span>
  );
}

function PipelineFlow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-wrap items-center gap-y-3">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`rounded-lg border px-3 py-2 font-mono text-[11.5px] ${
              i === steps.length - 1
                ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                : i === 0
                  ? "border-violet-400/35 bg-violet-400/10 text-violet-200"
                  : "border-white/10 bg-white/[0.035] text-zinc-300"
            }`}
          >
            {s}
          </motion.span>
          {i < steps.length - 1 && (
            <svg width="26" height="10" viewBox="0 0 26 10" className="mx-1 shrink-0 text-zinc-600" aria-hidden="true">
              <line x1="0" y1="5" x2="20" y2="5" stroke="currentColor" strokeWidth="1.5" className="flow-line" />
              <path d="M19 1.5 L24 5 L19 8.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}

type Tab = "Overview" | "Architecture" | "Decisions" | "Results";

function CaseStudy({ p, index }: { p: Project; index: number }) {
  const tabs: Tab[] = ["Overview", ...(p.pipeline ? (["Architecture"] as Tab[]) : []), ...(p.decisions.length ? (["Decisions"] as Tab[]) : []), ...(p.results ? (["Results"] as Tab[]) : [])];
  const [tab, setTab] = useState<Tab>("Overview");

  return (
    <Reveal>
      <article className="glass ring-grad group relative overflow-hidden rounded-3xl">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl transition duration-700 group-hover:bg-violet-500/20" />
        <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:p-10">
          {/* Left: identity */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-zinc-600">0{index + 1}</span>
              <StatusBadge status={p.status} />
            </div>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{p.title}</h3>
            <p className="mt-1 text-sm font-medium text-zinc-400">{p.subtitle}</p>
            <p className="mt-5 leading-relaxed text-zinc-300">{p.oneLiner}</p>
            {p.statusNote && (
              <p className="mt-4 inline-flex items-start gap-2 text-xs text-zinc-500">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {p.statusNote}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-2.5 pt-8">
              {p.github ? (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-sm text-white transition hover:border-white/25 hover:bg-white/[0.08]"
                >
                  <GithubIcon /> Source code
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/12 px-3.5 py-2 text-sm text-zinc-500">
                  <GithubIcon /> Repository coming soon
                </span>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
                >
                  Live demo <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {p.extraLinks?.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-zinc-400 transition hover:text-white"
                >
                  {l.label} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: case study tabs */}
          <div className="min-w-0">
            {tabs.length > 1 && (
              <div role="tablist" aria-label={`${p.title} details`} className="flex gap-0.5 rounded-xl border border-white/[0.07] bg-black/30 p-1">
                {tabs.map((t) => (
                  <button
                    key={t}
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    className={`relative min-w-0 flex-1 whitespace-nowrap rounded-lg px-1 py-2 text-[11.5px] font-medium transition sm:px-3 sm:text-sm ${
                      tab === t ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {tab === t && (
                      <motion.span layoutId={`tab-${p.id}`} className="absolute inset-0 rounded-lg bg-white/[0.08]" transition={{ type: "spring", duration: 0.4, bounce: 0.15 }} />
                    )}
                    <span className="relative">{t}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="mt-5 min-h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  {tab === "Overview" && (
                    <div className="space-y-5">
                      <div>
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300/80">Problem</h4>
                        <p className="mt-2 leading-relaxed text-zinc-300">{p.problem}</p>
                      </div>
                      <div>
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300/80">
                          {p.status === "Planned" ? "Planned approach" : "Solution"}
                        </h4>
                        <p className="mt-2 leading-relaxed text-zinc-300">{p.solution}</p>
                      </div>
                    </div>
                  )}
                  {tab === "Architecture" && p.pipeline && (
                    <div>
                      <PipelineFlow steps={p.pipeline} />
                      <p className="mt-6 text-sm leading-relaxed text-zinc-500">{p.solution}</p>
                    </div>
                  )}
                  {tab === "Decisions" && (
                    <ul className="space-y-4">
                      {p.decisions.map((d) => (
                        <li key={d.title} className="flex gap-3">
                          <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                          <div>
                            <p className="font-medium text-white">{d.title}</p>
                            <p className="mt-1 text-sm leading-relaxed text-zinc-400">{d.body}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                  {tab === "Results" && p.results && (
                    <div>
                      <div className="grid grid-cols-2 gap-3">
                        {p.results.map((r) => (
                          <div key={r.label} className="rounded-xl border border-white/[0.07] bg-black/30 p-4">
                            <div className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{r.value}</div>
                            <div className="mt-1 text-sm text-zinc-300">{r.label}</div>
                            {r.note && <div className="mt-0.5 text-xs text-zinc-500">{r.note}</div>}
                          </div>
                        ))}
                      </div>
                      {p.resultsNote && <p className="mt-4 text-xs leading-relaxed text-zinc-500">{p.resultsNote}</p>}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="01"
      eyebrow="Featured projects"
      title={
        <>
          Engineering case studies, <span className="grad-text">measured</span> — not just demos.
        </>
      }
      intro="Each project lists the problem, the architecture, the decisions that mattered and the numbers behind them. Metrics come straight from each repository's evaluation."
    >
      <div className="space-y-8">
        {projects.map((p, i) => (
          <CaseStudy key={p.id} p={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
