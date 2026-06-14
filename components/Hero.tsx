"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="max-w-6xl mx-auto px-6 md:px-10 pt-20 md:pt-32 pb-24 md:pb-40">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="kicker mb-8"
      >
        
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="serif-display text-[15vw] md:text-[8.5vw] leading-[0.95] tracking-tightest"
      >
        Hi there! 
         I am Atharva
        <br />
        Sonawane<span className="text-ember"></span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-12 md:mt-16 grid md:grid-cols-12 gap-8 md:gap-12"
      >
        <div className="md:col-span-6">
          <p className="serif-display text-2xl md:text-3xl leading-snug text-ink">
            {site.tagline}
          </p>
          <p className="mt-8 text-base md:text-lg text-ink-muted max-w-xl leading-relaxed">
            {site.about}
          </p>

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="kicker mb-1">Currently</dt>
              <dd className="font-mono text-sm">
                <span className="inline-block w-2 h-2 rounded-full bg-ember mr-2 align-middle animate-pulse" />
                Open to full-time roles
              </dd>
            </div>
            <div>
              <dt className="kicker mb-1">Based in</dt>
              <dd className="font-mono text-sm flex items-center gap-2">
                <MapPin size={14} /> {site.location}
              </dd>
            </div>
            <div>
              <dt className="kicker mb-1">Reach me</dt>
              <dd>
                <a
                  href={`mailto:${site.email}`}
                  className="font-mono text-sm underline decoration-ember decoration-2 underline-offset-4 hover:text-ember inline-flex items-center gap-1"
                >
                  {site.email} <ArrowUpRight size={14} />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 md:pl-8 md:border-l hairline">
          {/* Portrait — framed editorial style, larger */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative w-full max-w-[340px] md:max-w-none"
          >
            <div className="relative aspect-[4/5] bg-cream-deep overflow-hidden border hairline">
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(max-width: 768px) 85vw, 520px"
                className="object-cover"
              />
            </div>
            <figcaption className="kicker mt-3 flex items-center justify-between">
              
  
            </figcaption>
          </motion.figure>
        </div>
      </motion.div>
    </section>
  );
}