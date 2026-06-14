"use client";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  const totalCount = Object.values(skills).reduce((n, arr) => n + arr.length, 0);

  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <SectionHeader
        index=""
        title="What I work with"
        //caption={`${totalCount} technologies`}
      />

      <div>
        {Object.entries(skills).map(([group, items], i) => (
          <motion.div
            key={group}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="grid md:grid-cols-12 gap-6 md:gap-10 py-7 border-t hairline first:border-t-0 items-baseline"
          >
            <div className="md:col-span-4 flex items-baseline gap-4">
              <span className="font-mono text-xs text-ember">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="serif-display text-2xl md:text-[28px] tracking-tightest leading-none">
                {group}
              </h3>
            </div>
            <div className="md:col-span-8 md:pl-10 md:border-l hairline">
              <ul className="flex flex-wrap gap-x-2 gap-y-2 items-baseline">
                {items.map((s, idx) => (
                  <li key={s} className="flex items-baseline gap-2">
                    <span className="text-base md:text-lg">{s}</span>
                    {idx < items.length - 1 && (
                      <span className="text-ember text-sm" aria-hidden>
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}