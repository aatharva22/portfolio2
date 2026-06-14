"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailto = () => {
    const subject = encodeURIComponent(`Hello from ${name || "your portfolio"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${email ? `\n${email}` : ""}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <SectionHeader index="" title="Let's talk" caption="Open to FTE roles · Anywhere in U.S." />

      <div className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="serif-display text-2xl md:text-3xl leading-snug">
            I'm actively interviewing for full-time full-stack and software engineering roles starting summer 2026 — open to relocation.
          </p>
          <div className="mt-8 space-y-4">
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 group">
              <Mail size={18} className="text-ember" />
              <span className="font-mono text-sm group-hover:text-ember transition-colors">
                {site.email}
              </span>
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
              <Linkedin size={18} className="text-ember" />
              <span className="font-mono text-sm group-hover:text-ember transition-colors">
                linkedin.com/in/atharva-sonawane-25b801227
              </span>
            </a>
            <a href={site.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
              <Github size={18} className="text-ember" />
              <span className="font-mono text-sm group-hover:text-ember transition-colors">
                github.com/aatharva22
              </span>
            </a>
            <a href={site.medium} target="_blank" rel="noreferrer" className="flex items-center gap-3 group">
              <BookOpen size={18} className="text-ember" />
              <span className="font-mono text-sm group-hover:text-ember transition-colors">
                medium.com/@atharvaboston10
              </span>
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="md:col-span-7 md:pl-10 md:border-l hairline"
        >
          <div className="space-y-5">
            <div>
              <label className="kicker block mb-2">Your name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-b hairline py-2 focus:outline-none focus:border-ember transition-colors font-sans"
                placeholder="Jane Recruiter"
              />
            </div>
            <div>
              <label className="kicker block mb-2">Your email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-b hairline py-2 focus:outline-none focus:border-ember transition-colors font-sans"
                placeholder="jane@company.com"
              />
            </div>
            <div>
              <label className="kicker block mb-2">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="w-full bg-transparent border-b hairline py-2 focus:outline-none focus:border-ember transition-colors font-sans resize-none"
                placeholder="We're hiring full-stack engineers and your work caught my eye…"
              />
            </div>
            <button
              type="button"
              onClick={mailto}
              className="mt-4 inline-flex items-center gap-2 bg-ink text-cream px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:bg-ember transition-colors"
            >
              Send message <ArrowUpRight size={14} />
            </button>
            <p className="font-mono text-[11px] text-ink-muted mt-2">
              Opens your email client with the message pre-filled.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}