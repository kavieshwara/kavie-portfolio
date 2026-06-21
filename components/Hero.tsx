"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";
import { FaWhatsapp, FaArrowDown } from "react-icons/fa6";
import { site, WHATSAPP_LINK } from "@/lib/site";

// Lazy-load the 3D canvas so it never blocks the initial page paint.
const HeroScene = dynamic(() => import("./three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

const EASE = [0.22, 1, 0.36, 1] as const;

const headlineWords = site.oneLiner.split(" ");

// Staggered word fade-up
const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
};
const word: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.4, ease: EASE },
  },
};

const fade = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delay },
  },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* 3D background canvas */}
      <div className="hero-canvas-bg pointer-events-none absolute inset-0 -z-10">
        <HeroScene />
      </div>

      {/* Radial vignette to keep text legible over the canvas */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_60%_50%,transparent_30%,#0a0a0a_85%)]" />

      <div className="section-shell grid w-full grid-cols-1 items-center gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
        {/* Left — copy */}
        <div className="max-w-2xl">
          <motion.span
            variants={fade(0)}
            initial="hidden"
            animate="visible"
            className="eyebrow"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            {site.location} · Available for work
          </motion.span>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="visible"
            className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {headlineWords.map((w, i) => (
              <motion.span key={i} variants={word} className="mr-[0.25em] inline-block">
                {w}
              </motion.span>
            ))}
          </motion.h1>

          {/* SEO subheading — visible, reinforces entity + primary keywords */}
          <motion.p
            variants={fade(0.8)}
            initial="hidden"
            animate="visible"
            className="mt-3 font-display text-sm font-medium text-white/45 sm:text-base"
          >
            {site.name} (Kavie) · {site.role} · {site.location}
          </motion.p>

          {/* Screen-reader-only expanded description for richer crawlable content */}
          <p className="sr-only">
            {site.name}, known as Kavie, is an AI automation developer and web
            developer based in {site.location}. I specialize in building AI
            voice agents, WhatsApp bots, CRM automation, cold outreach systems,
            AI video ads, and modern websites for businesses in Tamil Nadu,
            India, and worldwide. {site.oneLiner} Explore my sample work and
            client testimonials to see real results.
          </p>

          <motion.p
            variants={fade(0.9)}
            initial="hidden"
            animate="visible"
            className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
          >
            WhatsApp bots, CRM automation, AI voice agents, and modern web
            development — built to ship fast and run on autopilot.
          </motion.p>

          <motion.div
            variants={fade(1.1)}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-all hover:scale-[1.03] hover:border-cyan/40 hover:bg-white/[0.07]"
            >
              View My Work
              <FaArrowDown className="transition-transform group-hover:translate-y-0.5" />
            </a>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-cyan px-5 py-3 text-sm font-semibold text-ink-900 transition-all hover:scale-[1.03] hover:shadow-glow"
            >
              <FaWhatsapp className="text-base" />
              Contact on WhatsApp
              <span className="absolute inset-0 -z-10 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />
            </a>
          </motion.div>

          {/* Quick proof bar */}
          <motion.div
            variants={fade(1.3)}
            initial="hidden"
            animate="visible"
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/40"
          >
            <span>⚡ 20+ hrs/week saved</span>
            <span className="h-3 w-px bg-white/15" />
            <span>🤖 AI voice agents live</span>
            <span className="h-3 w-px bg-white/15" />
            <span>🚀 6+ shipped products</span>
          </motion.div>
        </div>

        {/* Right — profile photo with animated gradient ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.4 }}
          className="relative mx-auto w-fit"
        >
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]">
            {/* Rotating gradient ring */}
            <div className="absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,#00f0ff,#7c3aed,#00f0ff)] opacity-70 blur-[2px] animate-spin-slow" />
            <div className="absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,#00f0ff,#7c3aed,#00f0ff)] opacity-30 blur-xl animate-spin-slow" />

            {/* Inner mask to create the ring gap */}
            <div className="absolute inset-0 rounded-full bg-ink-900" />
            <div className="absolute inset-[6px] overflow-hidden rounded-full ring-1 ring-white/10">
              {/* Using plain img so it stays crisp and avoids next/image domain juggling */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/profile.jpg"
                alt={`${site.name} (Kavie) — AI automation developer and web developer in ${site.location}, founder of ${site.company}`}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-ink-900/80 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-md"
            >
              {site.role}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#services"
        aria-label="Scroll to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/40 transition-colors hover:text-white md:block"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <FaArrowDown />
        </motion.span>
      </motion.a>
    </section>
  );
}
