"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { WHATSAPP_LINK } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const [open, setOpen] = useState(false);
  const isCyan = project.accent === "cyan";
  const reversed = index % 2 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: EASE }}
      className={cn(
        "grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-12",
        reversed && "lg:[&>*:first-child]:order-2"
      )}
    >
      {/* Visual panel */}
      <div
        className={cn(
          "glass-card glow-border group relative aspect-[4/3] overflow-hidden p-1",
        )}
      >
        <div
          className={cn(
            "relative flex h-full w-full items-center justify-center rounded-[14px] bg-gradient-to-br from-ink-700 to-ink-900",
            isCyan
              ? "via-cyan/[0.04]"
              : "via-violet/[0.04]"
          )}
        >
          {/* Decorative grid */}
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* Glow */}
          <div
            className={cn(
              "absolute h-40 w-40 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70",
              isCyan ? "bg-cyan/30" : "bg-violet/30"
            )}
          />
          <span className="relative select-none text-6xl drop-shadow-lg transition-transform duration-500 group-hover:scale-110">
            {project.emoji}
          </span>
          <span className="absolute left-4 top-4 rounded-md border border-white/10 bg-ink-900/70 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-white/60 backdrop-blur">
            Case Study
          </span>
        </div>
      </div>

      {/* Copy panel */}
      <div>
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              isCyan ? "bg-cyan" : "bg-violet"
            )}
          />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
            Project {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-white/65">
          {project.problem}
        </p>

        {/* Tech pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-white/70"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Expand / collapse */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-white/20 hover:text-white"
          aria-expanded={open}
        >
          {open ? <FaMinus /> : <FaPlus />}
          {open ? "Hide details" : "View Details"}
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-sm leading-relaxed text-white/55">
                <p>
                  <span className="font-semibold text-white/80">Outcome:</span>{" "}
                  {project.name} is built on a production-grade stack with
                  monitoring and clean handover docs — designed to run on
                  autopilot and scale as demand grows.
                </p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline"
                >
                  Ask about this build →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      {/* Subtle top divider glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="section-shell">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Products shipped, not just{" "}
              <span className="accent-text">prototypes</span>
            </>
          }
          description="A snapshot of automation systems and platforms I've designed and built end-to-end."
        />

        <div className="mt-16 flex flex-col gap-16 sm:gap-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
