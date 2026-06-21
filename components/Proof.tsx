"use client";

import { motion } from "framer-motion";
import {
  FaFolderOpen,
  FaStar,
  FaArrowUpRightFromSquare,
  FaQuoteLeft,
} from "react-icons/fa6";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";
import { Reveal, fadeUp, staggerParent, EASE } from "./Reveal";

type ProofCard = {
  kind: "work" | "testimonials";
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  accent: "cyan" | "violet";
  icon: typeof FaFolderOpen;
  bullets: string[];
};

const cards: ProofCard[] = [
  {
    kind: "work",
    eyebrow: "Sample Work",
    title: "Real builds, not just mockups",
    body: "Browse the actual products, dashboards, WhatsApp flows, and AI voice campaigns I've shipped for clients. Screenshots, Loom walkthroughs, and live output — see what delivery looks like before you commit.",
    href: site.sampleWorkUrl,
    cta: "Open Sample Work folder",
    accent: "cyan",
    icon: FaFolderOpen,
    bullets: [
      "Live product screenshots & UI",
      "WhatsApp bot & CRM flow demos",
      "AI voice call recordings & transcripts",
      "Automation pipelines under the hood",
    ],
  },
  {
    kind: "testimonials",
    eyebrow: "Testimonials",
    title: "What clients say after we ship",
    body: "Verified feedback from founders and business owners who've worked with me. The folder is updated after every engagement — read the unfiltered results, response times, and ROI before reaching out.",
    href: site.testimonialsUrl,
    cta: "Read client testimonials",
    accent: "violet",
    icon: FaStar,
    bullets: [
      "Written & video testimonials",
      "Results in hours saved & revenue",
      "Verified client names & businesses",
      "Updated after each project",
    ],
  },
];

function Stars() {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} className="text-xs text-amber-300" />
      ))}
    </div>
  );
}

export default function Proof() {
  return (
    <section id="proof" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Proof, not promises"
          title={
            <>
              Don&apos;t take my word for it —{" "}
              <span className="accent-text">see the receipts</span>
            </>
          }
          description="Two live Google Drive folders: one with the work I've shipped, one with what clients said about it. Open either before our first call."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {cards.map((card) => {
            const Icon = card.icon;
            const isCyan = card.accent === "cyan";
            return (
              <motion.a
                key={card.kind}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "glass-card glow-border group relative block overflow-hidden p-7 sm:p-8",
                )}
              >
                {/* Ambient glow */}
                <div
                  className={cn(
                    "pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40",
                    isCyan ? "bg-cyan" : "bg-violet"
                  )}
                />

                <div className="relative">
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={cn(
                        "grid h-12 w-12 place-items-center rounded-xl border transition-colors",
                        isCyan
                          ? "border-cyan/30 bg-cyan/5 text-cyan"
                          : "border-violet/30 bg-violet/5 text-violet"
                      )}
                    >
                      <Icon className="text-xl" />
                    </div>

                    {card.kind === "testimonials" ? (
                      <Stars />
                    ) : (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/60">
                        Google Drive
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <span className="mt-5 block eyebrow">
                    <span
                      className={cn(
                        "h-px w-5",
                        isCyan
                          ? "bg-gradient-to-r from-cyan to-violet"
                          : "bg-gradient-to-r from-violet to-cyan"
                      )}
                    />
                    {card.eyebrow}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {card.body}
                  </p>

                  {/* Bullets */}
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {card.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-xs text-white/65"
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 shrink-0 rounded-full",
                            isCyan ? "bg-cyan" : "bg-violet"
                          )}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <span
                    className={cn(
                      "mt-7 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all group-hover:gap-3",
                      isCyan
                        ? "bg-cyan text-ink-900 group-hover:shadow-glow"
                        : "bg-violet text-white group-hover:shadow-glow-violet"
                    )}
                  >
                    {card.cta}
                    <FaArrowUpRightFromSquare className="text-xs" />
                  </span>

                  {/* Subtle quote watermark for testimonials card */}
                  {card.kind === "testimonials" && (
                    <FaQuoteLeft className="pointer-events-none absolute bottom-4 right-4 text-5xl text-white/[0.04]" />
                  )}
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* SEO-rich context line — visible to users + crawlers */}
        <Reveal className="mt-10">
          <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-white/40">
            Sample work and testimonials are hosted on Google Drive and updated
            regularly. They showcase {site.name}&apos;s projects in AI
            automation, WhatsApp bots, CRM workflows, AI voice agents, AI video
            generation, and digital marketing for clients across India and
            worldwide.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
