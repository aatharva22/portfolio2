"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Projects() {
  return (
    <section id="work" className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <SectionHeader index="" title="Things I've built" caption={`${projects.length} projects`} />

      <div className="space-y-16 md:space-y-24">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-12 gap-6 md:gap-10"
          >
            <div className="md:col-span-4">
              <span className="kicker">Project {String(i + 1).padStart(2, "0")}</span>
              <h3 className="serif-display text-3xl md:text-4xl tracking-tightest mt-3 leading-[1.05]">
                {p.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs uppercase tracking-[0.18em] inline-flex items-center gap-1 border hairline px-3 py-2 hover:bg-ink hover:text-cream transition-colors"
                  >
                    <Github size={13} /> Code
                  </a>
                )}
                {p.repoSecondary && (
                  <a
                    href={p.repoSecondary.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs uppercase tracking-[0.18em] inline-flex items-center gap-1 border hairline px-3 py-2 hover:bg-ink hover:text-cream transition-colors"
                  >
                    <Github size={13} /> {p.repoSecondary.label}
                  </a>
                )}
                {p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs uppercase tracking-[0.18em] inline-flex items-center gap-1 bg-ink text-cream px-3 py-2 hover:bg-ember transition-colors"
                  >
                    Live <ArrowUpRight size={13} />
                  </a>
                )}
              </div>
            </div>
            <div className="md:col-span-8 md:pl-10 md:border-l hairline">
              <p className="serif-display text-xl md:text-2xl leading-snug">{p.blurb}</p>
              <ul className="mt-6 space-y-3">
                {p.highlights.map((h, idx) => (
                  <li key={idx} className="flex gap-4 text-ink-muted leading-relaxed">
                    <span className="font-mono text-xs text-ember mt-1.5 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 bg-cream-deep text-ink-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
