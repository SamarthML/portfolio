"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { profile, heroStats } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui";

const traceLines = [
  { k: "query", v: '"What was Apple\'s revenue in fiscal 2023?"', c: "text-zinc-200" },
  { k: "parse", v: "years=(2023,)  entity=aapl", c: "text-zinc-400" },
  { k: "route", v: "EXACT-FACT → filter=on, rerank=off", c: "text-violet-300" },
  { k: "retrieve", v: "dense(20) + bm25(20) → RRF", c: "text-blue-300" },
  { k: "pool", v: "5 chunks · 16,917 indexed", c: "text-zinc-400" },
  { k: "answer", v: "$383,285M total net sales [aapl 10-K]", c: "text-cyan-300" },
];

function SpecialtyTicker() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % profile.specialties.length), 2400);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative inline-flex h-[1.5em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.specialties[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="grad-text whitespace-nowrap font-medium"
        >
          {profile.specialties[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function TraceCard() {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? traceLines.length : 0);
  useEffect(() => {
    if (reduce) return;
    if (shown >= traceLines.length) {
      const t = setTimeout(() => setShown(0), 4200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 700 : 520);
    return () => clearTimeout(t);
  }, [shown, reduce]);

  return (
    <div className="glass ring-grad relative overflow-hidden rounded-2xl shadow-2xl shadow-violet-950/40">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[11px] text-zinc-500">insight-analyst · routed pipeline</span>
      </div>
      <div className="min-h-[232px] space-y-2.5 p-5 font-mono text-[12.5px] leading-relaxed">
        {traceLines.slice(0, shown).map((l) => (
          <motion.div
            key={l.k}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-3"
          >
            <span className="w-16 shrink-0 text-zinc-600">{l.k}</span>
            <span className={l.c}>{l.v}</span>
          </motion.div>
        ))}
        {shown < traceLines.length && <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-cyan-300/80" />}
      </div>
      <div className="grid grid-cols-3 border-t border-white/[0.06] text-center">
        {[
          ["0.591", "hit rate"],
          ["0.392", "MRR"],
          ["~1.2s", "retrieval"],
        ].map(([v, l]) => (
          <div key={l} className="border-r border-white/[0.06] px-2 py-3 last:border-r-0">
            <div className="text-sm font-semibold text-white">{v}</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.22),rgba(59,130,246,0.10)_45%,transparent_70%)] blur-2xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-32 sm:px-8 md:pt-40 lg:grid-cols-[1.15fr_1fr] lg:pb-28">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.title} at {profile.company}
            <span className="text-zinc-600">·</span>
            <MapPin className="h-3 w-3 text-zinc-500" /> {profile.location}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-7 text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl md:text-7xl"
          >
            SAMARTH <span className="text-zinc-500">ML</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-5 text-xl font-medium tracking-tight text-zinc-200 sm:text-2xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-3 text-base text-zinc-400 sm:text-lg"
          >
            Specializing in <SpecialtyTicker />
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl leading-relaxed text-zinc-400"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              Explore my projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              <Download className="h-4 w-4" /> Download resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-zinc-300 transition hover:text-white"
            >
              <Mail className="h-4 w-4" /> Contact me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-8 flex items-center gap-5 text-zinc-500"
          >
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-white">
              <GithubIcon className="h-5 w-5" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-white">
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="transition hover:text-white">
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <TraceCard />
          <p className="mt-3 text-center font-mono text-[11px] text-zinc-600">
            A real trace from Insight Analyst&apos;s evaluation, replayed
          </p>
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05] md:grid-cols-4">
          {heroStats.map((s) => (
            <div key={s.label} className="bg-[#07070b] px-5 py-5">
              <div className="text-2xl font-semibold tracking-tight text-white">{s.value}</div>
              <div className="mt-1 text-xs leading-snug text-zinc-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
