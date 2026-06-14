"use client";
import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <SectionHeader index="" title="Where I've worked" caption="" />

      <div>
        {experience.map((job, i) => (
          <motion.div
            key={job.company + i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-12 gap-6 md:gap-10 py-10 border-t hairline first:border-t-0"
          >
            <div className="md:col-span-4">
              <p className="font-mono text-xs text-ink-muted">{job.period}</p>
              <h3 className="serif-display text-2xl md:text-3xl tracking-tightest mt-2">
                {job.company}
              </h3>
              <p className="text-ink-muted mt-1">{job.role}</p>
              <p className="font-mono text-xs text-ink-muted mt-1">{job.location}</p>
            </div>
            <ul className="md:col-span-8 md:pl-10 md:border-l hairline space-y-4">
              {job.bullets.map((b, idx) => (
                <li key={idx} className="flex gap-4 text-ink leading-relaxed">
                  <span className="text-ember mt-2 shrink-0">—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
