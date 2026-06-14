"use client";
import Link from "next/link";
import { site } from "@/lib/data";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 bg-cream/80 backdrop-blur-md border-b hairline">
      <nav className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link href="#top" className="serif-display text-xl tracking-tightest">
          {site.name.split(" ")[0]}
          <span className="text-ember">.</span>
        </Link>
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-ink transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-xs uppercase tracking-[0.18em] border hairline px-3 py-2 hover:bg-ink hover:text-cream transition-colors"
        >
          Résumé ↗
        </a>
      </nav>
    </header>
  );
}