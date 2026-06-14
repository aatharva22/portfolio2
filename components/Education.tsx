"use client";
import { motion } from "framer-motion";
import { education } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Education() {
  return (
    <section id="education" className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <SectionHeader index="" title="Foundation" caption="" />

      <div>
        {education.map((e, i) => (
          <motion.div
            key={e.school + i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-12 gap-6 md:gap-10 py-10 border-t hairline first:border-t-0"
          >
            <div className="md:col-span-4">
              <p className="font-mono text-xs text-ink-muted">{e.period}</p>
              <h3 className="serif-display text-2xl md:text-3xl tracking-tightest mt-2">
                {e.school}
              </h3>
            </div>
            <div className="md:col-span-8 md:pl-10 md:border-l hairline">
              <p className="serif-display text-xl md:text-2xl leading-snug">{e.degree}</p>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted mt-3">
                {e.location}
              </p>
              {e.detail && <p className="mt-3 text-ink-muted">{e.detail}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}