import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t hairline mt-12">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="serif-display text-3xl tracking-tightest">
            {site.name}<span className="text-ember">.</span>
          </p>
          <p className="font-mono text-xs text-ink-muted mt-2">
            Designed & built in Boston · © {new Date().getFullYear()}
          </p>
        </div>
        <div className="font-mono text-xs text-ink-muted text-right">
          <p>Built with Next.js, Tailwind & Framer Motion</p>
          <p className="mt-1">Hosted on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
